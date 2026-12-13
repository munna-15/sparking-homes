import { NextResponse } from "next/server";
import { leadLines, validateLead, type LeadInput } from "@/lib/lead";
import { site } from "@/config/site";

export const runtime = "nodejs";

const title = (lead: LeadInput) => (lead.kind === "booking" ? "New booking request" : "New quote request");

/** Webhook: Zapier, Make, Slack, or a Formspree form URL. */
async function sendToWebhook(lead: LeadInput) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return false;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      text: `${title(lead)} from ${lead.name}`,
      ...lead,
      site: site.name,
      receivedAt: new Date().toISOString(),
    }),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  return true;
}

/** Web3Forms: emails the lead to the address linked to the access key. */
async function sendToWeb3Forms(lead: LeadInput) {
  const key = process.env.WEB3FORMS_ACCESS_KEY;
  if (!key) return false;
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: key,
      subject: `${title(lead)}: ${lead.name}`,
      from_name: site.name,
      name: lead.name,
      ...(lead.email ? { email: lead.email } : {}),
      message: leadLines(lead).map(([k, v]) => `${k}: ${v}`).join("\n"),
    }),
  });
  if (!res.ok) throw new Error(`Web3Forms responded ${res.status}`);
  return true;
}

/** Resend: email. */
async function sendEmail(lead: LeadInput) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  const from = process.env.LEAD_FROM_EMAIL;
  if (!key || !to || !from) return false;
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: lead.email || undefined,
      subject: `${title(lead)}: ${lead.name}`,
      html: `<h2>${title(lead)}</h2>${leadLines(lead)
        .map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`)
        .join("")}`,
    }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  return true;
}

/** Twilio: text message to Crystal's phone. Bookings only. */
async function sendSms(lead: LeadInput) {
  if (lead.kind !== "booking") return false;
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_FROM;
  const to = process.env.SMS_TO ?? site.phoneHref;
  if (!sid || !token || !from || !to) return false;
  const body = [
    `New booking: ${lead.name}, ${lead.phone}`,
    `${lead.service}`,
    `${lead.date ? leadLines(lead).find(([k]) => k === "Preferred date")?.[1] : ""} ${lead.timeSlot}`.trim(),
    [lead.bedrooms, lead.bathrooms, lead.sqft, lead.pets && `Pets: ${lead.pets}`, lead.condition].filter(Boolean).join(", "),
    lead.message && `Notes: ${lead.message}`,
  ]
    .filter(Boolean)
    .join("\n")
    .slice(0, 1500);
  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ To: to, From: from, Body: body }),
  });
  if (!res.ok) throw new Error(`Twilio responded ${res.status}`);
  return true;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof (body as { website?: unknown })?.website === "string" && (body as { website: string }).website) {
    return NextResponse.json({ ok: true });
  }

  const result = validateLead(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  const lead = result.data;
  const channels = [sendToWebhook, sendToWeb3Forms, sendEmail, sendSms];
  const outcomes = await Promise.allSettled(channels.map((send) => send(lead)));
  const sent = outcomes.map((o) => o.status === "fulfilled" && o.value);
  const failed = outcomes.filter((o) => o.status === "rejected");
  failed.forEach((o) => console.error("[lead] delivery failed", (o as PromiseRejectedResult).reason));

  const delivered = sent.some(Boolean);
  if (!delivered && failed.length) {
    return NextResponse.json(
      { ok: false, error: "We could not send your request. Please call us instead." },
      { status: 502 },
    );
  }
  if (!delivered) {
    // No delivery channel configured yet: log so nothing is lost during development.
    console.log("[lead] no delivery channel configured (see .env.example). Lead:", lead);
  }
  // `sms` is true only when the text message to Crystal really went out.
  return NextResponse.json({ ok: true, sms: sent[3] });
}

import { NextResponse } from "next/server";
import { validateLead, type LeadInput } from "@/lib/lead";
import { site } from "@/config/site";

export const runtime = "nodejs";

async function sendToWebhook(lead: LeadInput) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return false;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: `New quote request from ${lead.name}`,
      ...lead,
      site: site.name,
      receivedAt: new Date().toISOString(),
    }),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  return true;
}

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
      subject: `New quote request: ${lead.name}`,
      html: `<h2>New quote request</h2>
        <p><b>Name:</b> ${esc(lead.name)}</p>
        <p><b>Phone:</b> ${esc(lead.phone)}</p>
        <p><b>Email:</b> ${esc(lead.email || "-")}</p>
        <p><b>Service:</b> ${esc(lead.service)}</p>
        <p><b>Message:</b> ${esc(lead.message || "-")}</p>`,
    }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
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

  try {
    const delivered = (await Promise.all([sendToWebhook(result.data), sendEmail(result.data)])).some(Boolean);
    if (!delivered) {
      // No delivery channel configured yet: log so nothing is lost during development.
      console.log("[lead] no LEAD_WEBHOOK_URL or Resend settings found. Lead:", result.data);
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[lead] delivery failed", error);
    return NextResponse.json(
      { ok: false, error: "We could not send your request. Please call us instead." },
      { status: 502 },
    );
  }
}

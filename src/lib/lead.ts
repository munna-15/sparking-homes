export type LeadKind = "quote" | "booking";

export type LeadInput = {
  kind: LeadKind;
  name: string;
  phone: string;
  email: string;
  service: string;
  property: string;
  bedrooms: string;
  bathrooms: string;
  sqft: string;
  pets: string;
  condition: string;
  /** Booking only: YYYY-MM-DD */
  date: string;
  /** Booking only: e.g. "Morning 8 AM – 12 PM" */
  timeSlot: string;
  message: string;
};

export type LeadResult =
  | { ok: true; data: LeadInput }
  | { ok: false; errors: Partial<Record<keyof LeadInput, string>> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

export function validateLead(body: unknown): LeadResult {
  const raw = (body ?? {}) as Record<string, unknown>;
  const kind: LeadKind = raw.kind === "booking" ? "booking" : "quote";
  const data: LeadInput = {
    kind,
    name: clean(raw.name, 120),
    phone: clean(raw.phone, 40),
    email: clean(raw.email, 160),
    service: clean(raw.service, 120),
    property: clean(raw.property, 80),
    bedrooms: clean(raw.bedrooms, 40),
    bathrooms: clean(raw.bathrooms, 40),
    sqft: clean(raw.sqft, 40),
    pets: clean(raw.pets, 40),
    condition: clean(raw.condition, 60),
    date: clean(raw.date, 10),
    timeSlot: clean(raw.timeSlot, 60),
    message: clean(raw.message, 1500),
  };
  const errors: Partial<Record<keyof LeadInput, string>> = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (data.phone.replace(/\D/g, "").length < 7) errors.phone = "Please enter a valid phone number.";
  if (data.email && !EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (!data.service) errors.service = "Please choose an option.";

  if (kind === "booking") {
    const ms = DATE_RE.test(data.date) ? Date.parse(`${data.date}T00:00:00Z`) : NaN;
    // One day of slack so a visitor in a timezone behind UTC can still pick "today".
    if (Number.isNaN(ms) || ms < Date.now() - 36 * 3600 * 1000) errors.date = "Please choose a date from today onward.";
    if (!data.timeSlot) errors.timeSlot = "Please choose a time slot.";
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

/** "Mon, Dec 14" from a YYYY-MM-DD string, without timezone shifts. */
export function prettyDate(date: string) {
  const ms = Date.parse(`${date}T00:00:00Z`);
  if (Number.isNaN(ms)) return date;
  return new Date(ms).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
}

/** Plain text lines describing a lead. Used for the email, the webhook text and the SMS. */
export function leadLines(lead: LeadInput): [label: string, value: string][] {
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Service", lead.service],
    ["Property", lead.property],
    ["Preferred date", lead.date ? prettyDate(lead.date) : ""],
    ["Preferred time", lead.timeSlot],
    ["Bedrooms", lead.bedrooms],
    ["Bathrooms", lead.bathrooms],
    ["Square footage", lead.sqft],
    ["Pets", lead.pets],
    ["Condition", lead.condition],
    ["Notes", lead.message],
  ];
  return rows.filter(([, v]) => v);
}

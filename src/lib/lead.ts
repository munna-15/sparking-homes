export type LeadInput = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

export type LeadResult =
  | { ok: true; data: LeadInput }
  | { ok: false; errors: Partial<Record<keyof LeadInput, string>> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

export function validateLead(body: unknown): LeadResult {
  const raw = (body ?? {}) as Record<string, unknown>;
  const data: LeadInput = {
    name: clean(raw.name, 120),
    phone: clean(raw.phone, 40),
    email: clean(raw.email, 160),
    service: clean(raw.service, 120),
    message: clean(raw.message, 1500),
  };
  const errors: Partial<Record<keyof LeadInput, string>> = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (data.phone.replace(/\D/g, "").length < 7) errors.phone = "Please enter a valid phone number.";
  if (data.email && !EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (!data.service) errors.service = "Please choose an option.";
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

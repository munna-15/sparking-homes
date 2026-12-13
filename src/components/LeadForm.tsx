"use client";

import { useId, useState, type FormEvent } from "react";
import { site } from "@/config/site";
import { HomeDetailsFields, inputCls, labelCls } from "./HomeDetails";

const { form: copy } = site;
const serviceOptions = [...site.services.items.map((s) => s.title), ...copy.extraServiceOptions];

type Status = "idle" | "sending" | "done" | "error";
type Errors = Partial<Record<"name" | "phone" | "email" | "service", string>>;


export function LeadForm({ variant }: { variant: "hero" | "book" }) {
  const uid = useId();
  const full = variant === "book";
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const payload = {
      kind: "quote",
      name: raw.name,
      phone: raw.phone,
      email: raw.email ?? "",
      service: raw.service,
      property: raw.property ?? "",
      bedrooms: raw.bedrooms ?? "",
      bathrooms: raw.bathrooms ?? "",
      sqft: raw.sqft ?? "",
      pets: raw.pets ?? "",
      condition: raw.condition ?? "",
      website: raw.website ?? "",
      message: raw.notes ?? "",
    };
    setStatus("sending");
    setErrors({});
    setMessage("");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = (await res.json()) as { ok: boolean; errors?: Errors; error?: string };
      if (res.ok && json.ok) {
        setStatus("done");
        form.reset();
        return;
      }
      setErrors(json.errors ?? {});
      setMessage(json.error ?? "Please check the highlighted fields.");
      setStatus("error");
    } catch {
      setMessage(copy.networkError);
      setStatus("error");
    }
  }

  const err = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${uid}-${key}-err`} className="mt-1 text-sm font-semibold text-red-700">
        {errors[key]}
      </p>
    ) : null;

  if (status === "done") {
    return (
      <div role="status" className="rounded-2xl bg-white p-8 text-ink shadow-2xl">
        <h2 className="text-2xl font-extrabold">{copy.successTitle}</h2>
        <p className="mt-2 text-muted">{copy.successText}</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 font-extrabold text-teal underline">
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form id={full ? "book-form" : undefined} onSubmit={onSubmit} noValidate className={`relative rounded-2xl bg-white p-6 text-ink shadow-2xl ${full ? "sm:p-8" : ""}`}>
      {!full && (
        <div className="mb-5">
          <h2 className="text-2xl font-extrabold leading-tight">{copy.heroTitle}</h2>
          <p className="mt-1 text-[15px] text-muted">{copy.heroSub}</p>
        </div>
      )}
      <div className="flex flex-col gap-4">
        <div>
          <label htmlFor={`${uid}-name`} className={labelCls}>Your name</label>
          <input id={`${uid}-name`} name="name" type="text" autoComplete="name" required className={inputCls} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-err` : undefined} />
          {err("name")}
        </div>
        <div className={full ? "grid gap-4 sm:grid-cols-2" : ""}>
          <div>
            <label htmlFor={`${uid}-phone`} className={labelCls}>Phone</label>
            <input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" required className={inputCls} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${uid}-phone-err` : undefined} />
            {err("phone")}
          </div>
          {full && (
            <div>
              <label htmlFor={`${uid}-email`} className={labelCls}>Email</label>
              <input id={`${uid}-email`} name="email" type="email" autoComplete="email" className={inputCls} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-email-err` : undefined} />
              {err("email")}
            </div>
          )}
        </div>
        <div className={full ? "grid gap-4 sm:grid-cols-2" : ""}>
          <div>
            <label htmlFor={`${uid}-service`} className={labelCls}>{copy.serviceLabel}</label>
            <select id={`${uid}-service`} name="service" required defaultValue={serviceOptions[0]} className={inputCls}>
              {serviceOptions.map((o) => (<option key={o}>{o}</option>))}
            </select>
            {err("service")}
          </div>
          {full && (
            <div>
              <label htmlFor={`${uid}-beds`} className={labelCls}>{copy.propertyLabel}</label>
              <select id={`${uid}-beds`} name="property" defaultValue={copy.propertyOptions[0]} className={inputCls}>
                {copy.propertyOptions.map((o) => (<option key={o}>{o}</option>))}
              </select>
            </div>
          )}
        </div>
        {full && <HomeDetailsFields uid={uid} />}
        {full && (
          <div>
            <label htmlFor={`${uid}-notes`} className={labelCls}>{copy.notesLabel}</label>
            <textarea id={`${uid}-notes`} name="notes" rows={3} className={`${inputCls} py-3`} placeholder={copy.notesPlaceholder} />
          </div>
        )}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button type="submit" disabled={status === "sending"} className="btn w-full bg-teal text-white hover:bg-teal-dark disabled:opacity-70">
          {status === "sending" ? "Sending..." : copy.submit}
        </button>
        <p role="alert" aria-live="polite" className="min-h-5 text-center text-sm font-semibold text-red-700">{status === "error" ? message : ""}</p>
      </div>
    </form>
  );
}

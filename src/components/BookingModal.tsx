"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { site } from "@/config/site";
import { Icon } from "./Icon";

const copy = site.booking;
const hd = site.form.homeDetails;
const serviceOptions = [
  ...site.services.items.map((s) => s.title),
  ...site.form.extraServiceOptions,
];
const STEPS = ["Date & time", "Your home", "Your details"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* ------------------------------ helpers ------------------------------ */

const pad = (n: number) => String(n).padStart(2, "0");
const toIso = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function fromIso(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function prettyDate(iso: string) {
  if (!iso) return "";
  return fromIso(iso).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function nextDays(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      iso: toIso(d),
      weekday:
        i === 0
          ? "Today"
          : i === 1
            ? "Tomorrow"
            : d.toLocaleDateString("en-US", { weekday: "short" }),
      day: d.getDate(),
      month: d.toLocaleDateString("en-US", { month: "short" }),
    };
  });
}

/** "Morning 8 AM – 12 PM" -> ["Morning", "8 AM – 12 PM"] */
function splitSlot(slot: string): [string, string] {
  const [first, ...rest] = slot.split(" ");
  return [first, rest.join(" ")];
}

/* ------------------------------ context ------------------------------ */

const BookingContext = createContext<{ open: () => void }>({ open: () => {} });
export const useBooking = () => useContext(BookingContext);

/** Wrap the page once. Any <BookButton> inside it opens the booking window. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ open }), [open]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      {isOpen && <BookingDialog onClose={close} />}
    </BookingContext.Provider>
  );
}

/** A link-styled button that opens the booking window. Falls back to the quote form without JavaScript. */
export function BookButton({
  className,
  children,
  onClick,
}: {
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  const { open } = useBooking();
  return (
    <a
      href="#book"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
        open();
      }}
    >
      {children}
    </a>
  );
}

/* ------------------------------ small UI pieces ------------------------------ */

const fieldCls =
  "min-h-[3.25rem] w-full rounded-xl border-[1.5px] border-line bg-white px-4 text-[16px] text-ink shadow-sm transition placeholder:text-muted/60 focus:border-teal focus:outline-none focus:ring-4 focus:ring-teal/15";
const labelCls = "mb-1.5 block text-sm font-extrabold text-ink";

function Choice({
  active,
  onClick,
  children,
  className = "",
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`cursor-pointer border-[1.5px] transition duration-200 motion-reduce:transition-none ${
        active
          ? "border-teal bg-gradient-to-b from-teal to-teal-dark text-white shadow-[0_14px_28px_-14px_rgba(11,127,139,0.9)]"
          : "border-line bg-white text-ink hover:-translate-y-0.5 hover:border-teal hover:shadow-md"
      } ${className}`}
    >
      {children}
    </button>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${fieldCls} appearance-none pr-11`}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-teal"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}

function FieldError({ text }: { text?: string }) {
  return text ? (
    <p className="mt-1.5 text-sm font-bold text-red-700">{text}</p>
  ) : null;
}

function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <circle cx="20" cy="20" r="20" fill="#fff" />
      <path d="M12 22.5l8-8 8 8v7H12z" fill="#0B7F8B" />
      <path d="M12 26.2c2.7-2 5.3 2 8 0s5.3 2 8 0v3.3H12z" fill="#19A7B5" />
      <path
        d="M26.5 8l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z"
        fill="#FFC83D"
      />
    </svg>
  );
}

/* ------------------------------ the dialog ------------------------------ */

type FormState = {
  date: string;
  timeSlot: string;
  service: string;
  property: string;
  bedrooms: string;
  bathrooms: string;
  sqft: string;
  pets: string;
  condition: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  website: string;
};
type Errors = Partial<
  Record<"name" | "phone" | "email" | "service" | "date" | "timeSlot", string>
>;

function BookingDialog({ onClose }: { onClose: () => void }) {
  const uid = useId();
  const panel = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const days = useMemo(() => nextDays(14), []);
  const today = days[0].iso;

  const [shown, setShown] = useState(false);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [sms, setSms] = useState(false);
  const [f, setF] = useState<FormState>({
    date: "",
    timeSlot: "",
    service: serviceOptions[0],
    property: site.form.propertyOptions[0],
    bedrooms: "",
    bathrooms: "",
    sqft: "",
    pets: "",
    condition: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
    website: "",
  });
  const set = (k: keyof FormState) => (v: string) =>
    setF((p) => ({ ...p, [k]: v }));

  /* open animation, scroll lock, Escape, focus trap, focus restore */
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    const raf = requestAnimationFrame(() => setShown(true));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const els = Array.from(
        panel.current.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input:not([disabled]):not([tabindex="-1"]),select,textarea',
        ),
      );
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panel.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [step, status]);

  async function submit() {
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "booking",
          name: f.name,
          phone: f.phone,
          email: f.email,
          service: f.service,
          property: f.property,
          bedrooms: f.bedrooms,
          bathrooms: f.bathrooms,
          sqft: f.sqft,
          pets: f.pets,
          condition: f.condition,
          date: f.date,
          timeSlot: f.timeSlot,
          message: f.notes,
          website: f.website,
        }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        sms?: boolean;
        errors?: Errors;
        error?: string;
      };
      if (res.ok && json.ok) {
        setSms(Boolean(json.sms));
        setStatus("done");
        return;
      }
      const e = json.errors ?? {};
      setErrors(e);
      setMessage(json.error ?? "Please check the highlighted fields.");
      if (e.date || e.timeSlot) setStep(0);
      else if (e.name || e.phone || e.email) setStep(2);
      setStatus("idle");
    } catch {
      setMessage(site.form.networkError);
      setStatus("idle");
    }
  }

  function next() {
    const e: Errors = {};
    if (step === 0) {
      if (!f.date) e.date = "Please pick a date.";
      if (!f.timeSlot) e.timeSlot = "Please pick a time slot.";
    }
    if (step === 2) {
      if (f.name.trim().length < 2) e.name = "Please enter your name.";
      if (f.phone.replace(/\D/g, "").length < 7)
        e.phone = "Please enter a valid phone number.";
      if (f.email && !EMAIL_RE.test(f.email))
        e.email = "Please enter a valid email address.";
    }
    setErrors(e);
    setMessage("");
    if (Object.keys(e).length) return;
    if (step < 2) setStep(step + 1);
    else void submit();
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    next();
  }

  const textAlert = copy.demoMode || sms;
  const [slotTitle, slotTime] = f.timeSlot ? splitSlot(f.timeSlot) : ["", ""];

  return (
    <div
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-[100] flex items-end justify-center bg-deep/75 backdrop-blur-md transition-opacity duration-300 motion-reduce:transition-none sm:items-center sm:p-6 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={copy.title}
        tabIndex={-1}
        className={`relative flex max-h-[94dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-[0_50px_140px_-30px_rgba(0,0,0,0.7)] outline-none transition duration-300 motion-reduce:transition-none sm:rounded-3xl md:h-[min(94dvh,46rem)] md:flex-row ${
          shown
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-6 scale-[0.98] opacity-0"
        }`}
      >
        {/* ---------- Left: brand panel (tablet and desktop) ---------- */}
        <aside className="relative hidden w-[20rem] shrink-0 flex-col justify-between overflow-hidden bg-gradient-to-br from-teal via-[#0a6f7b] to-deep p-8 text-white md:flex">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-sun/25 blur-3xl"
          />

          <div className="relative">
            <div className="flex items-center gap-3">
              <Logo />
              <p className="text-lg font-extrabold leading-tight">
                {site.shortName}
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                  {site.logoSubtitle}
                </span>
              </p>
            </div>
            <p className="mt-10 inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-sun">
              <Icon name="bolt" className="h-4 w-4" strokeWidth={2.4} />
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.08] tracking-tight">
              {copy.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/80">
              {copy.sub}
            </p>
            <ul className="mt-7 flex flex-col gap-3 text-[15px] font-bold">
              {site.hero.points.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/15 ring-1 ring-white/25">
                    <Icon
                      name="check"
                      className="h-3.5 w-3.5"
                      strokeWidth={3.2}
                    />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex flex-col gap-3">
            {(f.date || f.timeSlot) && (
              <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun">
                  Your visit
                </p>
                {f.date && (
                  <p className="mt-1.5 text-[15px] font-extrabold">
                    {prettyDate(f.date)}
                  </p>
                )}
                {f.timeSlot && (
                  <p className="text-sm text-white/80">
                    {slotTitle} · {slotTime}
                  </p>
                )}
              </div>
            )}
            <a
              href={`tel:${site.phoneHref}`}
              className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur transition hover:bg-white/15"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-sun text-deep">
                <Icon name="phone" className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="text-sm leading-tight text-white/80">
                Prefer to talk?
                <strong className="block text-base text-white">
                  {site.phone}
                </strong>
              </span>
            </a>
          </div>
        </aside>

        {/* ---------- Right: steps ---------- */}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          {/* top bar */}
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-8">
            {status === "done" ? (
              <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-teal">
                {copy.successTitle}
              </p>
            ) : (
              <div className="flex items-center gap-3">
                <Logo className="h-8 w-8 md:hidden" />
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-teal">
                    Step {step + 1} of {STEPS.length}
                  </p>
                  <p className="text-lg font-extrabold leading-tight">
                    {STEPS[step]}
                  </p>
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.close}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-white transition hover:border-teal hover:text-teal"
            >
              <Icon name="close" className="h-5 w-5" strokeWidth={2.4} />
            </button>
          </div>

          {status === "done" ? (
            /* ---------- Success ---------- */
            <div
              ref={body}
              role="status"
              className="flex-1 overflow-y-auto px-5 py-8 sm:px-10 sm:py-12"
            >
              <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-b from-teal to-teal-dark text-white shadow-[0_18px_36px_-14px_rgba(11,127,139,0.9)] ring-8 ring-aqua">
                <Icon name="check" className="h-8 w-8" strokeWidth={3} />
              </span>
              <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl">
                {copy.successTitle}
              </h2>
              <p className="mt-3 max-w-md text-lg text-muted">
                {textAlert ? copy.successText : copy.successTextNoSms}
              </p>

              <dl className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                {[
                  ["Date", prettyDate(f.date)],
                  ["Time", f.timeSlot],
                  ["Service", f.service],
                  ["Property", f.property],
                ].map(([k, v]) => (
                  <div key={k} className="bg-foam px-5 py-3.5">
                    <dt className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-teal">
                      {k}
                    </dt>
                    <dd className="mt-0.5 font-bold">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn bg-teal text-white shadow-[0_14px_30px_-14px_rgba(11,127,139,0.9)] hover:bg-teal-dark"
                >
                  {copy.close}
                </button>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="btn border-2 border-teal text-teal hover:bg-aqua"
                >
                  <Icon name="phone" className="h-5 w-5" />
                  {site.phone}
                </a>
              </div>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              className="flex min-h-0 flex-1 flex-col"
            >
              {/* progress */}
              <div className="flex gap-2 px-5 pt-4 sm:px-8" aria-hidden="true">
                {STEPS.map((s, i) => (
                  <span
                    key={s}
                    className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i <= step ? "bg-gradient-to-r from-teal to-lagoon" : "bg-line"}`}
                  />
                ))}
              </div>

              {/* scrollable body */}
              <div
                ref={body}
                className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-8"
              >
                {/* STEP 1: date and time */}
                {step === 0 && (
                  <div className="flex flex-col gap-7">
                    <fieldset>
                      <legend className={labelCls}>{copy.dateLabel}</legend>
                      <div className="grid grid-cols-5 gap-2 sm:grid-cols-7">
                        {days.map((d) => (
                          <Choice
                            key={d.iso}
                            active={f.date === d.iso}
                            onClick={() => set("date")(d.iso)}
                            className="flex min-h-[4.6rem] flex-col items-center justify-center rounded-2xl px-1 py-2"
                          >
                            <span
                              className={`text-[10px] font-extrabold uppercase tracking-wide ${f.date === d.iso ? "text-white/80" : "text-muted"}`}
                            >
                              {d.weekday}
                            </span>
                            <span className="text-xl font-extrabold leading-tight">
                              {d.day}
                            </span>
                            <span
                              className={`text-[10px] font-bold uppercase ${f.date === d.iso ? "text-white/80" : "text-muted"}`}
                            >
                              {d.month}
                            </span>
                          </Choice>
                        ))}
                      </div>
                      <div className="mt-3 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
                        <label
                          htmlFor={`${uid}-date`}
                          className="text-sm font-bold text-muted"
                        >
                          Need a later date?
                        </label>
                        <input
                          id={`${uid}-date`}
                          type="date"
                          min={today}
                          value={f.date}
                          onChange={(e) => set("date")(e.target.value)}
                          className={`${fieldCls} sm:max-w-[13rem]`}
                        />
                      </div>
                      <FieldError text={errors.date} />
                    </fieldset>

                    <fieldset>
                      <legend className={labelCls}>{copy.timeLabel}</legend>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {copy.timeSlots.map((slot) => {
                          const [title, time] = splitSlot(slot);
                          const active = f.timeSlot === slot;
                          return (
                            <Choice
                              key={slot}
                              active={active}
                              onClick={() => set("timeSlot")(slot)}
                              className="flex items-center gap-3.5 rounded-2xl px-5 py-4 text-left"
                            >
                              <span
                                className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${active ? "bg-white/20" : "bg-aqua text-teal"}`}
                              >
                                <Icon
                                  name="clock"
                                  className="h-5 w-5"
                                  strokeWidth={2.2}
                                />
                              </span>
                              <span>
                                <span className="block text-lg font-extrabold leading-tight">
                                  {title}
                                </span>
                                <span
                                  className={`block text-sm font-bold ${active ? "text-white/85" : "text-muted"}`}
                                >
                                  {time}
                                </span>
                              </span>
                            </Choice>
                          );
                        })}
                      </div>
                      <FieldError text={errors.timeSlot} />
                    </fieldset>
                  </div>
                )}

                {/* STEP 2: home */}
                {step === 1 && (
                  <div className="flex flex-col gap-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <SelectField
                        id={`${uid}-service`}
                        label={site.form.serviceLabel}
                        value={f.service}
                        onChange={set("service")}
                        options={serviceOptions}
                      />
                      <SelectField
                        id={`${uid}-property`}
                        label={site.form.propertyLabel}
                        value={f.property}
                        onChange={set("property")}
                        options={site.form.propertyOptions}
                      />
                    </div>

                    <div className="rounded-2xl border border-line bg-foam p-4 sm:p-5">
                      <p className="mb-4 text-[12px] font-extrabold uppercase tracking-[0.16em] text-teal">
                        {hd.heading}
                      </p>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <SelectField
                          id={`${uid}-beds`}
                          label={hd.bedrooms.label}
                          value={f.bedrooms}
                          onChange={set("bedrooms")}
                          options={hd.bedrooms.options}
                          placeholder={hd.choose}
                        />
                        <SelectField
                          id={`${uid}-baths`}
                          label={hd.bathrooms.label}
                          value={f.bathrooms}
                          onChange={set("bathrooms")}
                          options={hd.bathrooms.options}
                          placeholder={hd.choose}
                        />
                        <SelectField
                          id={`${uid}-sqft`}
                          label={hd.sqft.label}
                          value={f.sqft}
                          onChange={set("sqft")}
                          options={hd.sqft.options}
                          placeholder={hd.choose}
                        />
                        <SelectField
                          id={`${uid}-cond`}
                          label={hd.condition.label}
                          value={f.condition}
                          onChange={set("condition")}
                          options={hd.condition.options}
                          placeholder={hd.choose}
                        />
                      </div>
                      <fieldset className="mt-4">
                        <legend className={labelCls}>{hd.pets.label}</legend>
                        <div className="flex flex-wrap gap-2">
                          {hd.pets.options.map((o) => (
                            <Choice
                              key={o}
                              active={f.pets === o}
                              onClick={() => set("pets")(f.pets === o ? "" : o)}
                              className="inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-bold"
                            >
                              {o}
                            </Choice>
                          ))}
                        </div>
                      </fieldset>
                    </div>
                  </div>
                )}

                {/* STEP 3: contact */}
                {step === 2 && (
                  <div className="flex flex-col gap-4">
                    <div>
                      <label htmlFor={`${uid}-name`} className={labelCls}>
                        Your name
                      </label>
                      <input
                        id={`${uid}-name`}
                        type="text"
                        autoComplete="name"
                        value={f.name}
                        onChange={(e) => set("name")(e.target.value)}
                        aria-invalid={!!errors.name}
                        className={fieldCls}
                      />
                      <FieldError text={errors.name} />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor={`${uid}-phone`} className={labelCls}>
                          Phone
                        </label>
                        <input
                          id={`${uid}-phone`}
                          type="tel"
                          autoComplete="tel"
                          value={f.phone}
                          onChange={(e) => set("phone")(e.target.value)}
                          aria-invalid={!!errors.phone}
                          className={fieldCls}
                        />
                        <FieldError text={errors.phone} />
                      </div>
                      <div>
                        <label htmlFor={`${uid}-email`} className={labelCls}>
                          Email (optional)
                        </label>
                        <input
                          id={`${uid}-email`}
                          type="email"
                          autoComplete="email"
                          value={f.email}
                          onChange={(e) => set("email")(e.target.value)}
                          aria-invalid={!!errors.email}
                          className={fieldCls}
                        />
                        <FieldError text={errors.email} />
                      </div>
                    </div>
                    <div>
                      <label htmlFor={`${uid}-notes`} className={labelCls}>
                        {site.form.notesLabel}
                      </label>
                      <textarea
                        id={`${uid}-notes`}
                        rows={3}
                        value={f.notes}
                        onChange={(e) => set("notes")(e.target.value)}
                        placeholder={site.form.notesPlaceholder}
                        className={`${fieldCls} py-3`}
                      />
                    </div>

                    {/* honeypot */}
                    <div className="absolute -left-[9999px]" aria-hidden="true">
                      <label>
                        Website
                        <input
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={f.website}
                          onChange={(e) => set("website")(e.target.value)}
                        />
                      </label>
                    </div>

                    {/* review */}
                    <div className="rounded-2xl border border-line bg-foam p-4 sm:p-5">
                      <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-teal">
                        Your booking
                      </p>
                      <p className="mt-2 text-lg font-extrabold leading-snug">
                        {prettyDate(f.date)} · {f.timeSlot}
                      </p>
                      <p className="mt-0.5 text-[15px] text-muted">
                        {[f.service, f.property, f.bedrooms, f.bathrooms]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* sticky footer */}
              <div className="border-t border-line bg-white px-5 pb-5 pt-4 sm:px-8">
                <p
                  role="alert"
                  aria-live="polite"
                  className={`text-center text-sm font-bold text-red-700 ${message ? "mb-3" : ""}`}
                >
                  {message}
                </p>
                <div className="flex items-center gap-3">
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setErrors({});
                        setMessage("");
                        setStep(step - 1);
                      }}
                      className="btn min-h-[3.25rem] border-2 border-line px-6 text-ink hover:border-teal hover:text-teal"
                    >
                      Back
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn sheen min-h-[3.25rem] flex-1 bg-gradient-to-b from-teal to-teal-dark text-white shadow-[0_16px_32px_-14px_rgba(11,127,139,0.95)] hover:brightness-110 disabled:opacity-70"
                  >
                    {status === "sending"
                      ? "Sending..."
                      : step < 2
                        ? "Continue"
                        : copy.submit}
                    {step < 2 && <Icon name="arrow" className="h-5 w-5" />}
                  </button>
                </div>
                {copy.squareUrl && step === 2 && (
                  <a
                    href={copy.squareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 block text-center text-sm font-extrabold text-teal underline underline-offset-4"
                  >
                    {copy.squareLabel}
                  </a>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

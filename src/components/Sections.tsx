import type { ReactNode } from "react";
import { site } from "@/config/site";
import { Icon, Stars } from "./Icon";
import { Photo } from "./Photo";
import { LeadForm } from "./LeadForm";
import { Bubbles, CountUp, Glints, Wash, Wave } from "./Water";

function Heading({
  eyebrow,
  children,
  center = false,
  light = false,
}: {
  eyebrow: string;
  children: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Wash className={center ? "text-center" : ""}>
      <p
        className={`mb-3 inline-flex items-center gap-2.5 text-[13px] font-extrabold uppercase tracking-[0.16em] ${light ? "text-sun" : "text-teal"}`}
      >
        <span
          className={`h-0.5 w-7 rounded-full ${light ? "bg-sun" : "bg-teal"}`}
        />
        {eyebrow}
        {center && (
          <span
            className={`h-0.5 w-7 rounded-full ${light ? "bg-sun" : "bg-teal"}`}
          />
        )}
      </p>
      <h2
        className={`text-[1.9rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2.75rem] ${light ? "text-white" : ""}`}
      >
        {children}
      </h2>
    </Wash>
  );
}

/** Numbers strip, then the "why choose us" cards. */
export function Why() {
  const { why, stats, sections } = site;
  if (!sections.why && !sections.stats) return null;
  return (
    <section
      className="relative bg-white pb-16 pt-6 lg:pb-24"
      aria-label={why.heading}
    >
      <Wave tone="white" />
      <div className="wrap">
        {sections.why && (
          <>
            <Heading eyebrow={why.eyebrow} center>
              {why.heading}
            </Heading>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {why.items.map((w, i) => (
                <Wash key={w.title} delay={i * 90}>
                  <div className="h-full rounded-2xl border border-line bg-white p-7 text-center shadow-[0_18px_40px_-28px_rgba(8,97,107,0.55)] transition hover:-translate-y-1 hover:shadow-[0_26px_50px_-26px_rgba(8,97,107,0.6)]">
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-aqua text-teal ring-8 ring-foam">
                      <Icon
                        name={w.icon}
                        className="h-8 w-8"
                        strokeWidth={1.7}
                      />
                    </span>
                    <h3 className="mt-5 text-xl font-extrabold">{w.title}</h3>
                    <p className="mt-1.5 text-base text-muted">{w.text}</p>
                  </div>
                </Wash>
              ))}
            </div>
          </>
        )}

        {sections.stats && stats.length > 0 && (
          <Wash className={sections.why ? "mt-14" : ""}>
            <dl className="relative grid overflow-hidden rounded-3xl bg-gradient-to-br from-teal to-deep text-white sm:grid-cols-2 lg:grid-cols-4">
              <Bubbles count={5} />
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`relative p-7 text-center ${i > 0 ? "border-t border-white/15 sm:border-t-0 lg:border-l" : ""} ${i === 1 || i === 3 ? "sm:border-l" : ""}`}
                >
                  <dd className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                    {s.value !== undefined ? (
                      <CountUp
                        to={s.value}
                        decimals={s.decimals ?? 0}
                        suffix={s.suffix ?? ""}
                      />
                    ) : (
                      s.text
                    )}
                  </dd>
                  <dt className="mt-1 text-[15px] font-bold text-[#cdeef0]">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Wash>
        )}
      </div>
    </section>
  );
}

/** Centres a short last row in the 3-column grid (for example 5 or 7 services). */
function colStart(i: number, n: number) {
  const rest = n % 3;
  if (rest === 2 && i === n - 2) return "lg:col-start-2";
  if (rest === 1 && i === n - 1) return "lg:col-start-3";
  return "";
}

export function Services() {
  const { services } = site;
  if (!site.sections.services) return null;
  return (
    <section id="services" className="relative bg-foam pb-16 pt-8 lg:pb-28">
      <Wave tone="foam" dir="right" />
      <div className="wrap">
        <Heading eyebrow={services.eyebrow} center>
          {services.heading}
        </Heading>
        <Wash>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted">
            {services.intro}
          </p>
        </Wash>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {services.items.map((s, i) => (
            <Wash
              key={s.id}
              delay={(i % 3) * 100}
              className={`lg:col-span-2 ${colStart(i, services.items.length)}`}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_16px_36px_-26px_rgba(8,97,107,0.5)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_56px_-26px_rgba(8,97,107,0.6)]">
                <div className="sheen relative">
                  <Photo
                    src={s.image}
                    alt={s.title}
                    label={`Photo: ${s.title.toLowerCase()}`}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[4/3]"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 28"
                    preserveAspectRatio="none"
                    className="absolute -bottom-px left-0 h-5 w-full fill-white"
                  >
                    <path d="M0 14C70 0 130 0 200 14S330 28 400 14V28H0Z" />
                  </svg>
                  {s.price && (
                    <span className="absolute right-3 top-3 rounded-full bg-sun px-3 py-1 text-sm font-extrabold text-deep shadow">
                      {s.price}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-2 px-5 pb-6 pt-2">
                  <h3 className="text-xl font-extrabold">{s.title}</h3>
                  <p className="flex-1 text-base text-muted">{s.text}</p>
                  <a
                    href="#book"
                    className="mt-2 inline-flex items-center gap-2 font-extrabold text-teal"
                  >
                    {services.cardLink}{" "}
                    <Icon
                      name="arrow"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </article>
            </Wash>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const { about } = site;
  if (!site.sections.about) return null;
  return (
    <section id="about" className="relative bg-aqua pb-16 pt-8 lg:pb-28">
      <Wave tone="aqua" />
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Wash className="relative mx-auto w-full max-w-md">
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] shadow-[0_40px_70px_-35px_rgba(8,97,107,0.7)]">
              <Photo
                src={about.image}
                alt={about.photoAlt}
                label={about.photoLabel}
                sizes="(min-width: 1024px) 480px, 100vw"
                className="aspect-[4/5] w-full"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 400 40"
                preserveAspectRatio="none"
                className="absolute -bottom-px left-0 h-9 w-full fill-aqua"
              >
                <path d="M0 22C70 4 130 4 200 22S330 40 400 22V40H0Z" />
              </svg>
            </div>
            <div className="absolute -right-3 bottom-8 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-right-8">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-teal text-white">
                <Icon name="heart" className="h-6 w-6" />
              </span>
              <span className="text-sm font-bold leading-tight">
                {about.badge.title}
                <br />
                <span className="font-semibold text-muted">
                  {about.badge.text}
                </span>
              </span>
            </div>
            <span className="absolute -left-3 top-8 rounded-full bg-sun px-4 py-2 text-sm font-extrabold text-deep shadow-lg">
              {about.ratingChip}
            </span>
          </div>
        </Wash>
        <div>
          <Heading eyebrow={about.eyebrow}>{about.heading}</Heading>
          <Wash delay={120}>
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`${i === 0 ? "mt-6" : "mt-3.5"} text-lg text-[#2c4852]`}
              >
                {p}
              </p>
            ))}
            <ul className="mt-7 grid gap-3 font-bold sm:grid-cols-2">
              {about.points.map((a) => (
                <li key={a} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal text-white">
                    <Icon
                      name="check"
                      className="h-3.5 w-3.5"
                      strokeWidth={3.4}
                    />
                  </span>
                  {a}
                </li>
              ))}
            </ul>
            <a
              href="#book"
              className="btn sheen mt-9 bg-teal text-white shadow-[0_16px_30px_-14px_rgba(8,97,107,0.8)] hover:bg-teal-dark"
            >
              {about.button}
            </a>
          </Wash>
        </div>
      </div>
    </section>
  );
}

export function AddOns() {
  const { addons } = site;
  if (!site.sections.addons) return null;
  return (
    <section id="addons" className="relative bg-white pb-16 pt-8 lg:pb-28">
      <Wave tone="white" dir="right" />
      <div className="wrap">
        <Heading eyebrow={addons.eyebrow} center>
          {addons.heading}
        </Heading>
        <Wash>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg text-muted">
            {addons.intro}
          </p>
        </Wash>
        <Wash delay={100} className="mx-auto mt-10 max-w-2xl">
          <ul className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_50px_-30px_rgba(8,97,107,0.55)]">
            {addons.items.map((a, i) => (
              <li
                key={a.name}
                className={`flex items-center justify-between gap-4 px-6 py-5 ${i > 0 ? "border-t border-line" : ""}`}
              >
                <span className="flex items-center gap-3 text-lg font-bold">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-aqua text-teal">
                    <Icon name="check" className="h-4 w-4" strokeWidth={3} />
                  </span>
                  {a.name}
                </span>
                <span className="shrink-0 rounded-full bg-sun px-4 py-1.5 text-base font-extrabold text-deep">
                  {a.price}
                </span>
              </li>
            ))}
          </ul>
          {addons.footnote && (
            <p className="mt-5 text-center text-[15px] text-muted">
              {addons.footnote}
            </p>
          )}
        </Wash>
      </div>
    </section>
  );
}

export function Included() {
  const { included } = site;
  if (!site.sections.included) return null;
  return (
    <section className="relative isolate overflow-visible bg-deep pb-16 pt-8 text-white lg:pb-28">
      <Wave tone="deep" dir="right" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        <Bubbles count={8} />
      </div>
      <Glints
        items={[
          { top: "10%", left: "8%", size: 16, delay: 0.4 },
          { top: "76%", left: "90%", size: 20, delay: 1.8 },
        ]}
      />
      <div className="wrap">
        <Heading eyebrow={included.eyebrow} center light>
          {included.heading}
        </Heading>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {included.groups.map((r, i) => (
            <Wash key={r.title} delay={i * 90}>
              <div className="streak h-full rounded-2xl bg-white p-6 text-ink shadow-[0_24px_50px_-26px_rgba(0,0,0,0.7)]">
                <h3 className="mb-4 flex items-center gap-2.5 text-xl font-extrabold">
                  <span className="h-6 w-1.5 rounded-full bg-sun" />
                  {r.title}
                </h3>
                <ul className="flex flex-col gap-2.5 text-base">
                  {r.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5">
                      <Icon
                        name="check"
                        className="mt-1.5 h-[18px] w-[18px] shrink-0 text-teal"
                        strokeWidth={3}
                      />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Wash>
          ))}
        </div>
        {included.note && (
          <p className="mt-8 text-center text-[15px] text-[#b9d3d7]">
            {included.note}
          </p>
        )}
      </div>
    </section>
  );
}

/** Upscale homes and vacation rentals gallery. Photos are placeholders until the real ones are added in site.ts. */
export function Showcase() {
  const { showcase } = site;
  if (!site.sections.showcase) return null;
  const n = showcase.items.length;
  const cols =
    n === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : n === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <section id="showcase" className="relative bg-white pb-16 pt-8 lg:pb-28">
      <Wave tone="white" dir="right" />
      <div className="wrap">
        <Heading eyebrow={showcase.eyebrow} center>
          {showcase.heading}
        </Heading>
        <Wash>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted">
            {showcase.intro}
          </p>
        </Wash>
        <div className={`mt-12 grid gap-6 ${cols}`}>
          {showcase.items.map((s, i) => (
            <Wash key={s.title} delay={(i % 3) * 100}>
              <figure className="group relative overflow-hidden rounded-2xl border border-line bg-white shadow-[0_16px_36px_-26px_rgba(8,97,107,0.5)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_56px_-26px_rgba(8,97,107,0.6)]">
                <Photo
                  src={s.image}
                  alt={`${s.title}, ${s.place}`}
                  label={`Photo: ${s.title.toLowerCase()}`}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/5]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-teal shadow">
                  {showcase.sampleBadge}
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 via-deep/60 to-transparent px-5 pb-5 pt-16 text-white">
                  <h3 className="text-xl font-extrabold leading-snug">{s.title}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-[15px] font-bold text-[#dff2f3]">
                    <Icon name="pin" className="h-4 w-4 text-sun" strokeWidth={2.2} />
                    {s.place}
                  </p>
                </figcaption>
              </figure>
            </Wash>
          ))}
        </div>
        {showcase.note && (
          <p className="mt-8 text-center text-[15px] text-muted">{showcase.note}</p>
        )}
      </div>
    </section>
  );
}

export function Reviews() {
  const { reviews } = site;
  if (!site.sections.reviews) return null;
  return (
    <section id="reviews" className="relative bg-aqua pb-16 pt-8 lg:pb-28">
      <Wave tone="aqua" />
      <div className="wrap">
        <Heading eyebrow={reviews.eyebrow} center>
          {reviews.heading}
        </Heading>
        {reviews.intro && (
          <Wash>
            <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted">
              {reviews.intro}
            </p>
          </Wash>
        )}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.items.map((r, i) => (
            <Wash key={r.name} delay={i * 110}>
              <figure className="relative flex h-full flex-col gap-4 rounded-2xl bg-white p-7 shadow-[0_20px_44px_-28px_rgba(8,97,107,0.55)]">
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-3 font-serif text-7xl leading-none text-aqua"
                >
                  &ldquo;
                </span>
                <Stars />
                <blockquote className="relative flex-1 text-[17px]">
                  {r.text}
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-teal font-extrabold text-white">
                    {r.initial ?? r.name[0]}
                  </span>
                  <span>
                    <strong>{r.name}</strong>
                    {r.place && (
                      <>
                        <br />
                        <span className="text-[15px] text-muted">
                          {r.place}
                        </span>
                      </>
                    )}
                  </span>
                </figcaption>
              </figure>
            </Wash>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowFaq() {
  const { howItWorks, faq, sections } = site;
  if (!sections.howItWorks && !sections.faq) return null;
  const both = sections.howItWorks && sections.faq;
  return (
    <section id="faq" className="relative bg-white pb-16 pt-8 lg:pb-28">
      <Wave tone="white" dir="right" />
      <div
        className={`wrap grid items-start gap-14 lg:gap-20 ${both ? "lg:grid-cols-2" : "mx-auto max-w-3xl"}`}
      >
        {sections.howItWorks && (
          <div>
            <Heading eyebrow={howItWorks.eyebrow}>{howItWorks.heading}</Heading>
            <ol className="relative mt-10 flex flex-col gap-8">
              <span
                aria-hidden="true"
                className="absolute bottom-6 left-[21px] top-6 w-0.5 bg-gradient-to-b from-teal to-mist"
              />
              {howItWorks.steps.map((s, i) => (
                <Wash
                  as="li"
                  key={s.title}
                  delay={i * 110}
                  className="relative flex gap-5"
                >
                  <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-teal text-[19px] font-extrabold text-white ring-8 ring-white">
                    {i + 1}
                  </span>
                  <span>
                    <strong className="text-[19px]">{s.title}</strong>
                    <br />
                    <span className="text-muted">{s.text}</span>
                  </span>
                </Wash>
              ))}
            </ol>
          </div>
        )}
        {sections.faq && (
          <div>
            <Heading eyebrow={faq.eyebrow}>{faq.heading}</Heading>
            <Wash delay={100}>
              <div className="mt-8 border-t border-line">
                {faq.items.map((f) => (
                  <details
                    key={f.q}
                    className="group border-b border-line py-5"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-aqua text-teal transition group-open:rotate-45 group-open:bg-teal group-open:text-white">
                        <Icon
                          name="plus"
                          className="h-5 w-5"
                          strokeWidth={2.6}
                        />
                      </span>
                    </summary>
                    <p className="mt-3 max-w-lg text-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </Wash>
          </div>
        )}
      </div>
    </section>
  );
}

export function Book() {
  const { book } = site;
  return (
    <section
      id="book"
      className="relative isolate bg-gradient-to-b from-teal via-[#0a6f7b] to-deep pb-16 pt-10 lg:pb-28"
    >
      <Wave tone="teal" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        <Bubbles count={10} />
      </div>
      <Glints
        items={[
          { top: "14%", left: "46%", size: 18, delay: 0.8 },
          { top: "80%", left: "8%", size: 14, delay: 2 },
        ]}
      />
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Wash className="text-white">
          <p className="mb-3 inline-flex items-center gap-2.5 text-[13px] font-extrabold uppercase tracking-[0.16em] text-sun">
            <span className="h-0.5 w-7 rounded-full bg-sun" />
            {book.eyebrow}
          </p>
          <h2 className="text-[2.1rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
            {book.heading}
          </h2>
          <p className="mt-5 max-w-lg text-lg text-[#dff2f3] sm:text-xl">
            {book.text}
          </p>
          <ul className="mt-8 flex flex-col gap-3.5 text-lg font-bold">
            <li>
              <a
                href={`tel:${site.phoneHref}`}
                className="flex items-center gap-3"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white/15">
                  <Icon name="phone" className="h-5 w-5" />
                </span>
                {site.phone}
              </a>
            </li>
            {site.email && (
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white/15">
                    <Icon name="arrow" className="h-5 w-5 -rotate-45" />
                  </span>
                  {site.email}
                </a>
              </li>
            )}
            {site.social.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white/15">
                    <Icon name="arrow" className="h-5 w-5 -rotate-45" />
                  </span>
                  Find us on {s.label}
                </a>
              </li>
            ))}
            <li className="pl-14 text-base font-medium text-[#cdeef0]">
              {site.hours}
            </li>
            <li className="pl-14 text-base font-medium text-[#cdeef0]">
              {site.serviceArea}
            </li>
          </ul>
        </Wash>
        <Wash delay={120}>
          <LeadForm variant="book" />
        </Wash>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { Icon } from "./Icon";
import { Wash, Wave } from "./Water";

const { pricing } = site;
const options = pricing.frequencies;

const round5 = (n: number) => Math.round(n / 5) * 5;

export function Pricing() {
  const [selected, setSelected] = useState(pricing.defaultFrequency);
  const active = options.find((o) => o.key === selected) ?? options[0];

  return (
    <section id="pricing" className="relative bg-white pb-16 pt-8 lg:pb-28">
      <Wave tone="white" />
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 inline-flex items-center gap-2.5 text-[13px] font-extrabold uppercase tracking-[0.16em] text-teal"><span className="h-0.5 w-7 rounded-full bg-teal" />{pricing.eyebrow}<span className="h-0.5 w-7 rounded-full bg-teal" /></p>
          <h2 className="text-[1.9rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2.75rem]">{pricing.heading}</h2>
          <p className="mt-4 text-lg text-muted">{pricing.intro}</p>
        </div>

        <div className="mt-7 flex justify-center">
          <div role="group" aria-label="Visit frequency" className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-aqua p-1.5 shadow-inner">
            {options.map((o) => (
              <button
                key={o.key}
                type="button"
                aria-pressed={selected === o.key}
                onClick={() => setSelected(o.key)}
                className={`min-h-11 rounded-full px-5 font-extrabold transition-colors ${selected === o.key ? "bg-teal text-white shadow-md" : "text-ink hover:bg-white"}`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-11 grid gap-7 md:grid-cols-3">
          {pricing.plans.map((h) => (
            <Wash key={h.name} delay={0} className="h-full"><div className={`relative flex h-full flex-col rounded-2xl bg-white p-7 transition hover:-translate-y-1 ${h.popular ? "border-2 border-teal shadow-[0_34px_60px_-30px_rgba(8,97,107,0.75)] md:-translate-y-3 md:hover:-translate-y-4" : "border border-line shadow-[0_18px_40px_-30px_rgba(8,97,107,0.55)]"}`}>
              {h.popular && <p className="absolute -top-3.5 left-7 z-10 rounded-full bg-sun px-3.5 py-0.5 text-[13px] font-extrabold">{pricing.popularLabel}</p>}
              <h3 className="text-2xl font-extrabold">{h.name}</h3>
              <p className="mt-1 text-muted">{h.text}</p>
              <p className="mt-5 flex items-baseline gap-2">
                <span className="text-5xl font-extrabold leading-none" aria-live="polite">${round5(h.base * active.mult)}</span>
                <span className="font-bold text-muted">per visit</span>
              </p>
              <p className="mt-1.5 text-[15px] font-bold text-teal-dark">{active.note}</p>
              <ul className="mb-6 mt-5 flex flex-1 flex-col gap-2.5">
                {h.items.map((i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-teal" strokeWidth={2.8} />
                    {i}
                  </li>
                ))}
              </ul>
              <a href="#book" className="btn w-full bg-teal text-white hover:bg-teal-dark">{pricing.button}</a>
            </div></Wash>
          ))}
        </div>
        <p className="mt-6 text-center text-[15px] text-muted">{pricing.footnote}</p>
      </div>
    </section>
  );
}

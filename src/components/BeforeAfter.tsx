"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/config/site";
import { Wash, Wave } from "./Water";

/** Drag the handle (or use the keyboard) to compare before and after. */
export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const { before, after } = site.beforeAfter;

  return (
    <section className="relative bg-foam pb-16 pt-8 lg:pb-28">
      <Wave tone="foam" dir="right" />
      <div className="wrap">
        <Wash className="text-center">
          <p className="mb-3 inline-flex items-center gap-2.5 text-[13px] font-extrabold uppercase tracking-[0.16em] text-teal">
            <span className="h-0.5 w-7 rounded-full bg-teal" />
            {site.beforeAfter.eyebrow}
            <span className="h-0.5 w-7 rounded-full bg-teal" />
          </p>
          <h2 className="text-[1.9rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2.75rem]">
            {site.beforeAfter.heading}
          </h2>
          <p className="mt-3 text-lg text-muted">{site.beforeAfter.text}</p>
        </Wash>
        <Wash kind="wipe" className="mx-auto mt-10 max-w-3xl">
          <div className="relative aspect-[4/3] select-none overflow-hidden rounded-3xl bg-photo shadow-[0_40px_70px_-36px_rgba(8,97,107,0.7)] sm:aspect-[16/10]">
            {after ? (
              <Image
                src={after}
                alt="Home after cleaning"
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-end justify-end bg-[#bfe0e3] p-5 text-sm font-bold text-photo-ink"
              >
                After photo
              </div>
            )}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              {before ? (
                <Image
                  src={before}
                  alt="Home before cleaning"
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-end justify-start bg-[#d9d3c7] p-5 text-sm font-bold text-[#6b6557]"
                >
                  Before photo
                </div>
              )}
            </div>
            <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3.5 py-1 text-sm font-extrabold text-white">
              Before
            </span>
            <span className="absolute right-4 top-4 rounded-full bg-sun px-3.5 py-1 text-sm font-extrabold text-deep">
              After
            </span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow-[0_0_22px_4px_rgba(25,167,181,0.8)]"
              style={{ left: `${pos}%` }}
            >
              <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-teal shadow-xl">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
                </svg>
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Drag to compare before and after"
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
        </Wash>
      </div>
    </section>
  );
}

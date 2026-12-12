"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* ---------- Scroll-linked waves ---------- */

const live = new Set<HTMLElement>();
let attached = false;
let queued = false;

const mod = (n: number, m: number) => ((n % m) + m) % m;

function paint() {
  queued = false;
  const vh = window.innerHeight;
  live.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -300 || r.top > vh + 300) return;
    const y = r.top;
    el.style.setProperty("--xa", String(mod(y * 0.35, 900)));
    el.style.setProperty("--xc", String(1100 - mod(y * 0.6, 1100)));
  });
}
function onScroll() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(paint);
}
function track(el: HTMLElement) {
  live.add(el);
  if (!attached) {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    attached = true;
  }
  paint();
  return () => {
    live.delete(el);
    if (!live.size && attached) {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      attached = false;
    }
  };
}

const TONES = {
  white: "#ffffff",
  foam: "#f3fbfb",
  aqua: "#e4f5f5",
  teal: "#0b7f8b",
  deep: "#052b31",
  ink: "#0d2b33",
} as const;

/** One wave layer: `n` copies of a 1200-unit tile, drawn side by side so it can slide forever. */
function tilePath(kind: "a" | "b" | "c", n = 4) {
  const seg = {
    a: (o: number) => `C${150 + o} 90 ${450 + o} 90 ${600 + o} 50S${1050 + o} 10 ${1200 + o} 50`,
    b: (o: number) => `C${200 + o} 10 ${400 + o} 10 ${600 + o} 60S${1000 + o} 110 ${1200 + o} 60`,
    c: (o: number) => `C${250 + o} 20 ${350 + o} 20 ${600 + o} 70S${950 + o} 120 ${1200 + o} 70`,
  }[kind];
  const y0 = { a: 50, b: 60, c: 70 }[kind];
  let d = `M0 ${y0}`;
  for (let i = 0; i < n; i++) d += seg(i * 1200);
  return `${d}V120H0Z`;
}

const LAYERS = (["a", "b", "c"] as const).map((k) => ({ k, d: tilePath(k) }));

/**
 * Diagonal wave edge. Place it as the first child of a `relative` section, with `tone`
 * matching that section's background. The three water layers slide with scroll (and one
 * drifts on its own), so the sea seems to wash past as you scroll.
 */
export function Wave({ tone, dir = "left" }: { tone: keyof typeof TONES; dir?: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return track(ref.current as HTMLElement);
  }, []);
  return (
    <div ref={ref} aria-hidden="true" data-dir={dir} className="wave" style={{ "--wave": TONES[tone], color: TONES[tone] } as CSSProperties}>
      <div className="wave-stack">
        {LAYERS.map((l) => (
          <svg key={l.k} className={`wave-layer wave-${l.k}`} viewBox="0 0 4800 120" preserveAspectRatio="none">
            <path d={l.d} />
          </svg>
        ))}
        <span className="wave-solid" />
      </div>
    </div>
  );
}

/* ---------- Wash-in reveal ---------- */

export function Wash({
  children,
  className = "",
  delay = 0,
  kind = "wash",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  kind?: "wash" | "wipe";
  as?: "div" | "li" | "article" | "figure" | "ol" | "ul";
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            // A clip-path target can report "not visible", so the wipe class lives on an inner element.
            (kind === "wipe" ? (e.target.firstElementChild ?? e.target) : e.target).classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [kind]);
  const Component = Tag as "div";
  return (
    <Component ref={ref as React.RefObject<HTMLDivElement>} className={kind === "wipe" ? className : `wash ${className}`} style={{ "--wd": `${delay}ms` } as CSSProperties}>
      {kind === "wipe" ? <div className="wipe">{children}</div> : children}
    </Component>
  );
}

/* ---------- Bubbles and sparkles ---------- */

const BUBBLES: [left: number, size: number, dur: number, delay: number, sway: number][] = [
  [6, 22, 15, 0, 18],
  [14, 10, 11, 3, -14],
  [23, 36, 19, 6, 26],
  [33, 14, 13, 1.5, -20],
  [42, 26, 17, 8, 16],
  [51, 9, 10, 4, 12],
  [60, 32, 20, 2, -24],
  [69, 16, 14, 9, 18],
  [77, 24, 16, 5, -16],
  [85, 12, 12, 7, 14],
  [92, 30, 18, 10, -22],
  [97, 14, 13, 3.5, 10],
];

export function Bubbles({ count = 12 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {BUBBLES.slice(0, count).map(([left, size, dur, delay, sway], i) => (
        <span key={i} className="bubble" style={{ left: `${left}%`, width: size, height: size, "--d": `${dur}s`, "--dl": `${delay}s`, "--sway": `${sway}px` } as CSSProperties} />
      ))}
    </div>
  );
}

export function Glints({ items }: { items: { top: string; left: string; size: number; delay: number }[] }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((g, i) => (
        <svg key={i} viewBox="0 0 24 24" className="glint absolute fill-white" style={{ top: g.top, left: g.left, width: g.size, height: g.size, "--dl": `${g.delay}s` } as CSSProperties}>
          <path d="M12 0c.7 6.4 2.6 9.3 12 12-9.4 2.7-11.3 5.6-12 12-.7-6.4-2.6-9.3-12-12C9.4 9.3 11.3 6.4 12 0z" />
        </svg>
      ))}
    </div>
  );
}

/* ---------- Count-up ---------- */

export function CountUp({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1400);
          setV(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setV(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref}>
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

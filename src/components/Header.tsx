"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { BookButton } from "./BookingModal";
import { Icon } from "./Icon";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const fill = useRef<HTMLSpanElement>(null);
  const drop = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (fill.current) fill.current.style.transform = `scaleX(${p})`;
      if (drop.current) drop.current.style.left = `${p * 100}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur transition-shadow ${scrolled ? "shadow-md" : ""}`}>
      <div className="wrap flex min-h-[72px] items-center justify-between gap-5 md:min-h-20">
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="20" fill="#0B7F8B" />
            <path d="M12 22.5l8-8 8 8v7H12z" fill="#fff" />
            <path d="M12 26.2c2.7-2 5.3 2 8 0s5.3 2 8 0v3.3H12z" fill="#19A7B5" />
            <path d="M26.5 8l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z" fill="#FFC83D" />
          </svg>
          <span className="text-[21px] font-extrabold leading-none">
            {site.shortName}
            <span className="mt-1 block text-xs font-bold uppercase tracking-[0.1em] text-muted">{site.logoSubtitle}</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} className="border-b-2 border-transparent py-3 font-bold transition-colors hover:border-teal hover:text-teal">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href={`tel:${site.phoneHref}`} className="hidden items-center gap-2 text-lg font-extrabold text-teal xl:flex">
            <Icon name="phone" className="h-5 w-5" />
            {site.phone}
          </a>
          <BookButton className="btn hidden min-h-12 bg-teal px-6 text-white hover:bg-teal-dark lg:inline-flex">
            <span title={site.cta.bookSub}>{site.cta.book}</span>
          </BookButton>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-[10px] border-[1.5px] border-[#b7d2d5] lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" strokeWidth={2.4} />
          </button>
        </div>
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-[-1px] h-[3px]">
        <span ref={fill} className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-teal via-lagoon to-sun" />
        <span ref={drop} className="absolute -top-[3px] left-0 h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-sun shadow-[0_0_10px_2px_rgba(255,200,61,0.7)]" />
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-white px-5 pb-5 pt-2 lg:hidden">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 font-bold">
              {item.label}
            </a>
          ))}
          <BookButton onClick={() => setOpen(false)} className="btn mt-4 w-full bg-teal text-white">{site.cta.book}</BookButton>
          <p className="mt-2 text-center text-sm font-semibold text-muted">{site.cta.bookSub}</p>
          <a href={`tel:${site.phoneHref}`} className="btn mt-2.5 w-full border-2 border-teal text-teal">Call {site.phone}</a>
        </nav>
      )}
    </header>
  );
}

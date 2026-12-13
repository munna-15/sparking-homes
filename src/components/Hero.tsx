import type { CSSProperties } from "react";
import { site } from "@/config/site";
import { HeroMedia } from "./HeroMedia";
import { BookButton } from "./BookingModal";
import { Icon, Stars } from "./Icon";
import { LeadForm } from "./LeadForm";
import { Bubbles, Glints } from "./Water";

export function Hero() {
  const { hero } = site;
  return (
    <section id="top" className="relative isolate overflow-hidden text-white">
      <HeroMedia mp4={hero.video.mp4} webm={hero.video.webm} poster={hero.poster} image={hero.image} />
      {/* Light black layer: the video stays visible, a little darker on the text side so copy reads */}
      <div aria-hidden="true" className="hero-overlay absolute inset-0" style={{ "--ov": hero.overlay / 100 } as CSSProperties} />
      <Bubbles count={10} />
      <Glints items={[{ top: "16%", left: "47%", size: 18, delay: 0 }, { top: "62%", left: "6%", size: 14, delay: 1.4 }, { top: "30%", left: "93%", size: 20, delay: 2.2 }]} />

      <div className="wrap relative grid items-center gap-10 pb-28 pt-14 sm:pt-20 lg:min-h-[700px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pb-36 lg:pt-24">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-black/25 px-4 py-2 text-sm font-bold backdrop-blur">
            <Stars className="h-4 w-[88px]" />
            <span>{hero.badge}</span>
          </p>
          <h1 className="mt-5 text-[2.3rem] font-extrabold leading-[1.06] tracking-tight [text-shadow:0_2px_20px_rgba(0,0,0,0.45)] sm:text-[3.4rem] lg:text-[3.6rem]">{hero.headline}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.5)] sm:text-xl">{hero.subheadline}</p>
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-start">
            <div className="flex flex-col gap-2 sm:max-w-[17rem]">
              <BookButton className="btn sheen bg-white text-deep shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)] hover:bg-aqua">{site.cta.book}<Icon name="arrow" className="h-5 w-5" /></BookButton>
              <p className="flex items-start justify-center gap-1.5 text-center text-[13px] font-bold leading-snug text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.6)] sm:justify-start sm:text-left">
                <Icon name="bolt" className="mt-px h-4 w-4 shrink-0 text-sun" strokeWidth={2.4} />
                {site.cta.bookSub}
              </p>
            </div>
            <a href={`tel:${site.phoneHref}`} className="btn border-2 border-white/80 text-white hover:bg-white/10"><Icon name="phone" className="h-5 w-5" />{site.cta.callPrefix} {site.phone}</a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] font-bold">
            {hero.points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-sun text-deep"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={3.4} /></span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:w-full lg:max-w-md lg:justify-self-end">
          <LeadForm variant="hero" />
        </div>
      </div>
    </section>
  );
}

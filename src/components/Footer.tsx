import { site } from "@/config/site";
import { Wave } from "./Water";

export function Footer() {
  return (
    <footer className="relative bg-ink pb-24 pt-16 text-base text-[#b9d3d7] lg:pb-8">
      <Wave tone="ink" />
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="max-w-xs">
            <p className="text-[24px] font-extrabold leading-tight text-white">{site.name}</p>
            <p className="mt-3">{site.footer.blurb}</p>
          </div>
          <div className="flex flex-wrap gap-16">
            <ul className="flex flex-col gap-2.5">
              <li className="text-sm font-extrabold uppercase tracking-[0.14em] text-sun">Explore</li>
              {site.nav.map((n) => (<li key={n.href}><a href={n.href} className="transition hover:text-white">{n.label}</a></li>))}
            </ul>
            <ul className="flex flex-col gap-2.5">
              <li className="text-sm font-extrabold uppercase tracking-[0.14em] text-sun">Contact</li>
              <li><a href={`tel:${site.phoneHref}`} className="text-lg font-extrabold text-white">{site.phone}</a></li>
              {site.email && <li><a href={`mailto:${site.email}`} className="transition hover:text-white">{site.email}</a></li>}
              {site.social.map((s) => (<li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">{s.label}</a></li>))}
              <li>{site.address.city}, {site.address.region} {site.address.postalCode}</li>
              <li className="max-w-[14rem]">{site.hours}</li>
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-[#254651] pt-5 text-sm text-[#8fb0b5]">&copy; {new Date().getFullYear()} {site.name}.{site.footer.credit ? ` ${site.footer.credit}` : ""}</p>
      </div>
    </footer>
  );
}

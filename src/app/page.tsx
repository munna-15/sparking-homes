import { site } from "@/config/site";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About, AddOns, Book, HowFaq, Included, Reviews, Services, Showcase, Why } from "@/components/Sections";
import { Pricing } from "@/components/Pricing";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { BookingProvider } from "@/components/BookingModal";

export default function Home() {
  const o = site.openingHours;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["LocalBusiness", "ProfessionalService"],
      name: site.name,
      url: site.url,
      telephone: site.phone,
      ...(site.email ? { email: site.email } : {}),
      description: site.seo.description,
      address: { "@type": "PostalAddress", addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postalCode, addressCountry: site.address.country },
      areaServed: site.areaServed,
      openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: o.days, opens: o.opens, closes: o.closes }],
      ...(site.social.length ? { sameAs: site.social.map((s) => s.url) } : {}),
      makesOffer: site.services.items.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
    },
    ...(site.sections.faq
      ? [{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: site.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }]
      : []),
  ];

  return (
    <BookingProvider>
      {site.announcement && (
        <div className="bg-deep text-center text-sm font-bold text-white">
          <div className="wrap py-2">{site.announcement}</div>
        </div>
      )}
      <Header />
      <main>
        <Hero />
        <Why />
        <Services />
        <About />
        <AddOns />
        {site.sections.pricing && <Pricing />}
        <Included />
        {site.sections.beforeAfter && <BeforeAfter />}
        <Showcase />
        <Reviews />
        <HowFaq />
        <Book />
      </main>
      <Footer />
      <MobileBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </BookingProvider>
  );
}

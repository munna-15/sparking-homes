/**
 * ============================================================================
 *  THE ONLY FILE YOU NEED TO EDIT TO CHANGE THE WHOLE WEBSITE.
 *  Business details, every piece of text, services, reviews, FAQs, photos and
 *  video are set here. Colours live in src/app/globals.css (the @theme block).
 *
 *  Photos and video: drop the files into /public and set their paths below.
 *  Leave a path as `undefined` and a labelled placeholder is shown instead.
 * ============================================================================
 */
import type { IconName } from "@/components/Icon";

/** Show the pricing section? Turn on only when the client gives real prices (see `pricing` below). */
const SHOW_PRICING = false;

export const site = {
  /* ------------------------------ Business ------------------------------ */
  name: "Sparkling Homes LLC",
  shortName: "Sparkling Homes",
  logoSubtitle: "Cleaning by Crystal",
  ownerName: "Crystal",
  phone: "(616) 990-6340",
  phoneHref: "+16169906340",
  email: "sparklinghomesllc28@gmail.com" as string | undefined,
  /** Social links shown in the booking section and footer. Add or remove freely. */
  social: [
    { label: "Facebook", url: "https://www.facebook.com/SparklingHomesLLC28/" },
  ] as { label: string; url: string }[],
  hours: "Monday to Sunday, 8:00 AM to 5:00 PM",
  /** Used by Google (structured data). Keep in step with `hours`. */
  openingHours: {
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "08:00",
    closes: "17:00",
  },
  address: {
    city: "Holland",
    region: "MI",
    postalCode: "49424",
    country: "US",
  },
  serviceArea:
    "Holland, MI 49424 and West Michigan: Grand Haven, Saugatuck/Douglas, Grand Rapids and Allegan County",
  areaServed: [
    "Holland",
    "Grand Haven",
    "Saugatuck",
    "Douglas",
    "Grand Rapids",
    "Allegan County",
  ],
  /** Final website address. Set NEXT_PUBLIC_SITE_URL when the site is live. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  announcement:
    "Free quotes and flexible scheduling. Open 7 days a week, 8 AM to 5 PM.",
  /** Page title and description for Google and link previews. */
  seo: {
    title: "House Cleaning in Holland, MI & West Michigan",
    description:
      "5-star rated, licensed and insured cleaning in Holland, MI and West Michigan. Residential, deep cleaning, one-time spruce-ups, commercial and vacation rental (VRBO) turnovers. Eco-friendly, pet and family-safe products. Free quotes and flexible scheduling.",
  },

  /* ----------------------- Menu (pricing link is automatic) ----------------------- */
  nav: [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Add-ons", href: "#addons" },
    ...(SHOW_PRICING ? [{ label: "Pricing", href: "#pricing" }] : []),
    { label: "Upscale Homes", href: "#showcase" },
    // { label: "Reviews", href: "#reviews" },
    // { label: "FAQ", href: "#faq" },
  ],
  /** Text on the main buttons. */
  cta: {
    /** Main booking button (hero, menu, mobile bar). Opens the online booking window. */
    book: "Book Online Now",
    /** Small line under the hero button. */
    bookSub: "Instant booking confirmation sent straight to Crystal",
    /** Short label for the sticky mobile bar. */
    bookShort: "Book Online",
    callPrefix: "Call or Text",
  },

  /* -------------------------- Turn sections on or off -------------------------- */
  sections: {
    stats: true,
    why: true,
    services: true,
    about: true,
    addons: true,
    pricing: SHOW_PRICING,
    included: true,
    beforeAfter: true,
    showcase: true,
    reviews: true,
    howItWorks: true,
    faq: true,
  },

  /* -------------------------------- Hero -------------------------------- */
  hero: {
    badge: "5.0-star rated on Google and Thumbtack",
    headline: "A spotless home in West Michigan, cleaned by Crystal.",
    subheadline:
      "Licensed and insured, 5-star rated cleaning in Holland and across West Michigan. Eco-friendly, pet and family-safe products, free quotes and flexible scheduling.",
    points: [
      "Licensed and insured",
      "Pet and family-safe products",
      "Free quotes",
    ],
    /**
     * HERO MEDIA. Choose what the top of the page shows:
     *  - video: set `mp4` (and ideally `webm`) plus a `poster` image. Plays muted and loops.
     *  - image: set `image` only.
     *  - nothing (all undefined): a labelled placeholder is shown.
     * See public/video/README.txt for encoding tips.
     */
    video: {
      mp4: "/video/hero.mp4" as string | undefined,
      webm: "/video/hero.webm" as string | undefined,
    },
    poster: "/images/hero-poster.jpg" as string | undefined,
    image: "/images/hero.jpg" as string | undefined,
    /** How dark the layer over the video is (0 to 100). Raise it if text is hard to read. */
    overlay: 40,
  },

  /* ---------------------- Numbers strip (under the hero) ---------------------- */
  /** Use `value` for a number that counts up, or `text` for words. Only put real facts here. */
  stats: [
    {
      value: 5,
      decimals: 1,
      suffix: "",
      label: "Star rated on Google and Thumbtack",
    },
    { value: 100, decimals: 0, suffix: "%", label: "Recommend on Facebook" },
    { text: "Licensed", label: "and insured" },
    { value: 7, decimals: 0, suffix: " days", label: "a week, 8 AM to 5 PM" },
  ] as {
    value?: number;
    decimals?: number;
    suffix?: string;
    text?: string;
    label: string;
  }[],

  /* ------------------------------ Why choose us ------------------------------ */
  why: {
    eyebrow: "Why Crystal",
    heading: "Why local families choose Crystal",
    items: [
      {
        icon: "user",
        title: "Owner-run",
        text: "Your home is cared for by Crystal, the owner, not a stranger.",
      },
      {
        icon: "shield",
        title: "Licensed and insured",
        text: "Professional, accountable service you can trust.",
      },
      {
        icon: "leaf",
        title: "Eco-friendly products",
        text: "Safe around pets and family, and gentle on the planet.",
      },
      {
        icon: "clock",
        title: "Free quotes, flexible hours",
        text: "Easy scheduling, 7 days a week, with no cost to get a quote.",
      },
    ] as { icon: IconName; title: string; text: string }[],
  },

  /* -------------------------------- Services -------------------------------- */
  /** `image` is the photo path inside /public (leave it out for a placeholder). `price` is optional (leave out to hide the price tag). */
  services: {
    eyebrow: "What I clean",
    heading: "Cleaning services",
    intro:
      "From weekly upkeep to a one-time refresh, tell Crystal what you need and get a free quote.",
    cardLink: "Get a quote",
    items: [
      {
        id: "residential",
        title: "Residential Cleaning",
        text: "Weekly or routine cleaning to keep your kitchen, bathrooms, floors and living areas fresh.",
        image: "/images/residential.jpg",
      },
      {
        id: "deep",
        title: "Deep Cleaning",
        text: "A thorough top-to-bottom clean that reaches the spots regular cleaning misses.",
        image: "/images/deep.jpg",
      },
      {
        id: "spruce",
        title: "One-Time Spruce-Up",
        text: "A one-time refresh before guests, a special occasion or a fresh start.",
        image: "/images/spruce.jpg",
      },
      {
        id: "commercial",
        title: "Commercial Cleaning",
        text: "Keep your office or business space tidy and welcoming for staff and customers.",
        image: "/images/commercial.jpg",
      },
      {
        id: "vrbo",
        title: "VRBO / Vacation Rental Turnover",
        text: "Spotless turnovers between guests, so every arrival is review-ready.",
        image: "/images/vrbo.jpg",
      },
    ] as {
      id: string;
      title: string;
      text: string;
      image?: string;
      price?: string;
    }[],
  },

  /* ---------------------------------- About ---------------------------------- */
  about: {
    eyebrow: "Meet your cleaner",
    heading: "Hi, I'm Crystal.",
    paragraphs: [
      "I own and run Sparkling Homes LLC in Holland, Michigan. Your home, my expertise: I clean with care for families, vacation rentals and businesses across West Michigan.",
      "I use environmentally friendly products that are safe around pets and family, and I offer free quotes and flexible scheduling.",
    ],
    points: [
      "5.0-star rated on Google and Thumbtack",
      "Licensed and insured",
      "Eco-friendly, pet and family-safe products",
      "Vacation rental (VRBO) turnover specialist",
    ],
    button: "Book with Crystal",
    ratingChip: "5.0 stars",
    badge: { title: "Licensed and insured", text: "owner-operated" },
    image: "/images/about.jpg" as string | undefined,
    photoAlt: "Crystal, owner of Sparkling Homes LLC",
    photoLabel: "Photo: portrait of Crystal",
  },

  /* ----------------------------- Add-ons (real prices) ----------------------------- */
  addons: {
    eyebrow: "Add-ons",
    heading: "Add extras to any clean",
    intro: "Add any of these to your visit.",
    footnote: "Your free quote confirms the final price for your home.",
    items: [
      { name: "Interior oven cleaning", price: "$40" },
      { name: "Interior microwave cleaning", price: "$20" },
      { name: "Interior refrigerator and freezer", price: "$50" },
      { name: "Pet hair removal", price: "$50" },
      { name: "Baseboard cleaning", price: "$100 to $200+" },
    ] as { name: string; price: string }[],
  },

  /* ----------------------- What a clean covers (checklist) ----------------------- */
  included: {
    eyebrow: "What we cover",
    heading: "What a typical clean includes",
    note: "Your free quote confirms exactly what is included for your home.",
    groups: [
      {
        title: "Kitchen",
        items: [
          "Stove & Cooktop and oven front",
          "Sink and faucet",
          "Countertops and cabinet fronts",
          "Floors vacuumed and mopped",
        ],
      },
      {
        title: "Bathrooms",
        items: [
          "Toilet, shower and tub",
          "Tiles and mirrors",
          "Sinks and faucets",
          "Floors mopped",
        ],
      },
      {
        title: "Living areas",
        items: [
          "Dusting all surfaces",
          "Baseboards and door frames",
          "Vacuuming and mopping",
          "Cushions tidied",
        ],
      },
      {
        title: "Bedrooms",
        items: [
          "Beds made",
          "Surfaces dusted",
          "Mirrors wiped",
          "Floors vacuumed",
        ],
      },
    ] as { title: string; items: string[] }[],
  },

  /* ------------------ Pricing (hidden: no prices were provided) ------------------ */
  /** To show it: set SHOW_PRICING to true at the top and replace these SAMPLE prices with real ones. */
  pricing: {
    eyebrow: "Pricing",
    heading: "Simple, fixed pricing",
    intro:
      "Pick how often you would like a clean. The more regular, the better the price.",
    footnote: "Final quote is confirmed after a free walk-through.",
    popularLabel: "Most popular",
    button: "Get this quote",
    frequencies: [
      {
        key: "oneTime",
        label: "One-time",
        mult: 1,
        note: "Single visit, no commitment",
      },
      {
        key: "fortnightly",
        label: "Every 2 weeks",
        mult: 0.9,
        note: "You save 10%",
      },
      { key: "weekly", label: "Every week", mult: 0.85, note: "You save 15%" },
    ] as { key: string; label: string; mult: number; note: string }[],
    defaultFrequency: "fortnightly",
    plans: [
      {
        name: "Apartment",
        text: "Studio to 1 bedroom",
        base: 150,
        popular: false,
        items: ["1 bathroom", "Kitchen and living area", "About 2 hours"],
      },
      {
        name: "Family home",
        text: "2 to 3 bedrooms",
        base: 210,
        popular: true,
        items: [
          "Up to 2 bathrooms",
          "Kitchen, living and bedrooms",
          "About 3 hours",
        ],
      },
      {
        name: "Large home",
        text: "4 or more bedrooms",
        base: 290,
        popular: false,
        items: [
          "3 or more bathrooms",
          "All rooms and hallways",
          "About 4 hours",
        ],
      },
    ] as {
      name: string;
      text: string;
      base: number;
      popular: boolean;
      items: string[];
    }[],
  },

  /* --------------------------------- Before/after --------------------------------- */
  beforeAfter: {
    eyebrow: "Results",
    heading: "See the difference",
    text: "Drag the handle to wipe the mess away.",
    // Same room, same angle, same light. 16:10, e.g. 1600x1000. Leave out for placeholders.
    before: "/images/before.png" as string | undefined,
    after: "/images/after.png" as string | undefined,
  },

  /* ------------------------- Upscale homes showcase ------------------------- */
  /** Photos are 4:3. Leave `image` out (or the file missing) and a labelled placeholder is shown. Add or remove cards freely (3 or 4 looks best). */
  showcase: {
    eyebrow: "Our work",
    heading: "Upscale Homes & Vacation Rentals",
    intro:
      "Showcasing spotless results in luxury residences and lakefront cottages across West Michigan.",
    sampleBadge: "Sample",
    note: "Sample showcase: ready for your real project photos.",
    items: [
      {
        title: "Lakefront Cottage Turnover",
        place: "Saugatuck, MI",
        image: "/images/showcase-lakefront.jpg",
      },
      {
        title: "Luxury Kitchen & Marble Countertops",
        place: "Holland, MI",
        image: "/images/showcase-kitchen.jpg",
      },
      {
        title: "Master Suite & Spa Bath Detail",
        place: "Grand Haven, MI",
        image: "/images/showcase-suite.jpg",
      },
    ] as { title: string; place: string; image?: string }[],
  },

  /* ---------------------------------- Reviews ---------------------------------- */
  /** `place` is optional. */
  reviews: {
    eyebrow: "Curated Client Feedback",
    heading: "Featured 5-Star Reviews",
    intro:
      "Handpicked feedback from homeowners and VRBO hosts across West Michigan.",
    items: [
      {
        text: "Crystal did an incredible job, she was punctual and thorough and our home has never been cleaner since we moved into it.",
        name: "Verified Google client",
        initial: "G",
        place: "Google review",
      },
      {
        text: "I hired Crystal to clean our VRBO rental after every renter departs. Our renters have all left reviews specifically mentioning how spotless the cottage is upon their arrival.",
        name: "Megan B.",
        place: "Vacation rental owner",
      },
      {
        text: "We have used other cleaning services in the past and I've never seen results like what we get from Crystal.",
        name: "Verified Google client",
        initial: "G",
        place: "Google review",
      },
    ] as { text: string; name: string; place?: string; initial?: string }[],
  },

  /* --------------------------- How it works + FAQ --------------------------- */
  howItWorks: {
    eyebrow: "Simple as 1, 2, 3",
    heading: "How booking works",
    steps: [
      {
        title: "Call, text or send the form",
        text: "Tell Crystal about your home and what you need.",
      },
      {
        title: "Get your free quote",
        text: "Quotes are free, with flexible scheduling to suit you.",
      },
      {
        title: "Relax while Crystal cleans",
        text: "Crystal arrives and cleans your home with care.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Common questions",
    items: [
      {
        q: "Is the quote free?",
        a: "Yes. Quotes are free and come with no obligation.",
      },
      {
        q: "Are you licensed and insured?",
        a: "Yes. Sparkling Homes LLC is licensed and insured.",
      },
      {
        q: "Are your products safe for pets and family?",
        a: "Yes. Crystal uses environmentally friendly, pet and family-safe products.",
      },
      {
        q: "Do you clean vacation rentals?",
        a: "Yes. VRBO and vacation rental turnovers are a specialty.",
      },
      {
        q: "Which areas do you serve?",
        a: "Holland, MI 49424 and West Michigan: Grand Haven, Saugatuck/Douglas, Grand Rapids and Allegan County.",
      },
      {
        q: "Can I add extras to my clean?",
        a: "Yes. Add interior oven ($40), microwave ($20), refrigerator and freezer ($50), pet hair removal ($50) or baseboards ($100 to $200+).",
      },
    ] as { q: string; a: string }[],
  },

  /* ------------------------------ Booking section + form ------------------------------ */
  book: {
    eyebrow: "Book your clean",
    heading: "Ready for a spotless home?",
    text: "Send a few details, or call or text Crystal, and get your free quote.",
  },
  form: {
    heroTitle: "Get a free quote",
    heroSub: "Free quote. Flexible scheduling.",
    serviceLabel: "Service",
    /** The dropdown lists the services above, plus anything here. */
    extraServiceOptions: ["Add-ons only"],
    propertyLabel: "Type of property",
    propertyOptions: [
      "Home",
      "Apartment",
      "Vacation rental (VRBO)",
      "Office or commercial",
    ],
    /** "Home details" fields, shown in the full quote form and in the booking window. */
    homeDetails: {
      heading: "Home details",
      choose: "Select",
      bedrooms: {
        label: "Bedrooms",
        options: ["Studio / 1 Bed", "2 Beds", "3 Beds", "4 Beds", "5+ Beds"],
      },
      bathrooms: {
        label: "Bathrooms",
        options: ["1 Bath", "2 Baths", "3 Baths", "4+ Baths"],
      },
      sqft: {
        label: "Approx. square footage",
        options: [
          "Under 1,000 sq ft",
          "1,000 – 2,000 sq ft",
          "2,000 – 3,000 sq ft",
          "3,000+ sq ft",
        ],
      },
      pets: {
        label: "Pets in home?",
        options: ["No Pets", "Dogs", "Cats", "Multiple Pets"],
      },
      condition: {
        label: "Current condition / level",
        options: ["Well-maintained", "Needs extra attention", "Heavy deep clean"],
      },
    },
    notesLabel: "Anything Crystal should know? (optional)",
    notesPlaceholder: "Pets, access, areas that matter most",
    submit: "Send my request",
    successTitle: "Thank you!",
    successText: "Crystal has your request and will be in touch soon.",
    sendAnother: "Send another request",
    networkError: "Network problem. Please try again or call Crystal.",
  },

  /* ------------------------- Online booking window ------------------------- */
  booking: {
    eyebrow: "Book online",
    title: "Book your clean",
    sub: "Choose a day and time. Crystal gets a text alert and confirms with you.",
    dateLabel: "Preferred date",
    timeLabel: "Preferred time slot",
    timeSlots: ["Morning 8 AM – 12 PM", "Afternoon 12 PM – 5 PM"],
    submit: "Send booking request",
    successTitle: "Booking request sent!",
    successText:
      "Crystal has received a text alert on (616) 990-6340 and will confirm shortly.",
    /** Shown instead when text alerts are NOT connected yet (only if demoMode is false). */
    successTextNoSms: "Crystal has your booking request and will confirm shortly.",
    /**
     * DEMO SWITCH. true: the confirmation always says Crystal received a text alert (good for showing the client).
     * false (use when live): it says so only when the text message really went out (Twilio set up in .env.local).
     */
    demoMode: true,
    /** Crystal's existing Square booking page. Remove the line to hide the link. */
    squareUrl: "https://sparkling-homes-llc.square.site" as string | undefined,
    squareLabel: "Prefer Square? Book on Crystal's Square page",
    close: "Close",
    another: "Book another time",
  },

  /* ---------------------------------- Footer ---------------------------------- */
  footer: {
    blurb:
      "Residential, commercial and vacation rental cleaning in Holland, MI and West Michigan. Licensed and insured.",
    credit: "",
  },
};

export type Site = typeof site;

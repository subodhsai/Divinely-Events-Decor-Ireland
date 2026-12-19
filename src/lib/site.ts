/**
 * Single source of truth for business facts.
 * Everything here is taken from the live site (divinelyeventsireland.com) or
 * the client brief. Nothing is invented.
 */

export const SITE = {
  name: "Divinely Events Decor Ireland",
  short: "Divinely Events",
  tagline: "Luxury Wedding Stylist & Lavish Event Decor",
  url: "https://divinelyeventsireland.com",
  phone: "+353 89 489 0072",
  phoneHref: "tel:+353894890072",
  // NOTE: the live site lists info@divinelyeventsireland.com; the Zentrox brief
  // supplies this address. Confirm with the client which one is monitored.
  email: "divinelyeventsdecor@gmail.com",
  emailHref: "mailto:divinelyeventsdecor@gmail.com",
  instagram: "https://www.instagram.com/divinely_events_decor_ireland/",
  instagramHandle: "@divinely_events_decor_ireland",
  serviceArea: "All of Ireland",
  googleReviews:
    "https://www.google.com/search?q=Divinely+Events+Decor+Ireland+Reviews&hl=en-IE#lkt=LocalPoiReviews",
  /** Netlify Forms endpoint. See README for the integration notes. */
  formEndpoint: process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? "/__forms.html",
  formName: "wedding-inquiry",
} as const;

export type Photo = {
  src: string;
  w: number;
  h: number;
  alt: string;
};

const p = (file: string, w: number, h: number, alt: string): Photo => ({
  src: `/images/${file}`,
  w,
  h,
  alt,
});

export const PHOTOS = {
  bouquet: p(
    "bouquet-red-roses.jpg",
    1320,
    1980,
    "Cascading bouquet of deep red roses held against a white gown",
  ),
  arch: p(
    "ceremony-floral-arch.jpg",
    1320,
    1713,
    "Blush and cream florals climbing a draped ceremony arch",
  ),
  tulips: p(
    "tulips-mountain-table.jpg",
    1261,
    1451,
    "White tulips and lilies with trailing green stems on a white-clothed table, mountains behind",
  ),
  install: p(
    "installation-day.jpg",
    976,
    1342,
    "A stylist in a Divinely Events jacket finishing a tall arrangement of greenery and white blooms at a grand entrance",
  ),
  centrepiece: p(
    "centrepiece-lamp-greens.jpg",
    1320,
    1646,
    "Table centrepiece of anthurium, green hydrangea and ferns beneath a warm lamp",
  ),
  cake: p(
    "cake-table-florals.jpg",
    1536,
    2048,
    "Tiered white cake beside a bold arrangement of lilac and peach roses",
  ),
  draped: p(
    "draped-arch-florals-4k.jpg",
    3840,
    4116,
    "Champagne silk canopy draped over a floral arch, blush and ivory blooms running down the columns",
  ),
  ballroom: p(
    "ballroom-reception.jpg",
    1170,
    1097,
    "Ballroom reception with a tall white floral centrepiece, crystal chandeliers and gold chairs",
  ),
  garland: p(
    "garland-long-table.jpg",
    1170,
    867,
    "Long banquet table with a lush garland of white flowers and greenery under tall floral stands",
  ),
  blackGold: p(
    "black-gold-table.jpg",
    1170,
    1392,
    "Long table in black linen with gold-rimmed plates, white florals and floating candles",
  ),
  blue: p(
    "welcome-blue-hydrangea.jpg",
    1170,
    1450,
    "Cascade of blue hydrangeas and cream roses beside an arched welcome display",
  ),
  red: p(
    "red-rose-installation.jpg",
    1170,
    1400,
    "Clusters of deep red roses with candles in glass cylinders in a light-filled hall",
  ),
  candelabra: p(
    "candelabra-top-table.jpg",
    1170,
    1412,
    "Top table with tall crystal candelabra, white florals and a neon Better Together sign against white drapes",
  ),
  chandelier: p(
    "chandelier-marquee.jpg",
    1024,
    1365,
    "Layered crystal chandelier above a round table in a draped marquee",
  ),
  whiteLong: p(
    "white-florals-long-table.jpg",
    1024,
    1152,
    "Long table beneath tall white floral centrepieces with black napkins and white chairs",
  ),
} as const;

/** The 15 portfolio images from the live site, in a curated editorial order. */
export const PORTFOLIO: Photo[] = [
  PHOTOS.draped,
  PHOTOS.red,
  PHOTOS.ballroom,
  PHOTOS.bouquet,
  PHOTOS.whiteLong,
  PHOTOS.tulips,
  PHOTOS.candelabra,
  PHOTOS.blue,
  PHOTOS.garland,
  PHOTOS.centrepiece,
  PHOTOS.chandelier,
  PHOTOS.cake,
  PHOTOS.arch,
  PHOTOS.blackGold,
  PHOTOS.install,
];

/** Sections that have their own URL (e.g. /contact). All render the same one-page site. */
export const SECTIONS = ["story", "services", "packages", "work", "reviews", "enquire", "contact"] as const;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/story" },
  { label: "Services", href: "/services" },
  { label: "Wedding Packages", href: "/packages" },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
] as const;

export type Chapter = {
  id: string;
  title: string;
  items: string[];
};

/** The 15 offerings from the brief, each placed in exactly one chapter. */
export const CHAPTERS: Record<"ceremony" | "reception" | "florals" | "production", Chapter> = {
  ceremony: {
    id: "ceremony",
    title: "The ceremony",
    items: ["Wedding styling", "Ceremony and church styling", "Mandaps"],
  },
  reception: {
    id: "reception",
    title: "The reception",
    items: [
      "Reception styling",
      "Welcome areas",
      "Centrepieces",
      "Top table styling",
      "Cake table styling",
    ],
  },
  florals: {
    id: "florals",
    title: "Flowers and finishing",
    items: ["Floral arrangements", "Personalised and cultural details", "Custom fabrication"],
  },
  production: {
    id: "production",
    title: "Full production",
    items: [
      "Stages and structures",
      "Complete event production",
      "Multi-day celebrations",
      "Professional lighting and effects",
    ],
  },
};

export type Pkg = {
  n: string;
  name: string;
  price: string;
  prefix?: string;
  badge?: string;
  image: Photo;
  features: string[];
};

export const PACKAGES: Pkg[] = [
  {
    n: "01",
    name: "The Grand Celebration",
    price: "€2,000",
    image: PHOTOS.garland,
    features: [
      "Ceremony / Church OR reception styling",
      "Minimal floral arrangements",
      "Welcome area styling",
      "Centrepieces",
      "Top table and cake table styling",
      "Up to 100 guests",
      "Setup and collection",
    ],
  },
  {
    n: "02",
    name: "The Divinely Experience",
    price: "€3,500",
    badge: "Most popular",
    image: PHOTOS.whiteLong,
    features: [
      "Ceremony / Church AND reception styling",
      "Full floral arrangements",
      "Welcome sign and seating chart area",
      "Full tablescape experience",
      "Top table and cake table styling",
      "Up to 150 guests",
      "Setup and collection",
    ],
  },
  {
    n: "03",
    name: "Bespoke Luxury Events",
    price: "€6,000",
    prefix: "From",
    image: PHOTOS.draped,
    features: [
      "Mandaps, stages and structures",
      "Complete event production",
      "Extensive floral installation",
      "Multi-day celebrations",
      "Full venue transformation",
      "Professional lighting and effects",
      "Custom fabrication",
      "Personalised and cultural details",
      "Endless possibilities",
    ],
  },
];

export const EXTRAS = [
  { name: "Bouquets packages", price: "from €260" },
  { name: "Photo booth", price: "€600" },
  { name: "Drapery", price: "from €500" },
  { name: "Personalised dance floor", price: "from €700" },
] as const;

export const DISCLOSURES = [
  "A €32 consultation fee applies to all bookings.",
  "Labour and mileage costs are not included in package prices. These additional costs are calculated according to event requirements and location.",
] as const;

/** Original wording from the live site, reproduced verbatim (spelling included). */
export const TESTIMONIALS = [
  {
    name: "Martha Polonez",
    text: "I approached Amy at divinely events decor after several consultations with different stylists, she matched my requirements immediately without a doubt I trusted her and she blew my mind with an overwhelming entry decor, the photos turned out great, the ball room was extremely vibrant",
  },
  {
    name: "Zainab",
    text: "Thanks Divinely events for the incredible super star service you provided to me and my family... The kids were extremely excited and you went all in to supercede our expectations. Thanks to the entire team that made our day a memorable one.",
  },
  {
    name: "Helen Kamira",
    text: "The whole setup was well detailed and beautiful.",
  },
  {
    name: "Phionah",
    text: "Excellent service and great work done. Very beautiful",
  },
  {
    name: "Thandeka Ndlovu",
    text: "Shes simply the best deco melted my heart incredible never been so much happy before she made my day memorable i loved everything about the decor her attitude shes an angel customer care amazing. Time keeping excellent the list is endless",
  },
  {
    name: "Christina Carr",
    text: "We found amy on this forum and we were so blessed we came across her. From the word go she was absolutely brilliant and so nice to talk to. She went above and beyond and did everything we asked for a more. The reception was incredibly beautiful as was the church. I would 1000% recommend her to anyone who asks us about her as would anyone who seen the venue.",
  },
] as const;

export const BUDGETS = ["€1,000 - €2,500", "€2,500 - €5,000", "€5,000 - €10,000", "€10,000+"] as const;

export const REFERRALS = [
  "Instagram",
  "Google Search",
  "Referral from friend",
  "Wedding fair",
  "Venue recommendation",
  "Other",
] as const;

/**
 * Central site configuration.
 * Business details that are not yet confirmed live in `config/contact.ts`
 * and are read from environment variables.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Khejri Journeys",
  shortName: "Khejri",
  tagline: "Thoughtfully Curated. Authentically Indian.",
  description:
    "Khejri Journeys is a Jaipur-based travel agency creating private, personalised journeys through Rajasthan and India for international and domestic travellers.",
  url: resolveSiteUrl(),
  locale: "en_GB",
  /** Languages the site is published in. Add codes here when translations are introduced. */
  languages: ["en"] as const,
  defaultOgImage: "/images/og/og-default.jpg",
  city: "Jaipur",
  region: "Rajasthan",
  country: "India",
  countryCode: "IN",
  keywords: [
    "Rajasthan tour packages",
    "India tours for international travellers",
    "private Rajasthan tours",
    "Golden Triangle India tours",
    "luxury Rajasthan travel",
    "Jaipur travel agency",
    "customised India tours",
    "private India travel experiences",
  ],
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export const mainNav: NavItem[] = [
  {
    label: "Journeys",
    href: "/packages",
    children: [
      { label: "All journeys", href: "/packages" },
      { label: "Rajasthan", href: "/packages?category=rajasthan-tours" },
      { label: "Golden Triangle", href: "/packages?category=golden-triangle-tours" },
      { label: "Luxury", href: "/packages?category=luxury-journeys" },
      { label: "Wildlife and nature", href: "/packages?category=wildlife-and-nature" },
      { label: "Spiritual", href: "/packages?category=spiritual-journeys" },
    ],
  },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/*
 * Destination pages (/destinations, /destinations/[slug]) still exist but are
 * intentionally NOT linked anywhere, excluded from the sitemap and set to
 * noindex. To bring them back, add them to mainNav/footerNav and sitemap.ts.
 */

export const footerNav = {
  explore: [
    { label: "All journeys", href: "/packages" },
    { label: "Plan Your Trip", href: "/plan-your-trip" },
    { label: "Our Story", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms-and-conditions" },
    { label: "Cancellations", href: "/cancellation-policy" },
    { label: "Cookies", href: "/cookie-policy" },
  ],
};

/**
 * Routes whose first section is a full-bleed photograph. The header sits
 * transparently over these until the visitor scrolls.
 */
export const overlayHeaderRoutes = [/^\/$/, /^\/packages(\/[^/]+)?$/, /^\/destinations(\/[^/]+)?$/, /^\/about$/];

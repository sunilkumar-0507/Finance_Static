/**
 * ASR Finance – business details.
 *
 * Every value marked `CONFIRM` must be checked with ASR Finance before launch.
 * Empty strings are deliberately left empty: the site hides any line whose
 * value is missing, so nothing unverified is ever published.
 *
 * Do not add interest rates, approval timelines, licence numbers or partner
 * names here unless the client has supplied them in writing.
 */

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";

export const site = {
  name: "ASR Finance",
  legalName: "ASR Finance", // CONFIRM: registered legal entity name
  url: rawUrl.replace(/\/$/, ""),
  locale: "en_IN",
  description:
    "ASR Finance offers gold finance, car finance, bike finance, personal finance and business finance. Speak to our team about your requirement.",

  contact: {
    phone: "", // CONFIRM: e.g. "+91 98765 43210"
    phoneHref: "", // CONFIRM: e.g. "+919876543210"
    whatsapp: "", // CONFIRM: digits only with country code, e.g. "919876543210"
    email: "", // CONFIRM: e.g. "enquiry@yourdomain.in"
  },

  address: {
    street: "1, N Usman Rd, Thillaiganga Nagar, T. Nagar",
    locality: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600017",
    country: "IN",
    countryName: "India",
  },

  /** Opening hours as shown to visitors. CONFIRM. */
  hours: [] as { days: string; time: string }[],

  /** Regulatory registration (e.g. RBI CoR number) if applicable. CONFIRM. */
  registration: "",

  social: [] as { label: string; href: string }[],
} as const;

export const hasContact = Boolean(site.contact.phone || site.contact.email || site.contact.whatsapp);

export function absoluteUrl(path = "/") {
  return `${site.url}${path === "/" ? "" : path}`;
}

export function formattedAddress() {
  const a = site.address;
  // e.g. "1, N Usman Rd, Thillaiganga Nagar, T. Nagar, Chennai, Tamil Nadu 600017, India"
  const regionLine = [a.region, a.postalCode].filter(Boolean).join(" ");
  return [a.street, a.locality, regionLine, a.street ? a.countryName : ""].filter(Boolean).join(", ");
}

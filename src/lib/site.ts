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
    phone: "+91 74189 65564",
    phoneHref: "+917418965564",
    whatsapp: "917418965564", // digits only, with country code
    email: "asrfinancegroups@gmail.com",
  },

  /**
   * Where the enquiry form is delivered. FormSubmit (formsubmit.co) is a free
   * service that emails each submission to the address in the URL; no server
   * or account is needed. The very first submission sends an activation email
   * to that inbox, which must be confirmed once. After activation FormSubmit
   * also offers a random alias that can replace the email in this URL.
   */
  enquiryEndpoint: "https://formsubmit.co/ajax/asrfinancegroups@gmail.com",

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

/** Google Maps link that opens turn-by-turn directions to the office. Free, no API key. */
export function directionsUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(formattedAddress())}`;
}

/** Google Maps embed for an <iframe>. Free, no API key. */
export function mapEmbedUrl() {
  return `https://maps.google.com/maps?q=${encodeURIComponent(formattedAddress())}&z=16&output=embed`;
}

/** WhatsApp chat link, optionally with a pre-filled message. */
export function whatsappUrl(text = "Hello ASR Finance, I would like to know more about your services.") {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

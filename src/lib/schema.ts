import { absoluteUrl, site } from "./site";

const orgId = `${site.url}/#organization`;

/** Organization + FinancialService. Only verified fields are emitted. */
export function organizationSchema() {
  const a = site.address;
  const hasAddress = Boolean(a.street || a.locality);
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "FinancialService"],
    "@id": orgId,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: absoluteUrl("/images/asr-finance-logo.jpg"),
    image: absoluteUrl("/images/asr-finance-logo.jpg"),
    description: site.description,
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(hasAddress && {
      address: {
        "@type": "PostalAddress",
        streetAddress: a.street || undefined,
        addressLocality: a.locality || undefined,
        addressRegion: a.region || undefined,
        postalCode: a.postalCode || undefined,
        addressCountry: a.country,
      },
    }),
    ...(site.social.length > 0 && { sameAs: site.social.map((s) => s.href) }),
    areaServed: { "@type": "Country", name: "India" },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: "en-IN",
    publisher: { "@id": orgId },
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; serviceType: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: "India" },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

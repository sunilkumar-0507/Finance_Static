export type ServiceSlug =
  | "gold-finance"
  | "car-finance"
  | "bike-finance"
  | "personal-finance"
  | "business-finance"
  | "other-finance-services";

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** Short line used in menus and lists. */
  summary: string;
  href: `/${ServiceSlug}`;
};

export const services: Service[] = [
  {
    slug: "gold-finance",
    name: "Gold Finance",
    summary: "Finance against your gold ornaments, valued in person at the branch.",
    href: "/gold-finance",
  },
  {
    slug: "car-finance",
    name: "Car Finance",
    summary: "Finance for buying a new or pre-owned car.",
    href: "/car-finance",
  },
  {
    slug: "bike-finance",
    name: "Bike Finance",
    summary: "Two-wheeler finance for motorcycles and scooters.",
    href: "/bike-finance",
  },
  {
    slug: "personal-finance",
    name: "Personal Finance",
    summary: "Finance for planned personal and family expenses.",
    href: "/personal-finance",
  },
  {
    slug: "business-finance",
    name: "Business Finance",
    summary: "Finance for working capital and business requirements.",
    href: "/business-finance",
  },
  {
    slug: "other-finance-services",
    name: "Other Finance Services",
    summary: "Requirements that do not fit the categories above.",
    href: "/other-finance-services",
  },
];

export function getService(slug: ServiceSlug) {
  return services.find((s) => s.slug === slug)!;
}

export const mainNav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services", children: services },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

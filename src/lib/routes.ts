/** Every public, indexable page. Used by sitemap.xml. */
export const routes: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "yearly" },
  { path: "/gold-finance", priority: 0.9, changeFrequency: "monthly" },
  { path: "/car-finance", priority: 0.9, changeFrequency: "monthly" },
  { path: "/bike-finance", priority: 0.9, changeFrequency: "monthly" },
  { path: "/personal-finance", priority: 0.8, changeFrequency: "monthly" },
  { path: "/business-finance", priority: 0.8, changeFrequency: "monthly" },
  { path: "/other-finance-services", priority: 0.6, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
];

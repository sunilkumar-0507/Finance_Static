import type { Metadata } from "next";
import { absoluteUrl, site } from "./site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Path to a page-specific social image in /public, e.g. "/images/gold-finance.jpg". */
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
};

export function pageMetadata({ title, description, path, image, imageAlt, noIndex }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  // Page-level openGraph replaces the inherited one, so always set an image:
  // the page's own photo, or the logo card in /public/images/og-default.jpg.
  const images = image
    ? [{ url: image, alt: imageAlt ?? title }]
    : [{ url: "/images/og-default.jpg", width: 1200, height: 630, alt: site.name }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url,
      title: `${title} | ${site.name}`,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: images.map((i) => i.url),
    },
    ...(noIndex && { robots: { index: false, follow: true } }),
  };
}

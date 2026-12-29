import { contact, materials } from "@/lib/pvr-content";

export const SITE_NAME = "PVR Traders";
export const SITE_URL = (
  import.meta.env["VITE_SITE_URL"] || "https://pvrtraders.com"
).replace(/\/+$/, "");
export const DEFAULT_OG_IMAGE = "/images/hero/hero-1.jpg";

export function getAbsoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export interface PageHeadOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: "website" | "article" | "product";
  noIndex?: boolean;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function buildPageHead({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  ogImage,
  ogType = "website",
  noIndex = false,
  structuredData,
}: PageHeadOptions) {
  const canonicalUrl = getAbsoluteUrl(path);
  const resolvedOgTitle = ogTitle || title;
  const resolvedOgDesc = ogDescription || description;
  const resolvedOgImage = getAbsoluteUrl(ogImage || DEFAULT_OG_IMAGE);

  const schemas = structuredData
    ? Array.isArray(structuredData)
      ? structuredData
      : [structuredData]
    : [];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: noIndex ? "noindex, nofollow" : "index, follow" },
      { property: "og:title", content: resolvedOgTitle },
      { property: "og:description", content: resolvedOgDesc },
      { property: "og:type", content: ogType },
      { property: "og:url", content: canonicalUrl },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:image", content: resolvedOgImage },
      { property: "og:image:alt", content: resolvedOgTitle },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: resolvedOgTitle },
      { name: "twitter:description", content: resolvedOgDesc },
      { name: "twitter:image", content: resolvedOgImage },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
    scripts: schemas.map((schema) => ({
      type: "application/ld+json",
      children: JSON.stringify(schema),
    })),
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: SITE_NAME,
    description:
      "Trusted supplier of certified cement, iron and steel, river sand, M-sand, crusher chips aggregates, and solid cement bricks for residential, commercial, and infrastructure projects.",
    url: SITE_URL,
    logo: getAbsoluteUrl("/pvr-logo.png"),
    image: getAbsoluteUrl(DEFAULT_OG_IMAGE),
    email: contact.email,
    telephone: [contact.primaryPhone, contact.secondaryPhone],
    openingHours: "Mo-Sa 08:00-20:00",
    geo: {
      "@type": "GeoCoordinates",
      latitude: 16.657833,
      longitude: 80.962222,
    },
    hasMap: contact.mapUrl,
    sameAs: [
      "https://www.facebook.com/pvrcement",
      "https://www.instagram.com/pvrcement/",
    ],
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  };
}

export function getBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: getAbsoluteUrl(item.path),
    })),
  };
}

export function getServicesItemListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Construction Materials Catalog",
    itemListElement: materials.map((mat, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: mat.title,
      url: getAbsoluteUrl(`/product-detail?product=${idx}`),
    })),
  };
}

export function getProductSchema(
  product: (typeof materials)[number],
  index: number,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: getAbsoluteUrl(product.image),
    category: product.tag,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    url: getAbsoluteUrl(`/product-detail?product=${index}`),
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "INR",
      seller: {
        "@type": "Organization",
        name: SITE_NAME,
      },
    },
  };
}

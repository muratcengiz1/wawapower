import type { Metadata } from "next";

import { siteConfig } from "@/data/site";
import type {
  BreadcrumbItem,
  LeadType,
  Product,
  TransformerProduct,
} from "@/types";

/**
 * Resolves a relative path against the production site URL.
 */
export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

/**
 * Creates page-level metadata with canonical and Open Graph defaults.
 */
export function createMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/images/og-wawa-power.svg",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}): Metadata {
  return {
    title: {
      absolute: title,
    },
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: siteConfig.name,
      locale: "tr_TR",
      type: "website",
      images: [
        {
          url: absoluteUrl(image),
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

/**
 * Returns the shared LocalBusiness schema used across the site.
 */
export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phoneRaw,
    email: siteConfig.email,
    image: absoluteUrl("/images/og-wawa-power.svg"),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Konya",
      addressCountry: "TR",
    },
    areaServed: ["Konya", "Karaman", "Aksaray", "Niğde", "Kayseri"],
  };
}

/**
 * Creates structured breadcrumb data for route-level SEO.
 */
export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href ? absoluteUrl(item.href) : undefined,
    })),
  };
}

/**
 * Creates product schema for EV charging products.
 */
export function getProductSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    image: product.images.map((image) => absoluteUrl(image)),
    offers: {
      "@type": "Offer",
      priceCurrency: "TRY",
      availability: product.in_stock
        ? "https://schema.org/InStock"
        : "https://schema.org/PreOrder",
      url: absoluteUrl(`/urunler/sarj-istasyonlari/${product.slug}`),
      price: product.price,
    },
  };
}

/**
 * Creates product schema for transformer products.
 */
export function getTransformerSchema(product: TransformerProduct) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    image: product.images.map((image) => absoluteUrl(image)),
    offers: {
      "@type": "Offer",
      priceCurrency: "TRY",
      availability: product.in_stock
        ? "https://schema.org/InStock"
        : "https://schema.org/PreOrder",
      url: absoluteUrl(`/urunler/transformatorler/${product.slug}`),
      price: product.price,
    },
  };
}

/**
 * Creates service schema for service landing pages.
 */
export function getServiceSchema({
  title,
  description,
  path,
  leadType,
}: {
  title: string;
  description: string;
  path: string;
  leadType: LeadType;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    serviceType: leadType,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      areaServed: ["Konya", "Karaman", "Aksaray", "Niğde", "Kayseri"],
    },
    areaServed: ["Konya", "Karaman", "Aksaray", "Niğde", "Kayseri"],
    description,
    url: absoluteUrl(path),
  };
}

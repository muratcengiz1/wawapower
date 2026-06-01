import type { Metadata } from "next";

import { siteConfig } from "@/data/site";
import type {
  BreadcrumbItem,
  FaqItem,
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
  const serviceAreas = siteConfig.provinces.map((province) => ({
    "@type": "AdministrativeArea",
    name: province,
  }));

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService", "Electrician"],
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phoneRaw,
    email: siteConfig.emails,
    image: absoluteUrl(siteConfig.logoPath),
    logo: absoluteUrl(siteConfig.logoPath),
    priceRange: "₺₺",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.streetAddress,
      addressLocality: siteConfig.addressLocality,
      addressRegion: siteConfig.addressRegion,
      addressCountry: siteConfig.addressCountry,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phoneRaw,
        email: siteConfig.email,
        contactType: "sales",
        areaServed: "TR",
        availableLanguage: ["tr"],
      },
    ],
    sameAs: [
      "https://www.instagram.com/wawa.power/",
      "https://tr.linkedin.com/company/wawa-power",
    ],
    areaServed: serviceAreas,
    knowsAbout: [
      "Elektrikli araç şarj istasyonu kurulumu",
      "GES danışmanlık",
      "SCADA yapım işleri",
      "OG-AG elektrik şebekesi",
      "Yeraltı elektrik tesisleri",
      "Enerji nakil hatları",
      "Transformatör projeleri",
    ],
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
 * Creates FAQPage schema for service pages with visible FAQ content.
 */
export function getFaqPageSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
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
  const serviceAreas = siteConfig.provinces.map((province) => ({
    "@type": "AdministrativeArea",
    name: province,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    serviceType: leadType,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      url: siteConfig.url,
      telephone: siteConfig.phoneRaw,
      areaServed: serviceAreas,
    },
    areaServed: serviceAreas,
    description,
    url: absoluteUrl(path),
  };
}

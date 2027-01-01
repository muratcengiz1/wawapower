import type { MetadataRoute } from "next";

import { blogPosts, getBlogPostDate } from "@/data/blog";
import { infrastructureServices } from "@/data/infrastructure-services";
import { products } from "@/data/products";
import { transformers } from "@/data/transformers";
import { absoluteUrl } from "@/lib/site";

/**
 * Generates the public sitemap for all key routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/teklif-sihirbazi",
    "/hakkimizda",
    "/iletisim",
    "/blog",
    "/gizlilik-politikasi",
    "/cerez-politikasi",
    "/urunler/sarj-istasyonlari",
    "/urunler/sarj-istasyonlari/bireysel-ac",
    "/urunler/sarj-istasyonlari/bireysel-dc",
    "/urunler/sarj-istasyonlari/ticari-ac",
    "/urunler/sarj-istasyonlari/ticari-dc",
    "/urunler/sarj-istasyonlari/mobil",
    "/urunler/transformatorler",
    "/urunler/transformatorler/dagitim",
    "/urunler/transformatorler/guc",
    "/hizmetler/sarj-istasyonu-kurulum",
    "/hizmetler/ges-danismanlik",
    "/ges-simulatoru",
    "/hizmetler/site-yoneticileri-icin",
    ...Object.values(infrastructureServices).map((service) => service.path),
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route),
      lastModified: new Date(),
    })),
    ...products.map((product) => ({
      url: absoluteUrl(`/urunler/sarj-istasyonlari/${product.slug}`),
      lastModified: new Date(),
    })),
    ...transformers.map((product) => ({
      url: absoluteUrl(`/urunler/transformatorler/${product.slug}`),
      lastModified: new Date(),
    })),
    ...blogPosts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(getBlogPostDate(post)),
    })),
  ];
}

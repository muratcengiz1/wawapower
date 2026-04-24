import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";

/**
 * Generates robots.txt rules for search engine crawlers.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}

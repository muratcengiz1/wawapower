import { ExternalLink } from "lucide-react";

import { siteConfig } from "@/data/site";

/**
 * Opens the office's Google Maps entry in a new tab.
 */
export function GoogleMapsLink() {
  return (
    <a
      href={siteConfig.googleMapsUrl}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
    >
      Google Haritalar&apos;da aç
      <ExternalLink className="size-4" />
    </a>
  );
}

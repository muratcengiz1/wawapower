"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

/**
 * Renders a Next.js link that sends a GA4 event before client-side navigation.
 */
export function TrackedLink({
  eventName,
  eventParams,
  children,
  ...props
}: ComponentProps<typeof Link> & {
  eventName: AnalyticsEventName;
  eventParams?: Record<string, string | number | boolean | undefined>;
  children: ReactNode;
}) {
  return (
    <Link
      {...props}
      onClick={(event) => {
        trackEvent(eventName, eventParams);
        props.onClick?.(event);
      }}
    >
      {children}
    </Link>
  );
}

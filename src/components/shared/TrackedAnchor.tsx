"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

/**
 * Renders an anchor tag that sends a GA4 event before navigation.
 */
export function TrackedAnchor({
  eventName,
  eventParams,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  eventName: AnalyticsEventName;
  eventParams?: Record<string, string | number | boolean | undefined>;
  children: ReactNode;
}) {
  return (
    <a
      {...props}
      onClick={(event) => {
        trackEvent(eventName, eventParams);
        props.onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}

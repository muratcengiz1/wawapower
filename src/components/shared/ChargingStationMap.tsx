"use client";

import { useEffect, useState } from "react";
import { ExternalLink, MapPinned } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { COOKIE_CONSENT_EVENT, hasAnalyticsConsent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Around Kule Site, where several stations are in view when the map opens. */
const MAP_URL =
  "https://map.openchargemap.io/?mode=embedded&languagecode=tr&latitude=37.888&longitude=32.4935";

/**
 * Embeds the open-source Open Charge Map, opened on Konya. It sets analytics cookies of its own,
 * so it loads by itself only with the visitor's consent and otherwise waits for a click.
 */
export function ChargingStationMap() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const syncConsent = () => {
      if (hasAnalyticsConsent()) {
        setOpened(true);
      }
    };

    syncConsent();
    window.addEventListener(COOKIE_CONSENT_EVENT, syncConsent);

    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, syncConsent);
  }, []);

  return (
    <div className="mt-6">
      <div className="relative h-[30rem] overflow-hidden rounded-[1.5rem] bg-[#E9F0F8] sm:h-[34rem]">
        {opened ? (
          <iframe
            src={MAP_URL}
            title="Konya'daki elektrikli araç şarj istasyonları haritası"
            loading="lazy"
            allow="geolocation"
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-5 px-6 text-center">
            <MapPinned className="size-10 text-secondary" />
            <p className="max-w-md text-sm leading-7 text-slate-600">
              Harita, Open Charge Map hizmetinden yüklenir. Bu hizmet kendi analitik
              çerezlerini kullanır.
            </p>
            <button
              type="button"
              onClick={() => setOpened(true)}
              className={cn(buttonVariants(), "h-11 rounded-full px-6")}
            >
              Haritayı aç
            </button>
          </div>
        )}
      </div>
      <a
        href="https://map.openchargemap.io/?languagecode=tr&latitude=37.888&longitude=32.4935"
        target="_blank"
        rel="noreferrer"
        className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary"
      >
        Open Charge Map&apos;te aç
        <ExternalLink className="size-4" />
      </a>
    </div>
  );
}

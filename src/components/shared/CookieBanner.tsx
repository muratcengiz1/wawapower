"use client";

import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_STORAGE_KEY,
} from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Displays KVKK-friendly cookie consent controls on first visit.
 */
export function CookieBanner() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [analytics, setAnalytics] = useState(true);

  useEffect(() => {
    const consent = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    setMounted(true);
    setVisible(!consent);
  }, []);

  if (!mounted || !visible) {
    return null;
  }

  const saveConsent = (analyticsEnabled: boolean) => {
    const consent = {
      required: true,
      analytics: analyticsEnabled,
      savedAt: new Date().toISOString(),
    };

    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(consent));
    window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: consent }));
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-4 z-[60] px-4">
      <div className="section-shell px-0">
        <div className="panel border border-slate-200 px-5 py-5 sm:px-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                KVKK ve Çerez Tercihleri
              </p>
              <p className="text-sm leading-7 text-slate-600">
                Zorunlu çerezler site güvenliği ve form işlevleri için aktif kalır.
                Analitik çerezleri isteğinize göre açıp kapatabilirsiniz.
              </p>
              <div className="flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-slate-100 px-3 py-1.5 font-medium text-slate-700">
                  Zorunlu çerezler: Aktif
                </span>
                <label className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={analytics}
                    onChange={(event) => setAnalytics(event.target.checked)}
                  />
                  Analitik çerezler
                </label>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => saveConsent(false)}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 rounded-full px-5"
                )}
              >
                Yalnızca zorunlu
              </button>
              <button
                type="button"
                onClick={() => saveConsent(analytics)}
                className={cn(
                  buttonVariants(),
                  "h-11 rounded-full bg-primary px-5 text-white hover:bg-primary-700"
                )}
              >
                Tercihleri kaydet
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

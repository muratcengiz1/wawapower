"use client";

import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";

import { trackEvent } from "@/lib/analytics";

export function ParkingRevenueCalculator() {
  return (
    <div className="panel p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Calculator className="size-6" />
        </div>
        <div className="space-y-2">
          <p className="eyebrow">Site / AVM Ön Fizibilite</p>
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Şarj geliri potansiyelinizi değerlendirin
          </h2>
          <p className="text-sm leading-7 text-slate-600">
            Otopark kapasitesi, günlük şarj adedi ve hedef tarifeye göre aylık gelir
            senaryonuzu uzmanlarımızla birlikte netleştirin.
          </p>
        </div>
      </div>

      <div className="mt-8">
        <Link
          href="/iletisim"
          onClick={() => trackEvent("parking_revenue_cta_click", {})}
          className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-700"
        >
          Ön Fizibilite Talep Et
          <ArrowRight className="ml-2 size-4" />
        </Link>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Info } from "lucide-react";

import { trackEvent } from "@/lib/analytics";
import { formatCurrency } from "@/lib/utils";

const clampValue = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

/**
 * Estimates monthly charging revenue for site and AVM parking areas.
 */
export function ParkingRevenueCalculator() {
  const [parkingCapacity, setParkingCapacity] = useState(80);
  const [dailySessions, setDailySessions] = useState(12);
  const [averageKwh, setAverageKwh] = useState(18);
  const [salesPrice, setSalesPrice] = useState(9);
  const [energyCost, setEnergyCost] = useState(4.5);
  const [activeDays, setActiveDays] = useState(30);

  const monthlySessions = dailySessions * activeDays;
  const monthlyEnergy = monthlySessions * averageKwh;
  const grossRevenue = monthlyEnergy * salesPrice;
  const monthlyEnergyCost = monthlyEnergy * energyCost;
  const netRevenue = Math.max(grossRevenue - monthlyEnergyCost, 0);
  const revenuePerParkingSpace = parkingCapacity > 0 ? netRevenue / parkingCapacity : 0;

  return (
    <div className="panel overflow-hidden p-0">
      <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Calculator className="size-6" />
            </div>
            <div className="space-y-2">
              <p className="eyebrow">Site / AVM Ön Fizibilite</p>
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Şarj geliri potansiyelinizi hesaplayın
              </h2>
              <p className="text-sm leading-7 text-slate-600">
                Otopark kapasitesi, günlük şarj adedi ve kWh değerleriyle aylık brüt
                ciro, enerji maliyeti ve net gelir senaryosunu görün.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <NumberField
              label="Otopark kapasitesi"
              suffix="araç"
              value={parkingCapacity}
              min={10}
              max={500}
              step={1}
              onChange={setParkingCapacity}
            />
            <NumberField
              label="Günlük şarj seansı"
              suffix="seans"
              value={dailySessions}
              min={1}
              max={200}
              step={1}
              onChange={setDailySessions}
            />
            <NumberField
              label="Ortalama seans tüketimi"
              suffix="kWh"
              value={averageKwh}
              min={5}
              max={80}
              step={1}
              onChange={setAverageKwh}
            />
            <NumberField
              label="Aylık aktif gün"
              suffix="gün"
              value={activeDays}
              min={10}
              max={31}
              step={1}
              onChange={setActiveDays}
            />
            <NumberField
              label="Satış / hizmet bedeli"
              prefix="₺"
              suffix="/ kWh"
              value={salesPrice}
              min={1}
              max={30}
              step={0.5}
              onChange={setSalesPrice}
            />
            <NumberField
              label="Enerji maliyeti"
              prefix="₺"
              suffix="/ kWh"
              value={energyCost}
              min={1}
              max={25}
              step={0.5}
              onChange={setEnergyCost}
            />
          </div>
        </div>

        <div className="bg-secondary p-6 text-white sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/55">
            Tahmini Aylık Senaryo
          </p>
          <div className="mt-6 grid gap-4">
            <ResultCard label="Toplam şarj seansı" value={`${monthlySessions} seans`} />
            <ResultCard
              label="Toplam enerji tüketimi"
              value={`${monthlyEnergy.toLocaleString("tr-TR")} kWh`}
            />
            <ResultCard label="Brüt ciro" value={formatCurrency(grossRevenue)} />
            <ResultCard label="Enerji maliyeti" value={formatCurrency(monthlyEnergyCost)} />
            <div className="rounded-[1.5rem] border border-white/15 bg-white p-5 text-secondary shadow-xl shadow-black/10">
              <p className="text-sm font-semibold text-secondary/60">Tahmini net gelir</p>
              <p className="mt-2 text-3xl font-bold sm:text-4xl">
                {formatCurrency(netRevenue)}
              </p>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                Park yeri başına yaklaşık {formatCurrency(revenuePerParkingSpace)} / ay.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-[1.25rem] border border-white/15 bg-white/10 p-4">
            <div className="flex gap-3">
              <Info className="mt-0.5 size-5 shrink-0 text-white/75" />
              <p className="text-xs leading-6 text-white/70">
                Bu hesap tahmini ön fizibilite içindir. Kesin gelir; saha keşfi,
                elektrik tarifesi, cihaz gücü, ödeme modeli ve işletme kurgusuna göre
                netleşir.
              </p>
            </div>
          </div>

          <Link
            href="/iletisim"
            onClick={() =>
              trackEvent("parking_revenue_cta_click", {
                parking_capacity: parkingCapacity,
                daily_sessions: dailySessions,
                monthly_sessions: monthlySessions,
                net_revenue: Math.round(netRevenue),
              })
            }
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-700"
          >
            Bu senaryo için teklif iste
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Renders a paired range and number input for calculator assumptions.
 */
function NumberField({
  label,
  value,
  min,
  max,
  step,
  onChange,
  prefix,
  suffix,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
}) {
  const handleChange = (rawValue: string) => {
    const nextValue = Number(rawValue);

    if (Number.isNaN(nextValue)) {
      return;
    }

    onChange(clampValue(nextValue, min, max));
  };

  return (
    <label className="grid gap-3 text-sm font-medium text-secondary">
      <span>{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        className="accent-primary"
      />
      <div className="flex items-center rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        {prefix ? <span className="mr-2 text-slate-500">{prefix}</span> : null}
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => handleChange(event.target.value)}
          className="w-full bg-transparent text-base font-semibold outline-none"
        />
        {suffix ? <span className="ml-2 whitespace-nowrap text-slate-500">{suffix}</span> : null}
      </div>
    </label>
  );
}

/**
 * Displays one calculated metric inside the dark result panel.
 */
function ResultCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.25rem] border border-white/15 bg-white/10 p-4">
      <p className="text-sm text-white/60">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}

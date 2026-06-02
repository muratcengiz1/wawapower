"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Info, SunMedium } from "lucide-react";

import { trackEvent } from "@/lib/analytics";
import { formatCurrency } from "@/lib/utils";

const cityYieldFactors = {
  Konya: 1550,
  Karaman: 1580,
  Aksaray: 1530,
  Niğde: 1560,
  Kayseri: 1480,
} as const;

type City = keyof typeof cityYieldFactors;

const clampValue = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

/**
 * Estimates GES capacity, savings, and payback period for early-stage prospects.
 */
export function SavingsCalculator() {
  const [monthlyBill, setMonthlyBill] = useState(85000);
  const [city, setCity] = useState<City>("Konya");
  const [roofArea, setRoofArea] = useState(650);
  const [unitPrice, setUnitPrice] = useState(4.2);
  const [selfConsumptionRate, setSelfConsumptionRate] = useState(85);
  const [installationCost, setInstallationCost] = useState(21500);

  const monthlyConsumption = monthlyBill / unitPrice;
  const yearlyConsumption = monthlyConsumption * 12;
  const maxCapacityByRoof = roofArea / 7;
  const maxCapacityByConsumption = yearlyConsumption / cityYieldFactors[city];
  const suggestedCapacity = Math.max(
    Math.min(maxCapacityByRoof, maxCapacityByConsumption),
    0
  );
  const yearlyProduction = suggestedCapacity * cityYieldFactors[city];
  const usableProduction = yearlyProduction * (selfConsumptionRate / 100);
  const yearlySaving = usableProduction * unitPrice;
  const monthlySaving = yearlySaving / 12;
  const estimatedInvestment = suggestedCapacity * installationCost;
  const paybackYears = yearlySaving > 0 ? estimatedInvestment / yearlySaving : 0;
  const requiredRoofArea = suggestedCapacity * 7;
  const roofUsageRate = roofArea > 0 ? (requiredRoofArea / roofArea) * 100 : 0;

  return (
    <div className="panel overflow-hidden p-0">
      <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <SunMedium className="size-6" />
            </div>
            <div className="space-y-2">
              <p className="eyebrow">GES Ön Fizibilite</p>
              <h2 className="text-2xl font-semibold sm:text-3xl">
                GES yatırım potansiyelinizi hesaplayın
              </h2>
              <p className="text-sm leading-7 text-slate-600">
                Aylık elektrik faturası, şehir ve kullanılabilir çatı alanına göre
                yaklaşık kapasite, üretim, tasarruf ve geri dönüş süresini görün.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <NumberField
              label="Aylık elektrik faturası"
              prefix="₺"
              value={monthlyBill}
              min={10000}
              max={1000000}
              step={5000}
              onChange={setMonthlyBill}
            />
            <label className="grid gap-3 text-sm font-medium text-secondary">
              <span>Şehir</span>
              <select
                value={city}
                onChange={(event) => setCity(event.target.value as City)}
                className="input-shell"
              >
                {Object.keys(cityYieldFactors).map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <NumberField
              label="Kullanılabilir çatı / saha alanı"
              suffix="m²"
              value={roofArea}
              min={100}
              max={20000}
              step={50}
              onChange={setRoofArea}
            />
            <NumberField
              label="Elektrik birim fiyatı"
              prefix="₺"
              suffix="/ kWh"
              value={unitPrice}
              min={1}
              max={15}
              step={0.1}
              onChange={setUnitPrice}
            />
            <NumberField
              label="Öz tüketim oranı"
              suffix="%"
              value={selfConsumptionRate}
              min={40}
              max={100}
              step={5}
              onChange={setSelfConsumptionRate}
            />
            <NumberField
              label="Kurulum maliyeti varsayımı"
              prefix="₺"
              suffix="/ kWp"
              value={installationCost}
              min={10000}
              max={50000}
              step={500}
              onChange={setInstallationCost}
            />
          </div>
        </div>

        <div className="bg-secondary p-6 text-white sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/55">
            Tahmini Fizibilite Sonucu
          </p>
          <div className="mt-6 grid gap-4">
            <ResultCard
              label="Önerilen GES kapasitesi"
              value={`${suggestedCapacity.toFixed(1)} kWp`}
            />
            <ResultCard
              label="Tahmini yıllık üretim"
              value={`${Math.round(yearlyProduction).toLocaleString("tr-TR")} kWh`}
            />
            <ResultCard label="Aylık tasarruf" value={formatCurrency(monthlySaving)} />
            <ResultCard label="Yıllık tasarruf" value={formatCurrency(yearlySaving)} />
            <div className="rounded-[1.5rem] border border-white/15 bg-white p-5 text-secondary shadow-xl shadow-black/10">
              <p className="text-sm font-semibold text-secondary/60">
                Yaklaşık geri dönüş süresi
              </p>
              <p className="mt-2 text-3xl font-bold sm:text-4xl">
                {paybackYears.toFixed(1)} yıl
              </p>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                Tahmini yatırım: {formatCurrency(estimatedInvestment)}. Çatı kullanım
                oranı yaklaşık %{Math.min(roofUsageRate, 100).toFixed(0)}.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-[1.25rem] border border-white/15 bg-white/10 p-4">
            <div className="flex gap-3">
              <Info className="mt-0.5 size-5 shrink-0 text-white/75" />
              <p className="text-xs leading-6 text-white/70">
                Bu hesap ön fizibilite amaçlıdır. Kesin sonuç; çatı yönü, eğim,
                gölgelenme, bağlantı gücü, statik durum ve güncel tarife bilgisiyle
                netleşir.
              </p>
            </div>
          </div>

          <Link
            href="/iletisim"
            onClick={() =>
              trackEvent("ges_calculator_cta_click", {
                city,
                suggested_capacity_kwp: Number(suggestedCapacity.toFixed(1)),
                payback_years: Number(paybackYears.toFixed(1)),
                yearly_saving: Math.round(yearlySaving),
              })
            }
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-700"
          >
            Ücretsiz teknik fizibilite iste
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Renders a paired range and number input for GES calculator assumptions.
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
        className="accent-accent"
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
 * Displays one calculated GES metric inside the dark result panel.
 */
function ResultCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.25rem] border border-white/15 bg-white/10 p-4">
      <p className="text-sm text-white/60">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}

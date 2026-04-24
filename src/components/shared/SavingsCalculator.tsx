"use client";

import { useState } from "react";

import { formatCurrency } from "@/lib/utils";

/**
 * Estimates monthly and yearly savings for GES prospects.
 */
export function SavingsCalculator() {
  const [monthlyBill, setMonthlyBill] = useState(25000);

  const estimatedMonthlySaving = monthlyBill * 0.62;
  const estimatedYearlySaving = estimatedMonthlySaving * 12;

  return (
    <div className="panel p-6 sm:p-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold">Basit Tasarruf Hesaplayıcı</h2>
        <p className="text-sm leading-7 text-slate-600">
          Aylık elektrik faturanız üzerinden yaklaşık GES tasarruf potansiyelini
          görün.
        </p>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
        <label className="grid gap-2 text-sm font-medium text-secondary">
          <span>Aylık elektrik faturanız kaç TL?</span>
          <input
            type="range"
            min={5000}
            max={200000}
            step={1000}
            value={monthlyBill}
            onChange={(event) => setMonthlyBill(Number(event.target.value))}
          />
          <input
            type="number"
            className="input-shell"
            value={monthlyBill}
            onChange={(event) => setMonthlyBill(Number(event.target.value))}
          />
        </label>
        <div className="grid gap-3 rounded-[1.5rem] bg-slate-50 p-5 text-sm">
          <div>
            <p className="text-slate-500">Tahmini aylık tasarruf</p>
            <p className="text-2xl font-semibold text-secondary">
              {formatCurrency(estimatedMonthlySaving)}
            </p>
          </div>
          <div>
            <p className="text-slate-500">Tahmini yıllık tasarruf</p>
            <p className="text-2xl font-semibold text-secondary">
              {formatCurrency(estimatedYearlySaving)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

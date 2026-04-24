"use client";

import { useState } from "react";

import { formatCurrency } from "@/lib/utils";

/**
 * Estimates monthly charging revenue for site and AVM parking areas.
 */
export function ParkingRevenueCalculator() {
  const [vehicleCount, setVehicleCount] = useState(18);

  const estimatedRevenue = vehicleCount * 950;
  const estimatedSessions = vehicleCount * 14;

  return (
    <div className="panel p-6 sm:p-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold">Basit Gelir Hesaplayıcı</h2>
        <p className="text-sm leading-7 text-slate-600">
          Otoparkta düzenli kullanan araç sayısına göre kabaca aylık gelir
          potansiyelini görün.
        </p>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
        <label className="grid gap-2 text-sm font-medium text-secondary">
          <span>Kaç araç park ediyor?</span>
          <input
            type="range"
            min={5}
            max={120}
            step={1}
            value={vehicleCount}
            onChange={(event) => setVehicleCount(Number(event.target.value))}
          />
          <input
            type="number"
            className="input-shell"
            value={vehicleCount}
            onChange={(event) => setVehicleCount(Number(event.target.value))}
          />
        </label>
        <div className="grid gap-3 rounded-[1.5rem] bg-slate-50 p-5 text-sm">
          <div>
            <p className="text-slate-500">Tahmini aylık seans</p>
            <p className="text-2xl font-semibold text-secondary">{estimatedSessions}</p>
          </div>
          <div>
            <p className="text-slate-500">Tahmini aylık gelir</p>
            <p className="text-2xl font-semibold text-secondary">
              {formatCurrency(estimatedRevenue)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

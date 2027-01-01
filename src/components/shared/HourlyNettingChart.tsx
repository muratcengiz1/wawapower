"use client";

import { useState } from "react";

const production = [
  0, 0, 0, 0, 0, 0, 8.8, 24, 40.5, 55.4, 66.6, 73.6, 76.2, 74.3, 69.5, 60.7, 48.3, 33.2, 17.6, 4.7,
  0, 0, 0, 0,
];

const profiles = [
  {
    name: "Gündüz çalışan atölye",
    consumption: [
      4.3, 4.3, 4.3, 4.3, 4.3, 4.3, 4.3, 4.3, 43.4, 43.4, 43.4, 43.4, 43.4, 43.4, 43.4, 43.4, 43.4,
      43.4, 4.3, 4.3, 4.3, 4.3, 4.3, 4.3,
    ],
  },
  {
    name: "Gece gündüz çalışan soğuk depo",
    consumption: [
      18.3, 18.1, 17.9, 17.7, 17.5, 17.4, 17.8, 18.5, 19.4, 20, 20.5, 20.9, 21.2, 21.4, 21.6, 21.6,
      21.5, 21.3, 20.9, 20.1, 19.3, 19, 18.8, 18.7,
    ],
  },
];

const WIDTH = 360;
const HEIGHT = 190;
const LEFT = 30;
const TOP = 10;
const BOTTOM = 166;
const MAX = 80;
const STEP = (WIDTH - LEFT) / 24;
const BAR = STEP - 3;

const y = (value: number) => BOTTOM - (value / MAX) * (BOTTOM - TOP);
const format = (value: number) =>
  value.toLocaleString("tr-TR", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
const hourLabel = (hour: number) =>
  `${String(hour).padStart(2, "0")}.00–${String((hour + 1) % 24).padStart(2, "0")}.00`;

function DayChart({ name, consumption }: (typeof profiles)[number]) {
  const [hour, setHour] = useState<number | null>(null);

  const used = production.map((value, index) => Math.min(value, consumption[index]));
  const total = production.reduce((sum, value) => sum + value, 0);
  const usedTotal = used.reduce((sum, value) => sum + value, 0);
  const demand = consumption
    .map((value, index) => `${index ? "L" : "M"}${LEFT + index * STEP} ${y(value)}h${STEP}`)
    .join("");

  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-900">{name}</h3>
      <p className="min-h-10 text-sm leading-5 text-slate-600" aria-live="polite">
        {hour === null
          ? `O gün üretilenin %${format((usedTotal / total) * 100)} kadarı aynı saatte kullanılıyor.`
          : `${hourLabel(hour)}: üretim ${format(production[hour])}, tüketim ${format(consumption[hour])}, satılan ${format(production[hour] - used[hour])} kWh`}
      </p>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`${name}: haziranda bir iş gününde saatlik güneş üretimi ve tüketim`}
        className="mt-1 w-full"
        onPointerLeave={(event) => event.pointerType === "mouse" && setHour(null)}
      >
        {[0, 20, 40, 60, 80].map((tick) => (
          <g key={tick}>
            <line x1={LEFT} x2={WIDTH} y1={y(tick)} y2={y(tick)} stroke="#e2e8f0" />
            <text x={LEFT - 6} y={y(tick) + 4} textAnchor="end" className="text-[16px] sm:text-[12.5px]" fill="#64748b">
              {tick}
            </text>
          </g>
        ))}
        {production.map((value, index) => {
          const x = LEFT + index * STEP + 1.5;
          const surplus = value - used[index];
          return (
            <g key={index} opacity={hour === null || hour === index ? 1 : 0.45}>
              {used[index] > 0 ? (
                <rect x={x} y={y(used[index])} width={BAR} height={BOTTOM - y(used[index])} fill="#2D65A9" />
              ) : null}
              {surplus > 0.5 ? (
                <rect
                  x={x}
                  y={y(value)}
                  width={BAR}
                  height={Math.max(y(used[index]) - y(value) - 1.5, 1)}
                  rx="2"
                  fill="#16A34A"
                />
              ) : null}
            </g>
          );
        })}
        <path d={demand} fill="none" stroke="#0f172a" strokeWidth="1.75" strokeLinejoin="round" />
        {[0, 6, 12, 18].map((tick) => (
          <text key={tick} x={LEFT + tick * STEP} y={HEIGHT - 8} className="text-[16px] sm:text-[12.5px]" fill="#64748b">
            {String(tick).padStart(2, "0")}.00
          </text>
        ))}
        {production.map((_, index) => (
          <rect
            key={index}
            x={LEFT + index * STEP}
            y={TOP}
            width={STEP}
            height={BOTTOM - TOP}
            fill="transparent"
            onPointerEnter={() => setHour(index)}
            onPointerDown={() => setHour(index)}
          />
        ))}
      </svg>
    </div>
  );
}

/**
 * Shows how the same roof matches two different working days hour by hour.
 */
export function HourlyNettingChart() {
  return (
    <figure className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
      <figcaption className="text-sm font-semibold text-slate-900">
        Konya’da 100 kWp çatı, haziranda ortalama bir iş günü (kWh)
      </figcaption>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
        <li className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-[#2D65A9]" />
          Aynı saatte kullanılan
        </li>
        <li className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-[#16A34A]" />
          Fazla, şebekeye verilen
        </li>
        <li className="flex items-center gap-2">
          <span className="h-0.5 w-4 bg-slate-900" />
          Tüketim
        </li>
      </ul>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {profiles.map((profile) => (
          <DayChart key={profile.name} {...profile} />
        ))}
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-500">
        Üretim 2025 Konya güneş verisiyle hesaplandı. Tüketim eğrileri örnektir; sizin iş yeriniz
        farklı olabilir.
      </p>
    </figure>
  );
}

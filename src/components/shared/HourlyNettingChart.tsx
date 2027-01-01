"use client";

import {
  EnergyBarChart,
  EnergyBarLegend,
  HOUR_TICKS,
  formatHourSpan,
} from "@/components/shared/EnergyBarChart";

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

const format = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 0 });

function DayChart({ name, consumption }: (typeof profiles)[number]) {
  const bars = production.map((value, hour) => ({
    production: value,
    used: Math.min(value, consumption[hour]),
    consumption: consumption[hour],
  }));
  const total = bars.reduce((sum, bar) => sum + bar.production, 0);
  const used = bars.reduce((sum, bar) => sum + bar.used, 0);

  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-900">{name}</h3>
      <EnergyBarChart
        bars={bars}
        label={`${name}: haziranda bir iş gününde saatlik güneş üretimi ve tüketim`}
        summary={`O gün üretilenin %${format((used / total) * 100)} kadarı aynı saatte kullanılıyor.`}
        describe={(hour) =>
          `${formatHourSpan(hour)}: üretim ${format(bars[hour].production)}, tüketim ${format(bars[hour].consumption)}, satılan ${format(bars[hour].production - bars[hour].used)} kWh`
        }
        ticks={HOUR_TICKS}
      />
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
      <EnergyBarLegend used="Aynı saatte kullanılan" surplus="Fazla, şebekeye verilen" />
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

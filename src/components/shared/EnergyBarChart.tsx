"use client";

import { useState } from "react";

export interface EnergyBar {
  production: number;
  /** Part of the production set against the consumption. */
  used: number;
  consumption: number;
}

const WIDTH = 360;
const HEIGHT = 190;
const TOP = 10;
const BOTTOM = 166;
const TEXT = "text-[16px] sm:text-[12.5px]";

/** Rounds up to a step that gives about four grid lines. */
function getTickStep(max: number) {
  const raw = max / 4 || 1;
  const magnitude = 10 ** Math.floor(Math.log10(raw));

  return (
    ([1, 2, 2.5, 5].find((step) => step * magnitude >= raw) ?? 10) * magnitude
  );
}

/** Short axis labels: 800, 12 bin, 1,5 mn. */
function formatTick(value: number) {
  const [scaled, unit] =
    value >= 1e6
      ? [value / 1e6, " mn"]
      : value >= 10_000
        ? [value / 1000, " bin"]
        : [value, ""];

  return scaled.toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + unit;
}

/**
 * Bars of solar production split into the used part and the surplus, with the consumption as a line.
 */
export function EnergyBarChart({
  bars,
  label,
  summary,
  describe,
  ticks,
}: {
  bars: EnergyBar[];
  /** Text alternative of the drawing. */
  label: string;
  /** Sentence shown while no bar is pointed at. */
  summary: string;
  /** Sentence for one bar. */
  describe: (index: number) => string;
  /** Labels under the bars, by bar index. */
  ticks: { index: number; label: string }[];
}) {
  const [active, setActive] = useState<number | null>(null);

  const highest = Math.max(
    ...bars.flatMap((bar) => [bar.production, bar.consumption]),
  );
  const tickStep = getTickStep(highest);
  const max = Math.ceil(highest / tickStep || 1) * tickStep;
  const grid = Array.from(
    { length: Math.round(max / tickStep) + 1 },
    (_, i) => i * tickStep,
  );
  const left = Math.max(
    30,
    8 + 10 * Math.max(...grid.map((tick) => formatTick(tick).length)),
  );
  const step = (WIDTH - left) / bars.length;
  const y = (value: number) => BOTTOM - (value / max) * (BOTTOM - TOP);

  return (
    <div>
      <p
        className="min-h-10 text-sm leading-5 text-slate-600"
        aria-live="polite"
      >
        {active === null ? summary : describe(active)}
      </p>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={label}
        className="mt-1 w-full max-w-[28rem] overflow-visible"
        onPointerLeave={(event) =>
          event.pointerType === "mouse" && setActive(null)
        }
      >
        {grid.map((tick) => (
          <g key={tick}>
            <line
              x1={left}
              x2={WIDTH}
              y1={y(tick)}
              y2={y(tick)}
              stroke="#e2e8f0"
            />
            <text
              x={left - 6}
              y={y(tick) + 4}
              textAnchor="end"
              className={TEXT}
              fill="#64748b"
            >
              {formatTick(tick)}
            </text>
          </g>
        ))}
        {bars.map(({ production, used }, index) => {
          const x = left + index * step + 1.5;
          const surplus = y(used) - y(production);
          return (
            <g
              key={index}
              opacity={active === null || active === index ? 1 : 0.45}
            >
              {used > 0 ? (
                <rect
                  x={x}
                  y={y(used)}
                  width={step - 3}
                  height={BOTTOM - y(used)}
                  fill="#2D65A9"
                />
              ) : null}
              {surplus > 1 ? (
                <rect
                  x={x}
                  y={y(production)}
                  width={step - 3}
                  height={Math.max(surplus - 1.5, 1)}
                  rx="2"
                  fill="#16A34A"
                />
              ) : null}
            </g>
          );
        })}
        <path
          d={bars
            .map(
              ({ consumption }, index) =>
                `${index ? "L" : "M"}${left + index * step} ${y(consumption)}h${step}`,
            )
            .join("")}
          fill="none"
          stroke="#0f172a"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        {ticks.map((tick) => (
          <text
            key={tick.index}
            x={left + tick.index * step}
            y={HEIGHT - 8}
            className={TEXT}
            fill="#64748b"
          >
            {tick.label}
          </text>
        ))}
        {bars.map((_, index) => (
          <rect
            key={index}
            x={left + index * step}
            y={TOP}
            width={step}
            height={BOTTOM - TOP}
            fill="transparent"
            onPointerEnter={() => setActive(index)}
            onPointerDown={() => setActive(index)}
          />
        ))}
      </svg>
    </div>
  );
}

/** Explains the colours of the chart above. */
export function EnergyBarLegend({
  used,
  surplus,
}: {
  used: string;
  surplus: string;
}) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
      <li className="flex items-center gap-2">
        <span className="size-3 rounded-sm bg-[#2D65A9]" />
        {used}
      </li>
      <li className="flex items-center gap-2">
        <span className="size-3 rounded-sm bg-[#16A34A]" />
        {surplus}
      </li>
      <li className="flex items-center gap-2">
        <span className="h-0.5 w-4 bg-slate-900" />
        Tüketim
      </li>
    </ul>
  );
}

/** "08.00–09.00" */
export function formatHourSpan(hour: number) {
  const pad = (value: number) => String(value % 24).padStart(2, "0");

  return `${pad(hour)}.00–${pad(hour + 1)}.00`;
}

export const HOUR_TICKS = [0, 6, 12, 18].map((index) => ({
  index,
  label: `${String(index).padStart(2, "0")}.00`,
}));

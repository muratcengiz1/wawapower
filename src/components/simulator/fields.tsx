"use client";

import { useId, useState, type ReactNode } from "react";

import { formatNumber, parseNumber } from "@/lib/solar-format";
import { cn } from "@/lib/utils";

export const buttonClass =
  "inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-700";

const inputClass = "input-shell text-base sm:text-sm";

function Hint({
  id,
  error,
  children,
}: {
  id: string;
  error?: string;
  children?: ReactNode;
}) {
  if (!error && !children) return null;

  return (
    <p
      id={id}
      className={cn(
        "text-sm leading-6",
        error ? "font-medium text-primary" : "text-slate-500",
      )}
    >
      {error ?? children}
    </p>
  );
}

/** Text field that accepts numbers written the Turkish way. */
export function NumberField({
  label,
  unit,
  hint,
  error,
  value,
  optional = false,
  decimal = false,
  onChange,
}: {
  label: string;
  unit: string;
  hint?: string;
  error?: string;
  value: number | null;
  optional?: boolean;
  /** For unit prices: a dot is a decimal point, never a thousands separator. */
  decimal?: boolean;
  onChange: (value: number | null) => void;
}) {
  const id = useId();
  const [text, setText] = useState(
    value === null ? "" : formatNumber(value, 4),
  );
  const isUnreadable =
    text.trim() !== "" && parseNumber(text, !decimal) === null;
  const message = isUnreadable ? "Yalnızca sayı yazın." : error;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-slate-900">
        {label}
        {optional ? (
          <span className="font-normal text-slate-500"> (isteğe bağlı)</span>
        ) : null}
      </label>
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={text}
          aria-invalid={Boolean(message)}
          aria-describedby={`${id}-hint`}
          className={cn(inputClass, "pr-20", message && "border-primary")}
          onChange={(event) => {
            setText(event.target.value);
            onChange(parseNumber(event.target.value, !decimal));
          }}
          onBlur={() => {
            // Shows how the number was understood, for example 1500 as 1.500.
            if (value !== null) setText(formatNumber(value, 4));
          }}
        />
        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-slate-500">
          {unit}
        </span>
      </div>
      <Hint id={`${id}-hint`} error={message}>
        {hint}
      </Hint>
    </div>
  );
}

export interface Option<T> {
  value: T;
  label: string;
}

/** Drop-down list. */
export function SelectField<T extends string | number>({
  label,
  hint,
  value,
  options,
  onChange,
}: {
  label: string;
  hint?: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
}) {
  const id = useId();

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-slate-900">
        {label}
      </label>
      <select
        id={id}
        value={value}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className={inputClass}
        onChange={(event) => {
          const picked = options.find(
            (option) => String(option.value) === event.target.value,
          );
          if (picked) onChange(picked.value);
        }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <Hint id={`${id}-hint`}>{hint}</Hint>
    </div>
  );
}

/** Small set of answers shown side by side. */
export function ChoiceField<T extends string | boolean>({
  label,
  hint,
  value,
  options,
  onChange,
}: {
  label: string;
  hint?: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
}) {
  const id = useId();

  return (
    <fieldset
      className="min-w-0 space-y-2"
      aria-describedby={hint ? `${id}-hint` : undefined}
    >
      <legend className="text-sm font-medium text-slate-900">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={String(option.value)} className="cursor-pointer">
            <input
              type="radio"
              name={id}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span className="flex min-h-12 items-center rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:border-secondary/50 peer-checked:border-secondary peer-checked:bg-secondary/10 peer-checked:font-semibold peer-checked:text-secondary peer-focus-visible:ring-4 peer-focus-visible:ring-secondary/20">
              {option.label}
            </span>
          </label>
        ))}
      </div>
      <Hint id={`${id}-hint`}>{hint}</Hint>
    </fieldset>
  );
}

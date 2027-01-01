import Image from "next/image";

import { cn } from "@/lib/utils";
import type { ProcessStep } from "@/types";

/**
 * Process steps as cards, each with a drawing of what happens in that step.
 */
export function IllustratedSteps({
  steps,
  label,
  accent = "primary",
}: {
  steps: ProcessStep[];
  label: string;
  accent?: "primary" | "accent";
}) {
  return (
    <ol className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step.title} className="panel overflow-hidden">
          {step.image ? (
            <div className="bg-gradient-to-b from-[#EEF4FB] to-transparent px-3 pt-3">
              <Image
                src={step.image.src}
                alt={step.image.alt}
                width={720}
                height={630}
                className="h-auto w-full"
              />
            </div>
          ) : null}
          <div className="p-6 pt-4">
            <p
              className={cn(
                "text-sm font-semibold uppercase tracking-[0.24em]",
                accent === "primary" ? "text-primary" : "text-green-700"
              )}
            >
              {label} {index + 1}
            </p>
            <h3 className="mt-3 text-2xl font-semibold">{step.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

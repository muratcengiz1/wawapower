import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Reusable page hero block for inner landing pages.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  accent = "primary",
}: {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  accent?: "primary" | "accent";
}) {
  return (
    <section className="relative overflow-hidden pb-14 pt-12 sm:pb-20 sm:pt-16">
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-full",
          accent === "primary"
            ? "bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.12),transparent_32%)]"
            : "bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.16),transparent_32%)]"
        )}
      />
      <div className="section-shell relative">
        <div className="panel overflow-hidden px-6 py-10 sm:px-10 lg:px-12">
          <div className="max-w-3xl space-y-6">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="text-balance text-base leading-8 text-slate-600 sm:text-lg">
              {description}
            </p>
            {(primaryCta || secondaryCta) && (
              <div className="flex flex-col gap-3 sm:flex-row">
                {primaryCta ? (
                  <Link
                    href={primaryCta.href}
                    className={buttonVariants({
                      className:
                        "h-12 rounded-full bg-primary px-6 text-white shadow-lg shadow-primary/20 hover:bg-primary-700",
                    })}
                  >
                    {primaryCta.label}
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                ) : null}
                {secondaryCta ? (
                  <Link
                    href={secondaryCta.href}
                    className={buttonVariants({
                      variant: "outline",
                      className: "h-12 rounded-full px-6",
                    })}
                  >
                    {secondaryCta.label}
                  </Link>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

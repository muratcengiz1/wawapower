import Link from "next/link";
import { ArrowRight, Building2, Plug, Sun } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { serviceSummaries } from "@/data/services";

/**
 * Summarizes the three core service lines on the home page.
 */
export function ServicesOverview() {
  const icons = [Plug, Sun, Building2];
  const accents = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    secondary: "bg-secondary/10 text-secondary",
  } as const;

  return (
    <section className="py-16 sm:py-20">
      <div className="section-shell space-y-10">
        <SectionHeading
          eyebrow="Hizmetler"
          title="Enerji altyapınız için tek ekip, çok disiplinli çözüm"
          description="Kurulum, mühendislik, ürün tedariği ve işletme desteğini tek akışta birleştiriyoruz."
          align="center"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {serviceSummaries.map((service, index) => {
            const Icon = icons[index];

            return (
              <article key={service.href} className="panel p-6 sm:p-8">
                <div
                  className={`flex size-14 items-center justify-center rounded-[1.25rem] ${accents[service.accent as keyof typeof accents]}`}
                >
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {service.description}
                </p>
                <Link
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
                >
                  Detaylar
                  <ArrowRight className="size-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

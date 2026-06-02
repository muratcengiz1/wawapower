import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

import { TrackedLink } from "@/components/shared/TrackedLink";

/**
 * Promotes the smart quote wizard on the homepage.
 */
export function QuoteWizardSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-[2rem] bg-secondary p-6 text-white shadow-[0_32px_80px_-50px_rgba(45,101,169,0.6)] sm:p-10 lg:p-12">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute bottom-0 left-12 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/75">
                <Sparkles className="size-4 text-primary" />
                60 saniyelik yönlendirme
              </span>
              <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                Hangi enerji çözümüne ihtiyacınız olduğunu birlikte bulalım
              </h2>
              <p className="mt-4 text-base leading-8 text-white/72">
                Ev tipi şarjdan GES fizibiliteye, SCADA/OG-AG’dan saha projelerine
                kadar birkaç soruyla size uygun ön paketi, keşif ihtiyacını ve sonraki
                adımı gösteriyoruz.
              </p>
              <TrackedLink
                href="/teklif-sihirbazi"
                eventName="cta_click"
                eventParams={{ location: "home_quote_wizard", cta: "Teklif sihirbazını başlat" }}
                className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-700"
              >
                Teklif sihirbazını başlat
                <ArrowRight className="ml-2 size-4" />
              </TrackedLink>
            </div>

            <div className="grid gap-3">
              {[
                "Doğru hizmet sayfasına yönlendirme",
                "Hazır WhatsApp teklif mesajı",
                "Yaklaşık süreç ve keşif ihtiyacı",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-[1.25rem] border border-white/12 bg-white/10 px-4 py-4 text-sm font-medium text-white/82"
                >
                  <CheckCircle2 className="size-5 shrink-0 text-accent" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { CheckCircle2 } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";

const reasons = [
  "Konya merkezli, 24 saat teknik destek",
  "EPDK lisanslı mühendis kadrosu",
  "Satış + kurulum + bakım tek elden",
  "Konya, Karaman, Aksaray, Niğde, Kayseri hizmet ağı",
  "Ücretsiz keşif ve fizibilite",
];

/**
 * Highlights the main trust signals for Wawa Power.
 */
export function WhyWawa() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <SectionHeading
          eyebrow="Neden Wawa Power?"
          title="Yerel saha gücü ile mühendislik disiplinini aynı projede buluşturuyoruz"
          description="Sadece ürün satmıyor, doğru kapasite, doğru saha kurgusu ve sürdürülebilir işletme modeliyle sonuç üretiyoruz."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason) => (
            <div key={reason} className="panel flex items-start gap-4 p-5">
              <CheckCircle2 className="mt-1 size-5 shrink-0 text-primary" />
              <p className="text-sm font-medium leading-7 text-slate-700">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

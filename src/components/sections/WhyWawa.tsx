import { CheckCircle2 } from "lucide-react";

import { DotScene } from "@/components/shared/DotScene";
import { SectionHeading } from "@/components/shared/SectionHeading";

const reasons = [
  "Türkiye geneli saha koordinasyonu ve hızlı keşif planlaması",
  "SCADA, OG-AG elektrik şebekesi ve enerji nakil hatlarında çok disiplinli yaklaşım",
  "Projelendirme, tesis ve danışmanlık süreçlerini tek elde yönetme",
  "Türkiye geneli kapsamlı hizmet ağı",
  "Yatırım kararlarını ürün, altyapı ve işletme bütünlüğüyle ele alma",
];

/**
 * Highlights the main trust signals for Wawa Power.
 */
export function WhyWawa() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="min-w-0 space-y-8 pb-11">
          <SectionHeading
            eyebrow="Neden Wawa Power?"
            title="Enerji altyapısı projelerinde sahaya yakın, uygulamaya dönük yaklaşım"
            description="Sadece ürün sunmuyor; mühendislik kurgusu, saha gerçekleri ve işletme hedefleriyle uyumlu çözümler geliştiriyoruz."
          />
          <DotScene
            shapes={["bolt", "turkey"]}
            surface="light"
            advance="scroll"
            label="Konya'dan Türkiye geneline uzanan enerji hatları görseli"
            className="h-44 sm:h-64"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:self-center">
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

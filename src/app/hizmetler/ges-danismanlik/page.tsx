import Image from "next/image";

import { FaqList } from "@/components/shared/FaqList";
import { InquiryForm } from "@/components/shared/InquiryForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { SavingsCalculator } from "@/components/shared/SavingsCalculator";
import { gesFaqs, gesProcess } from "@/data/services";
import { createMetadata, getFaqPageSchema, getServiceSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "GES Danışmanlık | Wawa Power — Konya",
  description:
    "Konya ve çevre illerde GES fizibilite, mühendislik, lisans ve EPC süreçlerinde uçtan uca danışmanlık alın.",
  path: "/hizmetler/ges-danismanlik",
});

/**
 * Renders the GES consulting service page.
 */
export default function GesConsultingPage() {
  return (
    <>
      <JsonLd
        data={getServiceSchema({
          title: "GES Projenizde Başından Sonuna Yanınızdayız",
          description:
            "Fizibilite, lisans, mühendislik, EPC ve işletme süreçlerini kapsayan GES danışmanlık hizmeti.",
          path: "/hizmetler/ges-danismanlik",
          leadType: "ges-danismanlik",
        })}
      />
      <JsonLd data={getFaqPageSchema(gesFaqs)} />
      <PageHero
        eyebrow="GES Danışmanlık"
        title="GES Projenizde Başından Sonuna Yanınızdayız"
        description="Enerji tüketiminizi, yatırım hedefinizi ve saha koşullarınızı birlikte değerlendirerek fizibiliteden işletmeye kadar tüm süreci yönetiyoruz."
        primaryCta={{ href: "/iletisim", label: "GES Fizibilite Al" }}
        secondaryCta={{ href: "/blog", label: "Rehber Yazıları" }}
        accent="accent"
      />
      <section className="pb-16">
        <div className="section-shell space-y-12">
          <div className="panel overflow-hidden p-5 sm:p-6">
            <Image
              src="/images/ges-danismanlik.svg"
              alt="GES danışmanlık ve mühendislik süreci görseli"
              width={1200}
              height={720}
              className="h-auto w-full rounded-[1.5rem]"
            />
          </div>

          <section className="space-y-6">
            <h2 className="text-3xl font-semibold">6 aşamalı süreç</h2>
            <div className="grid gap-4 lg:grid-cols-6">
              {gesProcess.map((step, index) => (
                <div key={step.title} className="panel p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                    Aşama {index + 1}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Çatı GES",
                description:
                  "Sanayi, depo, fabrika ve ticari çatı projelerinde öz tüketim odaklı sistemler.",
              },
              {
                title: "Arazi GES",
                description:
                  "Saha seçimi, üretim analizi ve yatırım ölçeğine göre planlanan geniş kapasiteli çözümler.",
              },
              {
                title: "Tarım GES (Agrivoltaik)",
                description:
                  "Tarımsal üretimle enerji verimini birlikte düşünen modern hibrit proje kurguları.",
              },
            ].map((item) => (
              <article key={item.title} className="panel p-6">
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </article>
            ))}
          </section>

          <SavingsCalculator />

          <section className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold">Sık sorulan sorular</h2>
              <FaqList items={gesFaqs} />
            </div>
            <InquiryForm
              title="Ücretsiz fizibilite formu"
              description="Aylık tüketim, saha tipi ve hedef kapasite bilgilerinizi paylaşın; fizibilite ekibimiz sizi arasın."
              submitLabel="Fizibilite Talebi Gönder"
              defaultServiceType="ges-danismanlik"
              defaultMessage="GES fizibilite ve danışmanlık hizmeti almak istiyorum."
            />
          </section>
        </div>
      </section>
    </>
  );
}

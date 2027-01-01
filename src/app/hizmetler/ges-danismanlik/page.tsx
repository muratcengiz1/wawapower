import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FaqList } from "@/components/shared/FaqList";
import { IllustratedSteps } from "@/components/shared/IllustratedSteps";
import { InquiryForm } from "@/components/shared/InquiryForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { gesFaqs, gesProcess } from "@/data/services";
import { createMetadata, getFaqPageSchema, getServiceSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "GES Danışmanlık | Wawa Power",
  description:
    "Türkiye genelinde GES fizibilite, mühendislik, başvuru ve EPC süreçlerinde uçtan uca danışmanlık alın.",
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
            "Fizibilite, başvuru, mühendislik, EPC ve işletme süreçlerini kapsayan GES danışmanlık hizmeti.",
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
        scene={{ shape: "panel", label: "Güneş paneli görseli" }}
      />
      <section className="pb-16">
        <div className="section-shell space-y-12">
          <section className="panel flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Yerinize güneş santrali kurulur mu?
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Çatınızı ya da arazinizi anlatın. Simülatör uygun gücü, yıllık kazancı ve yasal
                şartları göstersin.
              </p>
            </div>
            <Link
              href="/ges-simulatoru"
              className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-700"
            >
              GES simülatörünü aç
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Link>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-semibold">6 aşamalı süreç</h2>
            <IllustratedSteps steps={gesProcess} label="Aşama" accent="accent" />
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

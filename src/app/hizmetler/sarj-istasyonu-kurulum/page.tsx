import Image from "next/image";

import { FaqList } from "@/components/shared/FaqList";
import { InquiryForm } from "@/components/shared/InquiryForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import {
  installationFaqs,
  installationPackages,
  installationTimeline,
} from "@/data/services";
import { serviceAreas } from "@/data/site";
import { createMetadata, getFaqPageSchema, getServiceSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "Şarj İstasyonu Kurulumu | Wawa Power — Konya",
  description:
    "Konya ve çevre illerde profesyonel EV şarj istasyonu kurulumu için keşif, altyapı ve devreye alma hizmeti alın.",
  path: "/hizmetler/sarj-istasyonu-kurulum",
});

/**
 * Renders the EV installation service landing page.
 */
export default function InstallationServicePage() {
  return (
    <>
      <JsonLd
        data={getServiceSchema({
          title: "Konya ve Çevre İllerde Profesyonel EV Şarj Kurulumu",
          description:
            "Keşiften devreye almaya kadar profesyonel EV şarj istasyonu kurulum hizmeti.",
          path: "/hizmetler/sarj-istasyonu-kurulum",
          leadType: "sarj-kurulum",
        })}
      />
      <JsonLd data={getFaqPageSchema(installationFaqs)} />
      <PageHero
        eyebrow="Hizmetler"
        title="Konya ve Çevre İllerde Profesyonel EV Şarj Kurulumu"
        description="Konut, işyeri ve çok kullanıcılı otopark alanlarında doğru cihaz seçimi, doğru altyapı ve güvenli devreye alma ile anahtar teslim kurulum yapıyoruz."
        primaryCta={{ href: "/iletisim", label: "Ücretsiz Keşif İste" }}
        secondaryCta={{ href: "/urunler/sarj-istasyonlari", label: "Ürünleri İncele" }}
      />
      <section className="pb-16">
        <div className="section-shell space-y-12">
          <div className="panel overflow-hidden p-5 sm:p-6">
            <Image
              src="/images/kurulum-konya.svg"
              alt="Konya&apos;da şarj istasyonu kurulum süreci görseli"
              width={1200}
              height={720}
              className="h-auto w-full rounded-[1.5rem]"
            />
          </div>

          <section className="space-y-6">
            <h2 className="text-3xl font-semibold">Kurulum süreci</h2>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {installationTimeline.map((step, index) => (
                <div key={step.title} className="panel p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
                    Adım {index + 1}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-semibold">Kurulum paketleri</h2>
            <div className="grid gap-6 lg:grid-cols-3">
              {installationPackages.map((item) => (
                <article key={item.title} className="panel p-6">
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-semibold">Hizmet verdiğimiz iller</h2>
            <div className="grid gap-4">
              {serviceAreas.map((area) => (
                <div key={area.il} className="panel p-5">
                  <p className="font-semibold text-secondary">{area.il}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{area.aciklama}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold">Sık sorulan sorular</h2>
              <FaqList items={installationFaqs} />
            </div>
            <InquiryForm
              title="Kurulum keşfi talep edin"
              description="Lokasyon, araç yoğunluğu ve mevcut elektrik altyapısı bilgilerini paylaşın; ekibimiz sizi arayıp keşif planlasın."
              submitLabel="Keşif Talebi Gönder"
              defaultServiceType="sarj-kurulum"
              defaultMessage="Şarj istasyonu kurulumu için ücretsiz keşif talep ediyorum."
            />
          </section>
        </div>
      </section>
    </>
  );
}

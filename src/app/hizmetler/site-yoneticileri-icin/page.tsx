import Image from "next/image";

import { FaqList } from "@/components/shared/FaqList";
import { InquiryForm } from "@/components/shared/InquiryForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { ParkingRevenueCalculator } from "@/components/shared/ParkingRevenueCalculator";
import {
  siteManagerFaqs,
  siteManagerReasons,
  siteManagerSteps,
} from "@/data/services";
import { createMetadata, getFaqPageSchema, getServiceSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "Site Yöneticileri İçin Şarj Çözümleri | Wawa Power — Konya",
  description:
    "Apartman, site ve AVM yönetimleri için gelir odaklı, raporlanabilir EV şarj altyapısı çözümleri alın.",
  path: "/hizmetler/site-yoneticileri-icin",
});

/**
 * Renders the flagship B2B page for site and facility managers.
 */
export default function SiteManagersPage() {
  return (
    <>
      <JsonLd
        data={getServiceSchema({
          title: "Sitenize Değer Katın, Sakinlerinize Hizmet Sunun",
          description:
            "Site yönetimleri ve AVM’ler için gelir odaklı EV şarj altyapısı hizmeti.",
          path: "/hizmetler/site-yoneticileri-icin",
          leadType: "site-yoneticileri",
        })}
      />
      <JsonLd data={getFaqPageSchema(siteManagerFaqs)} />
      <PageHero
        eyebrow="B2B Çözümler"
        title="Sitenize Değer Katın, Sakinlerinize Hizmet Sunun"
        description="EV sahibi sakinleriniz nerede şarj ediyor? Yönetim paneli, ücretlendirme ve bakım desteğiyle çok kullanıcılı otoparklara uygun sürdürülebilir şarj altyapısı kuruyoruz."
        primaryCta={{ href: "/iletisim", label: "Teklif Talep Et" }}
        secondaryCta={{ href: "/urunler/sarj-istasyonlari/ticari-ac", label: "Ticari Ürünler" }}
      />
      <section className="pb-16">
        <div className="section-shell space-y-12">
          <div className="panel overflow-hidden p-5 sm:p-6">
            <Image
              src="/images/site-yoneticileri.svg"
              alt="Site yönetimleri için EV şarj altyapısı görseli"
              width={1200}
              height={720}
              className="h-auto w-full rounded-[1.5rem]"
            />
          </div>

          <section className="grid gap-6 lg:grid-cols-3">
            {siteManagerReasons.map((item) => (
              <article key={item.title} className="panel p-6">
                <h2 className="text-2xl font-semibold">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </article>
            ))}
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-semibold">Nasıl çalışır?</h2>
            <div className="grid gap-5 lg:grid-cols-4">
              {siteManagerSteps.map((step, index) => (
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

          <ParkingRevenueCalculator />

          <section className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold">Sık sorulan sorular</h2>
              <FaqList items={siteManagerFaqs} />
            </div>
            <InquiryForm
              title="Özel teklif talep formu"
              description="Bina tipi, daire sayısı ve otopark kapasitesi bilgilerini paylaşın; size özel proje kurgusunu hazırlayalım."
              submitLabel="Teklif Talebi Gönder"
              defaultServiceType="site-yoneticileri"
              defaultMessage="Site / AVM şarj altyapısı için özel teklif almak istiyorum."
              showSiteManagerFields
            />
          </section>
        </div>
      </section>
    </>
  );
}

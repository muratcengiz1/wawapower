import { CheckCircle2 } from "lucide-react";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { FaqList } from "@/components/shared/FaqList";
import { InquiryForm } from "@/components/shared/InquiryForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import type { InfrastructureServiceContent } from "@/data/infrastructure-services";
import { serviceAreas } from "@/data/site";
import {
  getBreadcrumbSchema,
  getFaqPageSchema,
  getServiceSchema,
} from "@/lib/site";
import type { BreadcrumbItem } from "@/types";

/**
 * Renders SEO-focused industrial infrastructure service landing pages.
 */
export function InfrastructureServicePage({
  service,
}: {
  service: InfrastructureServiceContent;
}) {
  const breadcrumbs: BreadcrumbItem[] = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/hizmetler/sarj-istasyonu-kurulum", label: "Hizmetler" },
    { label: service.eyebrow },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={getServiceSchema({
          title: service.title,
          description: service.metaDescription,
          path: service.path,
          leadType: service.leadType,
        })}
      />
      <JsonLd data={getFaqPageSchema(service.faqs)} />

      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.description}
        primaryCta={{ href: "/iletisim", label: "Teklif İste" }}
        secondaryCta={{ href: "tel:+905334998150", label: "Hemen Ara" }}
      />

      <section className="pb-16">
        <div className="section-shell space-y-12">
          <Breadcrumbs items={breadcrumbs} />

          <section className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
            <article className="panel p-6 sm:p-8">
              <span className="eyebrow">Hizmet Kapsamı</span>
              <h2 className="mt-3 text-3xl font-semibold text-secondary">
                Yerel saha bilgisiyle mühendislik odaklı uygulama
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{service.summary}</p>
            </article>

            <aside className="panel p-6 sm:p-8">
              <span className="eyebrow">Hizmet Alanı</span>
              <div className="mt-4 flex flex-wrap gap-2">
                {serviceAreas.map((area) => (
                  <span
                    key={area.il}
                    className="rounded-full bg-secondary/10 px-3 py-1 text-sm font-semibold text-secondary"
                  >
                    {area.il}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-600">
                Konya merkezli ekip yapısıyla çevre illerde keşif, projelendirme,
                kurulum ve devreye alma süreçleri proje bazlı planlanır.
              </p>
            </aside>
          </section>

          <section className="space-y-6">
            <div className="max-w-3xl">
              <span className="eyebrow">Teknik Yetkinlikler</span>
              <h2 className="mt-3 text-3xl font-semibold">Neleri kapsıyoruz?</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {service.capabilities.map((capability) => (
                <div key={capability} className="panel flex gap-4 p-5">
                  <CheckCircle2 className="mt-1 size-5 shrink-0 text-primary" />
                  <p className="text-sm leading-7 text-slate-600">{capability}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[0.85fr_1fr]">
            <div className="panel p-6 sm:p-8">
              <span className="eyebrow">Uygulama Alanları</span>
              <h2 className="mt-3 text-3xl font-semibold">Hangi tesisler için?</h2>
              <div className="mt-5 grid gap-3">
                {service.sectors.map((sector) => (
                  <div
                    key={sector}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-secondary"
                  >
                    {sector}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {service.process.map((step, index) => (
                <article key={step.title} className="panel p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
                    Adım {index + 1}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
            <div className="space-y-6">
              <div>
                <span className="eyebrow">SSS</span>
                <h2 className="mt-3 text-3xl font-semibold">Sık sorulan sorular</h2>
              </div>
              <FaqList items={service.faqs} />
            </div>
            <InquiryForm
              title={`${service.eyebrow} için teklif alın`}
              description="Proje konumunu, mevcut altyapıyı ve hedefinizi paylaşın; teknik ekibimiz keşif ve teklif süreci için sizinle iletişime geçsin."
              submitLabel="Teklif Talebi Gönder"
              defaultServiceType={service.leadType}
              defaultMessage={service.defaultMessage}
            />
          </section>
        </div>
      </section>
    </>
  );
}

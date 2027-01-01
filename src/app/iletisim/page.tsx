import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { ContactLocationSection } from "@/components/sections/ContactLocationSection";
import { DotScene } from "@/components/shared/DotScene";
import { InquiryForm } from "@/components/shared/InquiryForm";
import { TrackedAnchor } from "@/components/shared/TrackedAnchor";
import { siteConfig, socialLinks } from "@/data/site";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "İletişim | Wawa Power",
  description:
    "Wawa Power ile iletişime geçin. Şarj istasyonu kurulumu, enerji altyapısı, SCADA ve mühendislik talepleriniz için form doldurun.",
  path: "/iletisim",
});

/**
 * Renders the contact page with validated inquiry form and contact details.
 */
export default function ContactPage() {
  return (
    <section className="pb-16 pt-12">
      <div className="section-shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <InquiryForm
          title="Projeniz için bize yazın"
          description="Ad soyad, iletişim bilgileriniz ve ihtiyacınızı paylaşın; uygun ekip en kısa sürede sizinle iletişime geçsin."
          submitLabel="Mesaj Gönder"
          defaultServiceType="genel"
        />

        <div className="space-y-6">
          <div className="panel p-6 sm:p-8">
            <h1 className="text-4xl font-bold tracking-tight">İletişim</h1>
            <p className="mt-4 text-sm leading-8 text-slate-600">
              Ücretsiz keşif, ürün teklifi, SCADA ve enerji altyapısı projeleri için
              bize telefon, e-posta veya WhatsApp üzerinden ulaşabilirsiniz.
            </p>
            <div className="mt-6 space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 size-5 shrink-0 text-primary" />
                <TrackedAnchor
                  href={`tel:${siteConfig.phoneRaw}`}
                  eventName="phone_click"
                  eventParams={{ location: "contact_page" }}
                  className="hover:text-primary"
                >
                  {siteConfig.phoneDisplay}
                </TrackedAnchor>
              </div>
              {siteConfig.emails.map((email) => (
                <div key={email} className="flex items-start gap-3">
                  <Mail className="mt-1 size-5 shrink-0 text-primary" />
                  <TrackedAnchor
                    href={`mailto:${email}`}
                    eventName="email_click"
                    eventParams={{ location: "contact_page", email }}
                    className="hover:text-primary"
                  >
                    {email}
                  </TrackedAnchor>
                </div>
              ))}
              <div className="flex items-start gap-3">
                <MessageCircle className="mt-1 size-5 shrink-0 text-primary" />
                <TrackedAnchor
                  href={siteConfig.whatsappUrl}
                  eventName="whatsapp_click"
                  eventParams={{ location: "contact_page" }}
                  className="hover:text-primary"
                >
                  WhatsApp ile yazın
                </TrackedAnchor>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-primary" />
                <span>{siteConfig.addressLine}</span>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                Sosyal Medya
              </p>
              <div className="mt-4 grid gap-3">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-primary/20 hover:text-primary"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="panel overflow-hidden p-5 sm:p-6">
            <h2 className="text-2xl font-semibold text-secondary">
              Wawa Power İletişim Noktası
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              {siteConfig.addressLine}
            </p>
            <div className="mt-5 pb-11">
              <DotScene
                shapes={["pin"]}
                surface="light"
                label="Konum iğnesi görseli"
                className="h-56 sm:h-64"
              />
            </div>
          </div>
        </div>
      </div>
      <ContactLocationSection />
    </section>
  );
}

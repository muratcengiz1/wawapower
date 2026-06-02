import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { InquiryForm } from "@/components/shared/InquiryForm";
import { TrackedAnchor } from "@/components/shared/TrackedAnchor";
import { siteConfig, socialLinks } from "@/data/site";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "İletişim | Wawa Power — Konya",
  description:
    "Wawa Power ile iletişime geçin. Şarj istasyonu kurulumu, enerji altyapısı, SCADA ve mühendislik talepleriniz için form doldurun.",
  path: "/iletisim",
});

const googleMapsEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3380.9719362419955!2d32.534330075556134!3d37.92161028872288!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d08fd60af2134b%3A0x5da4cca852442fb3!2sFevzi%C3%A7akmak%2C%2010638.%20Sk.%20KONYA%20T%C4%B0CARET%20MERKEZ%C4%B0%2C%2042210%20Karatay%2FKonya!5e1!3m2!1str!2str!4v1780320014217!5m2!1str!2str";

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
            <iframe
              title="Wawa Power Google Maps konumu"
              src={googleMapsEmbedUrl}
              className="mt-5 min-h-[300px] w-full rounded-[1.5rem] border-0 sm:min-h-[360px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { InquiryForm } from "@/components/shared/InquiryForm";
import { siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "İletişim | Wawa Power — Konya",
  description:
    "Wawa Power ile iletişime geçin. Şarj istasyonu kurulumu, GES danışmanlık ve ürün teklifleri için form doldurun.",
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
              Ücretsiz keşif, ürün teklifi veya proje danışmanlığı için bize telefon,
              e-posta ya da WhatsApp üzerinden ulaşabilirsiniz.
            </p>
            <div className="mt-6 space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 size-5 text-primary" />
                <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-primary">
                  {siteConfig.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-1 size-5 text-primary" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                  {siteConfig.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="mt-1 size-5 text-primary" />
                <a href={siteConfig.whatsappUrl} className="hover:text-primary">
                  WhatsApp ile yazın
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 size-5 text-primary" />
                <span>Konya, Türkiye</span>
              </div>
            </div>
          </div>

          <div className="panel overflow-hidden p-5 sm:p-6">
            <Image
              src="/images/iletisim-harita.svg"
              alt="Wawa Power iletişim ve konum görseli"
              width={1000}
              height={700}
              className="h-auto w-full rounded-[1.5rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

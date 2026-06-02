import { QuoteWizard } from "@/components/shared/QuoteWizard";
import { PageHero } from "@/components/shared/PageHero";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Akıllı Teklif Sihirbazı | Wawa Power — Konya",
  description:
    "EV şarj, GES, SCADA, OG-AG ve saha projeleri için doğru çözüm paketini birkaç soruyla belirleyin.",
  path: "/teklif-sihirbazi",
  keywords: [
    "konya enerji teklif",
    "şarj istasyonu teklif",
    "ges fizibilite teklif",
    "og ag proje teklifi",
  ],
});

/**
 * Renders the smart quote wizard landing page.
 */
export default function QuoteWizardPage() {
  return (
    <>
      <PageHero
        eyebrow="Akıllı Teklif Sihirbazı"
        title="Doğru enerji çözümünü birkaç soruda netleştirin"
        description="Ev, site/AVM, fabrika, GES, SCADA/OG-AG ve saha projeleri için ihtiyacınızı seçin; size önerilen paket, yaklaşık süreç ve keşif adımlarını hemen görün."
        primaryCta={{ href: "#sihirbaz", label: "Sihirbazı Başlat" }}
        secondaryCta={{ href: "/iletisim", label: "Direkt İletişime Geç" }}
      />
      <div id="sihirbaz">
        <QuoteWizard />
      </div>
    </>
  );
}

import { ChargingCatalogPage } from "@/components/shared/ChargingCatalogPage";
import { JsonLd } from "@/components/shared/JsonLd";
import { getProductsByCategory } from "@/data/products";
import { createMetadata, getBreadcrumbSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "Mobil Şarj Üniteleri | Wawa Power — Konya",
  description:
    "Seyahat, organizasyon ve geçici kullanım senaryoları için mobil EV şarj ünitelerini keşfedin.",
  path: "/urunler/sarj-istasyonlari/mobil",
});

/**
 * Lists mobile charging products.
 */
export default function MobileChargingPage() {
  const breadcrumbs = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/urunler/sarj-istasyonlari", label: "Şarj İstasyonları" },
    { label: "Mobil" },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <ChargingCatalogPage
        title="Mobil şarj çözümleri"
        description="Taşınabilir ve saha tipi çözümlerle farklı lokasyonlarda güvenli EV şarj altyapısı oluşturun."
        products={getProductsByCategory("mobil")}
        breadcrumbs={breadcrumbs}
        activeCategory="mobil"
      />
    </>
  );
}

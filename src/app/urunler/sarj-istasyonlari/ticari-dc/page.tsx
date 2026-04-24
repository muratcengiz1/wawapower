import { ChargingCatalogPage } from "@/components/shared/ChargingCatalogPage";
import { JsonLd } from "@/components/shared/JsonLd";
import { getProductsByCategory } from "@/data/products";
import { createMetadata, getBreadcrumbSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "DC Ticari Şarj İstasyonları | Wawa Power — Konya",
  description:
    "Akaryakıt istasyonu, yol üstü tesis ve yoğun sirkülasyonlu alanlar için DC hızlı şarj çözümleri.",
  path: "/urunler/sarj-istasyonlari/ticari-dc",
});

/**
 * Lists commercial DC charging stations.
 */
export default function CommercialDcPage() {
  const breadcrumbs = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/urunler/sarj-istasyonlari", label: "Şarj İstasyonları" },
    { label: "DC Ticari" },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <ChargingCatalogPage
        title="DC ticari şarj istasyonları"
        description="Hızlı dolum gerektiren ticari lokasyonlarda yüksek güçlü DC istasyon seçenekleri."
        products={getProductsByCategory("ticari-dc")}
        breadcrumbs={breadcrumbs}
        activeCategory="ticari-dc"
      />
    </>
  );
}

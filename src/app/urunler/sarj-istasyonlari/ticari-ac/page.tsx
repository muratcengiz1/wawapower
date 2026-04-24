import { ChargingCatalogPage } from "@/components/shared/ChargingCatalogPage";
import { JsonLd } from "@/components/shared/JsonLd";
import { getProductsByCategory } from "@/data/products";
import { createMetadata, getBreadcrumbSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "AC Ticari Şarj İstasyonları | Wawa Power — Konya",
  description:
    "Ofis, otel, restoran ve site otoparkları için ticari AC şarj istasyonlarını inceleyin.",
  path: "/urunler/sarj-istasyonlari/ticari-ac",
});

/**
 * Lists commercial AC charging stations.
 */
export default function CommercialAcPage() {
  const breadcrumbs = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/urunler/sarj-istasyonlari", label: "Şarj İstasyonları" },
    { label: "AC Ticari" },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <ChargingCatalogPage
        title="AC ticari şarj istasyonları"
        description="İşletmeler ve çok kullanıcılı otopark alanları için raporlanabilir, ölçeklenebilir AC şarj altyapıları."
        products={getProductsByCategory("ticari-ac")}
        breadcrumbs={breadcrumbs}
        activeCategory="ticari-ac"
      />
    </>
  );
}

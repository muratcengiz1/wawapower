import { ChargingCatalogPage } from "@/components/shared/ChargingCatalogPage";
import { JsonLd } from "@/components/shared/JsonLd";
import { products } from "@/data/products";
import { createMetadata, getBreadcrumbSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "Şarj İstasyonları | Wawa Power — Konya",
  description:
    "Bireysel AC/DC, ticari AC/DC ve mobil EV şarj istasyonu ürünlerini teknik özellikleriyle inceleyin.",
  path: "/urunler/sarj-istasyonlari",
});

/**
 * Lists all EV charging products.
 */
export default function ChargingStationsPage() {
  const breadcrumbs = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/urunler/sarj-istasyonlari", label: "Şarj İstasyonları" },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <ChargingCatalogPage
        title="Elektrikli araç şarj istasyonları"
        description="Bireysel, ticari ve mobil kullanım senaryolarına uygun EV şarj ürünlerini teknik detaylarıyla birlikte inceleyin."
        products={products}
        breadcrumbs={breadcrumbs}
      />
    </>
  );
}

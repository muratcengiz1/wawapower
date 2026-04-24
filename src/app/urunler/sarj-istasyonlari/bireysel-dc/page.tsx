import { ChargingCatalogPage } from "@/components/shared/ChargingCatalogPage";
import { JsonLd } from "@/components/shared/JsonLd";
import { getProductsByCategory } from "@/data/products";
import { createMetadata, getBreadcrumbSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "DC Bireysel Şarj İstasyonları | Wawa Power — Konya",
  description:
    "Premium konut ve özel garaj uygulamaları için DC hızlı şarj istasyonlarını inceleyin.",
  path: "/urunler/sarj-istasyonlari/bireysel-dc",
});

/**
 * Lists residential DC charging stations.
 */
export default function ResidentialDcPage() {
  const breadcrumbs = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/urunler/sarj-istasyonlari", label: "Şarj İstasyonları" },
    { label: "DC Bireysel" },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <ChargingCatalogPage
        title="DC bireysel şarj istasyonları"
        description="Daha kısa dolum süresi isteyen kullanıcılar için yüksek hızlı bireysel DC çözümler."
        products={getProductsByCategory("bireysel-dc")}
        breadcrumbs={breadcrumbs}
        activeCategory="bireysel-dc"
      />
    </>
  );
}

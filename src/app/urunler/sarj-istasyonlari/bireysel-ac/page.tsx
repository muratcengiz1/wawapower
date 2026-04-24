import { ChargingCatalogPage } from "@/components/shared/ChargingCatalogPage";
import { JsonLd } from "@/components/shared/JsonLd";
import { getProductsByCategory } from "@/data/products";
import { createMetadata, getBreadcrumbSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "AC Bireysel Şarj İstasyonları | Wawa Power — Konya",
  description:
    "Ev ve villa kullanımı için 7.4 kW, 11 kW ve 22 kW bireysel AC şarj istasyonlarını inceleyin.",
  path: "/urunler/sarj-istasyonlari/bireysel-ac",
});

/**
 * Lists residential AC charging stations.
 */
export default function ResidentialAcPage() {
  const breadcrumbs = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/urunler/sarj-istasyonlari", label: "Şarj İstasyonları" },
    { label: "AC Bireysel" },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <ChargingCatalogPage
        title="AC bireysel şarj istasyonları"
        description="Konut tipi altyapıya uygun, güvenli ve akıllı ev tipi AC şarj çözümlerini keşfedin."
        products={getProductsByCategory("bireysel-ac")}
        breadcrumbs={breadcrumbs}
        activeCategory="bireysel-ac"
      />
    </>
  );
}

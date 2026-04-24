import { JsonLd } from "@/components/shared/JsonLd";
import { TransformerCatalogPage } from "@/components/shared/TransformerCatalogPage";
import { getTransformersByCategory } from "@/data/transformers";
import { createMetadata, getBreadcrumbSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "Güç Trafoları | Wawa Power — Konya",
  description:
    "Büyük ölçekli enerji yatırımları ve üretim tesisleri için güç trafosu çözümlerini inceleyin.",
  path: "/urunler/transformatorler/guc",
});

/**
 * Lists power transformers.
 */
export default function PowerTransformersPage() {
  const breadcrumbs = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/urunler/transformatorler", label: "Transformatörler" },
    { label: "Güç" },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <TransformerCatalogPage
        title="Güç trafoları"
        description="Şebeke bağlantılı büyük tesisler ve üretim sahaları için yüksek kapasiteli güç trafosu seçenekleri."
        products={getTransformersByCategory("guc")}
        breadcrumbs={breadcrumbs}
        activeCategory="guc"
      />
    </>
  );
}

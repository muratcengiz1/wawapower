import { JsonLd } from "@/components/shared/JsonLd";
import { TransformerCatalogPage } from "@/components/shared/TransformerCatalogPage";
import { getTransformersByCategory } from "@/data/transformers";
import { createMetadata, getBreadcrumbSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "Dağıtım Trafoları | Wawa Power — Konya",
  description:
    "Endüstriyel tesisler, kampüsler ve saha dağıtım altyapıları için dağıtım trafolarını inceleyin.",
  path: "/urunler/transformatorler/dagitim",
});

/**
 * Lists distribution transformers.
 */
export default function DistributionTransformersPage() {
  const breadcrumbs = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/urunler/transformatorler", label: "Transformatörler" },
    { label: "Dağıtım" },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <TransformerCatalogPage
        title="Dağıtım trafoları"
        description="Orta gerilimden alçak gerilime güvenli enerji geçişi için seçilmiş dağıtım trafosu çözümleri."
        products={getTransformersByCategory("dagitim")}
        breadcrumbs={breadcrumbs}
        activeCategory="dagitim"
      />
    </>
  );
}

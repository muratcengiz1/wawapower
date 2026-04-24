import { JsonLd } from "@/components/shared/JsonLd";
import { TransformerCatalogPage } from "@/components/shared/TransformerCatalogPage";
import { transformers } from "@/data/transformers";
import { createMetadata, getBreadcrumbSchema } from "@/lib/site";

export const metadata = createMetadata({
  title: "Transformatörler | Wawa Power — Konya",
  description:
    "Dağıtım ve güç trafosu seçeneklerini, teknik değerleri ve saha kullanım senaryolarıyla birlikte inceleyin.",
  path: "/urunler/transformatorler",
});

/**
 * Lists all transformer products.
 */
export default function TransformersPage() {
  const breadcrumbs = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/urunler/transformatorler", label: "Transformatörler" },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <TransformerCatalogPage
        title="Dağıtım ve güç transformatörleri"
        description="Sanayi, enerji üretimi ve altyapı projeleri için uygun transformatör seçeneklerini karşılaştırın."
        products={transformers}
        breadcrumbs={breadcrumbs}
      />
    </>
  );
}

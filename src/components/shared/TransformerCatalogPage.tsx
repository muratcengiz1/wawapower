import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ComparisonTable } from "@/components/shared/ComparisonTable";
import { PageHero } from "@/components/shared/PageHero";
import { TransformerCatalog } from "@/components/shared/TransformerCatalog";
import type {
  BreadcrumbItem,
  TransformerCategory,
  TransformerProduct,
} from "@/types";

/**
 * Shared page shell for transformer catalogue routes.
 */
export function TransformerCatalogPage({
  title,
  description,
  products,
  breadcrumbs,
  activeCategory,
}: {
  title: string;
  description: string;
  products: TransformerProduct[];
  breadcrumbs: BreadcrumbItem[];
  activeCategory?: TransformerCategory;
}) {
  return (
    <>
      <PageHero
        eyebrow="Transformatörler"
        title={title}
        description={description}
        primaryCta={{ href: "/iletisim", label: "Teklif İste" }}
        secondaryCta={{ href: "/hizmetler/ges-danismanlik", label: "Mühendislik Desteği" }}
        accent="accent"
      />
      <section className="pb-16">
        <div className="section-shell space-y-8">
          <Breadcrumbs items={breadcrumbs} />
          <TransformerCatalog products={products} activeCategory={activeCategory} />
          <ComparisonTable
            title="Teknik Karşılaştırma"
            headers={["Ürün", "Kategori", "Kapasite", "Primer", "Sekonder", "Soğutma"]}
            rows={products.map((product) => [
              product.name,
              product.category,
              `${product.power_kva} kVA`,
              product.primary_voltage_kv,
              product.secondary_voltage_v,
              product.cooling_type,
            ])}
            accent="accent"
          />
        </div>
      </section>
    </>
  );
}

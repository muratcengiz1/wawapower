import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ChargingCatalog } from "@/components/shared/ChargingCatalog";
import { ComparisonTable } from "@/components/shared/ComparisonTable";
import { PageHero } from "@/components/shared/PageHero";
import type { BreadcrumbItem, ChargingProductCategory, Product } from "@/types";

/**
 * Shared page shell for EV charging catalogue routes.
 */
export function ChargingCatalogPage({
  title,
  description,
  products,
  breadcrumbs,
  activeCategory,
}: {
  title: string;
  description: string;
  products: Product[];
  breadcrumbs: BreadcrumbItem[];
  activeCategory?: ChargingProductCategory;
}) {
  return (
    <>
      <PageHero
        eyebrow="Ürünler"
        title={title}
        description={description}
        primaryCta={{ href: "/iletisim", label: "Teklif İste" }}
        secondaryCta={{ href: "/hizmetler/sarj-istasyonu-kurulum", label: "Kurulum Hizmeti" }}
      />
      <section className="pb-16">
        <div className="section-shell space-y-8">
          <Breadcrumbs items={breadcrumbs} />
          <ChargingCatalog products={products} activeCategory={activeCategory} />
          <ComparisonTable
            title="Karşılaştırma Tablosu"
            headers={["Ürün", "Kategori", "Güç", "Konnektör", "Faz", "Stok"]}
            rows={products.map((product) => [
              product.name,
              product.category,
              `${product.power_kw} kW`,
              product.connector_type,
              `${product.phases} faz`,
              product.in_stock ? "Var" : "Siparişle",
            ])}
          />
        </div>
      </section>
    </>
  );
}

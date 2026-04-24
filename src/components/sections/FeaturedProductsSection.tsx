import { ProductCard } from "@/components/shared/ProductCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getFeaturedProducts } from "@/data/products";

/**
 * Displays six featured EV charging products on the home page.
 */
export function FeaturedProductsSection() {
  const featuredProducts = getFeaturedProducts();

  return (
    <section className="py-16 sm:py-20">
      <div className="section-shell space-y-10">
        <SectionHeading
          eyebrow="Öne Çıkan Ürünler"
          title="Konut, ticari tesis ve mobil kullanım için örnek ürün grupları"
          description="İhtiyaca göre seçilmiş ürün ailelerini keşfedip size en uygun kurulum modelini belirleyebilirsiniz."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

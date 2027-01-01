import { DotScene } from "@/components/shared/DotScene";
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
        <div className="grid gap-6 pb-11 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-10">
          <SectionHeading
            eyebrow="Öne Çıkan Ürünler"
            title="Konut, ticari tesis ve mobil kullanım için örnek ürün grupları"
            description="İhtiyaca göre seçilmiş ürün ailelerini keşfedip size en uygun kurulum modelini belirleyebilirsiniz."
          />
          <DotScene
            shapes={["bolt", "charger"]}
            surface="light"
            advance="scroll"
            label="Elektrikli araç şarj istasyonu görseli"
            className="h-44 sm:h-56"
          />
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

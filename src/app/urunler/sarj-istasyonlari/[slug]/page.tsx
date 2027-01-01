import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { InquiryForm } from "@/components/shared/InquiryForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { ProductCard } from "@/components/shared/ProductCard";
import { ProductGallery } from "@/components/shared/ProductGallery";
import { getProductBySlug, getRelatedProducts, products } from "@/data/products";
import { createMetadata, getBreadcrumbSchema, getProductSchema } from "@/lib/site";

type PageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: PageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    return createMetadata({
      title: "Ürün Bulunamadı | Wawa Power",
      description: "Talep ettiğiniz ürün sayfası bulunamadı.",
      path: "/urunler/sarj-istasyonlari",
    });
  }

  return createMetadata({
    title: product.meta_title,
    description: product.meta_description,
    path: `/urunler/sarj-istasyonlari/${product.slug}`,
  });
}

/**
 * Renders EV charging product detail pages with schema and inquiry form.
 */
export default function ProductDetailPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const breadcrumbs = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/urunler/sarj-istasyonlari", label: "Şarj İstasyonları" },
    { label: product.name },
  ];
  const relatedProducts = getRelatedProducts(product);

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={getProductSchema(product)} />
      <section className="pb-16 pt-12">
        <div className="section-shell space-y-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="eyebrow">Ürün Detayı</span>
                <h1 className="text-4xl font-bold tracking-tight">{product.name}</h1>
                <p className="max-w-3xl text-base leading-8 text-slate-600">
                  {product.description}
                </p>
              </div>
              <ProductGallery images={product.images} alt={product.name} />
              <div className="panel p-6 sm:p-8">
                <h2 className="text-2xl font-semibold">Teknik Özellikler</h2>
                <div className="mt-5 overflow-x-auto">
                  <table className="min-w-full text-left text-sm">
                    <tbody>
                      {[
                        ["Güç", `${product.power_kw} kW`],
                        ["Akım", `${product.current_a} A`],
                        ["Konnektör", product.connector_type],
                        ["Faz", `${product.phases} faz`],
                        ["Marka", product.brand],
                        ["Stok", product.in_stock ? "Var" : "Siparişle"],
                      ].map(([label, value]) => (
                        <tr key={label} className="border-t border-slate-100 first:border-t-0">
                          <th className="px-0 py-4 font-semibold text-secondary">{label}</th>
                          <td className="px-0 py-4 text-slate-600">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="panel p-6 sm:p-8">
                <h2 className="text-2xl font-semibold">Öne Çıkan Özellikler</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div id="teklif" className="scroll-mt-28 space-y-6">
              <InquiryForm
                compact
                title="Bu ürün için teklif isteyin"
                description="Ürün seçimi, kurulum altyapısı ve teslim süresi için ekibimiz size dönüş yapsın."
                submitLabel="Teklif Talebi Gönder"
                defaultServiceType="urun-teklifi"
                defaultMessage={`${product.name} ürünü için fiyat ve kurulum bilgisi almak istiyorum.`}
                productName={product.name}
              />
              <div className="panel p-6">
                <h2 className="text-lg font-semibold">Kurulum hizmeti de ister misiniz?</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Türkiye genelinde keşif, kablolama, pano düzenleme ve devreye alma
                  hizmetlerini aynı ekip ile planlıyoruz.
                </p>
                <Link
                  href="/hizmetler/sarj-istasyonu-kurulum"
                  className="mt-4 inline-flex text-sm font-semibold text-primary"
                >
                  Kurulum detaylarını inceleyin
                </Link>
              </div>
            </div>
          </div>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">Benzer ürünler</h2>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { InquiryForm } from "@/components/shared/InquiryForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { ProductGallery } from "@/components/shared/ProductGallery";
import { TransformerCard } from "@/components/shared/TransformerCard";
import {
  getRelatedTransformers,
  getTransformerBySlug,
  transformers,
} from "@/data/transformers";
import {
  createMetadata,
  getBreadcrumbSchema,
  getTransformerSchema,
} from "@/lib/site";

type PageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return transformers.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: PageProps) {
  const product = getTransformerBySlug(params.slug);

  if (!product) {
    return createMetadata({
      title: "Ürün Bulunamadı | Wawa Power — Konya",
      description: "Talep ettiğiniz transformatör sayfası bulunamadı.",
      path: "/urunler/transformatorler",
    });
  }

  return createMetadata({
    title: product.meta_title,
    description: product.meta_description,
    path: `/urunler/transformatorler/${product.slug}`,
  });
}

/**
 * Renders transformer product detail pages with schema and inquiry form.
 */
export default function TransformerDetailPage({ params }: PageProps) {
  const product = getTransformerBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const breadcrumbs = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/urunler/transformatorler", label: "Transformatörler" },
    { label: product.name },
  ];
  const relatedProducts = getRelatedTransformers(product);

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={getTransformerSchema(product)} />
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
                        ["Kapasite", `${product.power_kva} kVA`],
                        ["Primer", product.primary_voltage_kv],
                        ["Sekonder", product.secondary_voltage_v],
                        ["Soğutma", product.cooling_type],
                        ["Kurulum Tipi", product.installation_type],
                        ["Marka", product.brand],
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

            <div className="space-y-6">
              <InquiryForm
                compact
                title="Bu trafo için teklif isteyin"
                description="Teknik keşif, kapasite seçimi ve tedarik planı için ekibimiz sizinle iletişime geçsin."
                submitLabel="Teklif Talebi Gönder"
                defaultServiceType="urun-teklifi"
                defaultMessage={`${product.name} ürünü için teknik teklif almak istiyorum.`}
                productName={product.name}
              />
              <div className="panel p-6">
                <h2 className="text-lg font-semibold">Mühendislik desteği ister misiniz?</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Trafo seçimi, saha yerleşimi ve güç planlamasını proje ekibimizle
                  birlikte netleştirebilirsiniz.
                </p>
                <Link
                  href="/hizmetler/ges-danismanlik"
                  className="mt-4 inline-flex text-sm font-semibold text-primary"
                >
                  GES ve mühendislik hizmetini inceleyin
                </Link>
              </div>
            </div>
          </div>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">Benzer ürünler</h2>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {relatedProducts.map((relatedProduct) => (
                <TransformerCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}

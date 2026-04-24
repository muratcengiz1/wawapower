import Image from "next/image";

import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Hakkımızda | Wawa Power — Konya",
  description:
    "Wawa Power'ın Konya merkezli enerji altyapısı yaklaşımını, hikâyesini, vizyonunu ve ekip odağını keşfedin.",
  path: "/hakkimizda",
});

/**
 * Renders the company about page.
 */
export default function AboutPage() {
  return (
    <>
      <section className="pb-14 pt-12">
        <div className="section-shell grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <span className="eyebrow">Hakkımızda</span>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              Konya&apos;dan çıkan, sahayı bilen enerji altyapısı ekibi
            </h1>
            <p className="text-base leading-8 text-slate-600">
              Wawa Power; EV şarj altyapısı, GES danışmanlığı ve güç ekipmanları
              tarafında yerel saha refleksi ile teknik disiplini aynı yapıda buluşturmak
              için kuruldu.
            </p>
            <p className="text-base leading-8 text-slate-600">
              Hedefimiz yalnızca ürün tedarik etmek değil; doğru kapasiteyi, güvenli
              kurulum yöntemini ve uzun vadeli işletme modelini birlikte planlayarak
              sonuç üreten projeler geliştirmek.
            </p>
          </div>
          <div className="panel overflow-hidden p-5 sm:p-6">
            <Image
              src="/images/hakkimizda-konya.svg"
              alt="Wawa Power ekip ve mühendislik yaklaşımı görseli"
              width={1100}
              height={760}
              className="h-auto w-full rounded-[1.5rem]"
            />
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="section-shell grid gap-6 lg:grid-cols-2">
          <article className="panel p-6 sm:p-8">
            <h2 className="text-3xl font-semibold">Misyon</h2>
            <p className="mt-4 text-sm leading-8 text-slate-600">
              Türkiye&apos;deki enerji dönüşümünü, sahada uygulanabilir ve yatırımcının
              anlayabileceği teknik çözümlerle hızlandırmak.
            </p>
          </article>
          <article className="panel p-6 sm:p-8">
            <h2 className="text-3xl font-semibold">Vizyon</h2>
            <p className="mt-4 text-sm leading-8 text-slate-600">
              Konya merkezli başlayıp İç Anadolu&apos;nun güvenilir enerji altyapısı iş
              ortağı olmak; EV, GES ve güç ekipmanları tarafında referans üretmek.
            </p>
          </article>
        </div>
      </section>

      <section className="pb-16">
        <div className="section-shell grid gap-6 lg:grid-cols-3">
          {[
            "Proje Mühendisi",
            "Saha Koordinatörü",
            "Teknik Satış Uzmanı",
          ].map((role) => (
            <article key={role} className="panel p-6">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Ekip</p>
              <h2 className="mt-3 text-2xl font-semibold">{role}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Bu alandaki uzman kadrolarımızla keşif, mühendislik, satış ve bakım
                süreçlerini koordineli biçimde yürütüyoruz.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="pb-16">
        <div className="section-shell grid gap-6 lg:grid-cols-2">
          <article className="panel p-6 sm:p-8">
            <h2 className="text-3xl font-semibold">Sertifikalar & lisanslar</h2>
            <ul className="mt-5 grid gap-3">
              {[
                "EPDK süreçlerine uyumlu proje hazırlığı",
                "Alçak ve orta gerilim uygulamaları için teknik standartlara uygunluk",
                "OCPP uyumlu ticari şarj çözümleri",
                "Üretici garantisi ve periyodik bakım yaklaşımı",
              ].map((item) => (
                <li key={item} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="panel p-6 sm:p-8">
            <h2 className="text-3xl font-semibold">Konya&apos;ya bağlılık</h2>
            <p className="mt-4 text-sm leading-8 text-slate-600">
              Yerel saha organizasyonumuz sayesinde keşif, kurulum ve bakım süreçlerini
              daha kısa sürede planlıyor; Konya merkezli hizmet anlayışımızı çevre
              illere aynı kalite standardıyla taşıyoruz.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

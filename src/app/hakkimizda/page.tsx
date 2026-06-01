import Image from "next/image";

import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Hakkımızda | Wawa Power — Konya",
  description:
    "Wawa Power'ın enerji danışmanlık, mühendislik ve saha uygulama yaklaşımını keşfedin.",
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
              Enerji danışmanlık, mühendislik ve teknoloji odağında saha gücü
            </h1>
            <p className="text-base leading-8 text-slate-600">
              Wawa Power; Elektrikli Araç Şarj İstasyonları, Yenilenebilir Enerji
              Santralleri, SCADA Yapım İşleri, OG-AG Elektrik Şebekesi, Yeraltı
              Tesisleri ve Enerji Nakil Hatlarının projelendirilmesi, tesis edilmesi
              ve danışmanlığı üzerine faaliyet göstermektedir.
            </p>
            <p className="text-base leading-8 text-slate-600">
              Konya merkezli yapımızla proje geliştirme, sahada uygulama ve teknik
              danışmanlık süreçlerini aynı çatı altında birleştiriyor; yatırımın ilk
              kararından devreye alma aşamasına kadar bütüncül destek sunuyoruz.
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
              Enerji altyapısı yatırımlarında doğru mühendislik kararlarını, sahada
              uygulanabilir çözümlerle birleştirerek sürdürülebilir ve güvenilir
              projeler ortaya koymak.
            </p>
          </article>
          <article className="panel p-6 sm:p-8">
            <h2 className="text-3xl font-semibold">Vizyon</h2>
            <p className="mt-4 text-sm leading-8 text-slate-600">
              Konya merkezli güçlü bir mühendislik markası olarak EV şarj, yenilenebilir
              enerji, SCADA ve enerji şebekesi projelerinde bölgesel ölçekte referans
              üreten çözüm ortağı olmak.
            </p>
          </article>
        </div>
      </section>

      <section className="pb-16">
        <div className="section-shell grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Elektrikli Araç Şarj İstasyonları",
              description:
                "Bireysel ve ticari şarj altyapıları için proje, uygulama ve devreye alma desteği sunuyoruz.",
            },
            {
              title: "Yenilenebilir Enerji & SCADA",
              description:
                "GES projeleri ile birlikte izleme, kontrol ve saha entegrasyon kabiliyeti gerektiren SCADA işlerinde çözüm üretiyoruz.",
            },
            {
              title: "OG-AG, Yeraltı Tesisleri ve ENH",
              description:
                "OG-AG elektrik şebekesi, yeraltı tesisleri ve enerji nakil hatlarında projelendirme, tesis ve danışmanlık veriyoruz.",
            },
          ].map((item) => (
            <article key={item.title} className="panel p-6">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-500">
                Uzmanlık Alanı
              </p>
              <h2 className="mt-3 text-2xl font-semibold">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pb-16">
        <div className="section-shell grid gap-6 lg:grid-cols-2">
          <article className="panel p-6 sm:p-8">
            <h2 className="text-3xl font-semibold">Çalışma yaklaşımımız</h2>
            <ul className="mt-5 grid gap-3">
              {[
                "Projelendirme, keşif ve uygulama süreçlerini birlikte ele alırız.",
                "Saha gerçeklerine uygun teknik çözümler geliştiririz.",
                "Kurulum sonrası işletme ve teknik destek tarafını planlarız.",
                "Yatırım kararlarını yalnızca ürün değil, altyapı bütünlüğü ile değerlendiririz.",
              ].map((item) => (
                <li
                  key={item}
                  className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="panel p-6 sm:p-8">
            <h2 className="text-3xl font-semibold">Konya&apos;ya bağlılık</h2>
            <p className="mt-4 text-sm leading-8 text-slate-600">
              Yerel saha organizasyonumuz sayesinde keşif, kurulum ve teknik koordinasyon
              süreçlerini daha kısa sürede planlıyor; Konya merkezli hizmet anlayışımızı
              çevre illere aynı kalite standardıyla taşıyoruz.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

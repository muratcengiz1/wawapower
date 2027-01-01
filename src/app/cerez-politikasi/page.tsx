import { PageHero } from "@/components/shared/PageHero";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Çerez Politikası | Wawa Power",
  description:
    "Wawa Power çerez politikası, zorunlu ve analitik çerez kategorileri ile kullanıcı tercihleri hakkında bilgi verir.",
  path: "/cerez-politikasi",
});

/**
 * Renders the cookie policy page.
 */
export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Çerezler"
        title="Çerez Politikası"
        description="Sitemizde kullanılan zorunlu ve isteğe bağlı çerez türlerini, amaçlarını ve tercih yönetimini bu sayfada açıklıyoruz."
      />
      <section className="pb-16">
        <div className="section-shell">
          <div className="panel mx-auto max-w-4xl space-y-8 px-6 py-8 sm:px-10">
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Zorunlu çerezler</h2>
              <p className="text-sm leading-8 text-slate-600">
                Form güvenliği, oturum sürekliliği ve temel site işlevleri için gereken
                çerezlerdir. Bu çerezler kapatılamaz.
              </p>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Analitik çerezler</h2>
              <p className="text-sm leading-8 text-slate-600">
                Hangi sayfaların daha çok görüntülendiğini ve kullanıcı akışlarını
                anlamak için yalnızca onay verdiğinizde devreye alınır.
              </p>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Şarj istasyonları haritası</h2>
              <p className="text-sm leading-8 text-slate-600">
                Blogdaki Konya şarj haritası, Open Charge Map hizmetinden yüklenir. Harita
                yalnızca analitik çerezleri kabul ettiğinizde veya &quot;Haritayı aç&quot;
                düğmesine bastığınızda açılır. Açıldığında tarayıcınız bu hizmete bağlanır ve
                hizmet kendi analitik çerezlerini kullanır.
              </p>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Tercih yönetimi</h2>
              <p className="text-sm leading-8 text-slate-600">
                İlk ziyaretinizde gösterilen banner üzerinden analitik çerezleri kabul
                edebilir veya yalnızca zorunlu çerezlerle devam edebilirsiniz.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}

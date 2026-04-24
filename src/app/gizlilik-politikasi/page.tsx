import { PageHero } from "@/components/shared/PageHero";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Gizlilik Politikası | Wawa Power — Konya",
  description:
    "Wawa Power gizlilik politikası, KVKK kapsamında veri işleme amaçları ve kullanıcı hakları hakkında bilgilendirme metni.",
  path: "/gizlilik-politikasi",
});

/**
 * Renders the privacy policy page.
 */
export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="KVKK"
        title="Gizlilik Politikası"
        description="Kişisel verilerinizin hangi amaçlarla işlendiğini, saklandığını ve hangi haklara sahip olduğunuzu bu sayfada özetliyoruz."
      />
      <section className="pb-16">
        <div className="section-shell">
          <div className="panel mx-auto max-w-4xl space-y-8 px-6 py-8 sm:px-10">
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Veri sorumlusu</h2>
              <p className="text-sm leading-8 text-slate-600">
                Wawa Power, iletişim formlarında paylaşılan kişisel verileri teklif,
                keşif ve danışmanlık süreçlerini yürütmek amacıyla işler.
              </p>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">İşlenen veriler</h2>
              <p className="text-sm leading-8 text-slate-600">
                Ad soyad, telefon, e-posta, şehir / ilçe, mesaj içeriği ve hizmet
                tercihi bilgileri talebinizi değerlendirmek için saklanabilir.
              </p>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">İşleme amaçları</h2>
              <p className="text-sm leading-8 text-slate-600">
                Teklif hazırlama, keşif planlama, proje geri dönüşü sağlama, hizmet
                kalitesini artırma ve mevzuattan doğan yükümlülükleri yerine getirme.
              </p>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Haklarınız</h2>
              <p className="text-sm leading-8 text-slate-600">
                KVKK kapsamında verilerinizin işlenip işlenmediğini öğrenme, düzeltme,
                silme ve itiraz etme haklarına sahipsiniz. Taleplerinizi
                info@wawapower.com adresine iletebilirsiniz.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}

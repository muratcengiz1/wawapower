import Link from "next/link";

import { FaqList } from "@/components/shared/FaqList";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { SolarSimulator } from "@/components/simulator/SolarSimulator";
import { createMetadata, getFaqPageSchema } from "@/lib/site";
import type { FaqItem } from "@/types";

export const metadata = createMetadata({
  title: "GES Simülatörü: Çatı ve Arazi | Wawa Power",
  description:
    "Çatınıza veya arazinize güneş santrali kurulur mu? Uygun gücü, yıllık kazancı, yasal şartları ve 2027 resmî bedellerini birkaç soruda öğrenin.",
  path: "/ges-simulatoru",
});

const faqs: FaqItem[] = [
  {
    question: "Ürettiğim fazla elektriği satabilir miyim?",
    answer:
      "Evet. Kullanmadığınız elektrik, sistem devreye girdikten sonra on yıl boyunca satın alınır. Konutlarda hesap ay sonunda, iş yerlerinde saat saat yapılır. Tarım arazisine kurulan sulama sistemlerinde fazlaya ödeme yapılmaz.",
  },
  {
    question: "Yalnızca elektrik satmak için santral kurabilir miyim?",
    answer:
      "Lisanssız santral, size ait bir aboneliğin tüketimi için kurulur. Hiç tüketiminiz yoksa şebekeye verdiğiniz elektriğe ödeme yapılmaz.",
  },
  {
    question: "Elektrik kesilince sistem çalışır mı?",
    answer:
      "Kesintide sistem güvenlik için şebekeden ayrılır. Yönetmelik binanızın bu sırada kendi sisteminizden beslenmesine izin verir, ama bunun için uygun donanım gerekir. Bu genellikle batarya ve ona uygun bir evirici demektir.",
  },
  {
    question: "Batarya eklersem kazancım artar mı?",
    answer:
      "Batarya, gündüz ürettiğinizi akşam kullanmanızı sağlar. Bataryadan şebekeye verdiğiniz elektriğe ise ödeme yapılmaz. Bu simülatör bataryayı hesaba katmaz.",
  },
  {
    question: "Başvuru ne kadar sürer?",
    answer:
      "25 kW’ın üzerindeki sistemlerde evraklar ertesi ayın ilk 20 gününde, teknik uygunluk ondan sonraki ayda incelenir. Çağrı mektubundan sonra proje onayı için bir yılınız olur. 25 kW’a kadar olan çatı sistemlerinde komisyon beklenmez.",
  },
  {
    question: "Simülatörün sonucu kesin mi?",
    answer:
      "Hayır, ön bilgidir. Gölge, çatının taşıma gücü, bağlantı kapasitesi ve arazi sınıfı ancak yerinde inceleme ve resmî başvuruyla belli olur.",
  },
];

/**
 * Renders the solar plant simulator.
 */
export default function SolarSimulatorPage() {
  return (
    <>
      <JsonLd data={getFaqPageSchema(faqs)} />
      <PageHero
        eyebrow="GES Simülatörü"
        title="Yerinize güneş santrali kurulur mu?"
        description="Çatınızı ya da arazinizi anlatın. Ne kadar güç kurabileceğinizi, yaklaşık yıllık kazancı ve gereken izinleri görün."
        primaryCta={{ href: "#simulator", label: "Başla" }}
        secondaryCta={{
          href: "/hizmetler/ges-danismanlik",
          label: "GES Danışmanlık",
        }}
        accent="accent"
        scene={{ shape: "panel", label: "Güneş paneli görseli" }}
      />
      <section id="simulator" className="scroll-mt-28 pb-16">
        <div className="section-shell space-y-12">
          <SolarSimulator />
          <section className="space-y-6">
            <h2 className="text-3xl font-semibold">Merak edilenler</h2>
            <FaqList items={faqs} />
            <p className="text-sm leading-7 text-slate-600">
              Ayrıntılar için{" "}
              <Link
                href="/blog/cati-ges-saatlik-mahsuplasma"
                className="font-medium text-secondary underline underline-offset-4"
              >
                çatı GES
              </Link>{" "}
              ve{" "}
              <Link
                href="/blog/tarlaya-ges-kurulur-mu"
                className="font-medium text-secondary underline underline-offset-4"
              >
                tarlaya GES
              </Link>{" "}
              yazılarımızı okuyun.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}

import type { BlogCategory, BlogPost } from "@/types";

/**
 * Blog category labels used for filters and badges.
 */
export const blogCategoryLabels: Record<BlogCategory, string> = {
  "ev-sarj": "EV Şarj",
  ges: "GES",
  "teknik-rehber": "Teknik Rehber",
  haberler: "Haberler",
};

/**
 * Placeholder blog content metadata backed by MDX files.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "apartmanlarda-sarj-istasyonu-hukuki-surec",
    title: "Apartmana Şarj Ünitesi Nasıl Kurulur?",
    excerpt:
      "Ruhsat gerekir mi, kaç komşunun onayı lazım, elektrik hangi sayaçtan gelecek? İzinler ve adımlar, yönetmelik maddeleriyle.",
    description:
      "Apartman otoparkına şarj ünitesi kurmak için gereken izinler, kat maliki onayı, sayaç seçenekleri ve 2027’deki 3.000 kWh sınırı.",
    date: "2026-01-29",
    updated: "2027-01-01",
    category: "teknik-rehber",
    readTime: 4,
    coverImage: "/images/blog/blog-apartman-sarj.svg",
    keywords: ["apartmanda şarj istasyonu", "site yönetimi ev şarj", "kat malikleri kararı şarj"],
  },
  {
    slug: "cati-ges-saatlik-mahsuplasma",
    title: "İş Yeri Çatısında GES: Saatlik Hesap",
    excerpt:
      "Mayıs 2026’dan beri güneş üretimi ile tüketim saat saat karşılaştırılıyor. Kim ne kadar etkileniyor, hangi güç doğru?",
    description:
      "Saatlik mahsuplaşma iş yeri çatı GES’lerini nasıl etkiliyor? Konya için 100 kWp örneği, 2027 bedelleri ve doğru gücü seçme adımları.",
    date: "2027-01-01",
    category: "ges",
    readTime: 4,
    coverImage: "/images/blog/blog-mahsuplasma.svg",
    keywords: ["saatlik mahsuplaşma", "çatı ges konya", "iş yeri güneş enerjisi"],
  },
  {
    slug: "tarlaya-ges-kurulur-mu",
    title: "Tarlaya GES Kurulur mu? 2026 Kuralları",
    excerpt:
      "Hangi tarlaya güneş santrali kurulabilir, sulama için GES neden farklı, araziyi almadan önce neye bakmalı?",
    description:
      "Tarlaya güneş santrali kurmak için arazi sınıfı, büyük ova, sulama GES’i, ÇED ve tüketim şartı. Nisan 2026 yönetmeliğine göre.",
    date: "2027-01-01",
    category: "ges",
    readTime: 4,
    coverImage: "/images/blog/blog-tarla-ges.svg",
    keywords: ["tarlaya ges kurulur mu", "marjinal tarım arazisi ges", "tarımsal sulama ges"],
  },
  {
    slug: "ev-icin-dogru-sarj-unitesi-nasil-secilir",
    title: "Evde Araç Şarjı: Hangi Güç, Hangi Priz?",
    excerpt:
      "7,4 kW mı, 11 kW mı, 22 kW mı? Günlük kilometrenize göre süre, fatura etkisi ve elektrikçiye sorulacak altı soru.",
    description:
      "Evde elektrikli araç şarjı için doğru gücü seçin: şarj süreleri, ev tipi prizin sınırı, 2027’deki 3.000 kWh sınırı ve gece tarifesi.",
    date: "2026-03-11",
    updated: "2027-01-01",
    category: "ev-sarj",
    readTime: 4,
    coverImage: "/images/blog/blog-evde-sarj.svg",
    keywords: ["evde elektrikli araç şarjı", "ev şarj ünitesi", "11 kW 22 kW şarj"],
  },
  {
    slug: "turkiyede-elektrikli-arac-sarj-agi-genisliyor",
    title: "Konya’da EV Şarj Ağı Genişliyor",
    excerpt:
      "Konya’da büyüyen şarj ihtiyacı, şehirdeki istasyonların haritası ve yatırım planlarken bakılması gereken başlıklar.",
    description:
      "Konya’daki elektrikli araç şarj istasyonlarını haritada görün; şarj yatırımı planlarken bakılması gereken başlıkları okuyun.",
    date: "2026-03-18",
    category: "haberler",
    readTime: 4,
    coverImage: "/images/blog/blog-ev-ag.svg",
    keywords: ["konya şarj istasyonu", "elektrikli araç", "ev şarj istasyonu"],
  },
  {
    slug: "avmler-icin-ev-sarj-istasyonu-yatirimi",
    title: "AVM'ler İçin EV Şarj İstasyonu Yatırımı",
    excerpt:
      "Alışveriş merkezlerinde şarj istasyonu yatırımı planlarken gelir modeli, otopark sirkülasyonu ve kullanıcı deneyimi nasıl kurgulanmalı?",
    description:
      "AVM projelerinde EV şarj istasyonu yatırımı için doğru kapasite, gelir modeli ve işletme yaklaşımı nasıl belirlenir?",
    date: "2026-02-26",
    category: "ev-sarj",
    readTime: 5,
    coverImage: "/images/blog/blog-avm.svg",
    keywords: ["AVM şarj istasyonu", "ticari şarj yatırımı", "ocpp yönetimi"],
  },
  {
    slug: "ges-kurulumunda-dikkat-edilmesi-gerekenler",
    title: "GES Kurulumunda Kritik Noktalar",
    excerpt:
      "Fizibilite, izin süreçleri, saha koşulları ve uzun vadeli işletme maliyetleri açısından GES projelerinde öncelikler.",
    description:
      "GES kurulumunda fizibilite, lisans, mühendislik ve bakım tarafında dikkat edilmesi gereken başlıkları özetleyen rehber.",
    date: "2026-02-14",
    category: "ges",
    readTime: 7,
    coverImage: "/images/blog/blog-ges.svg",
    keywords: ["ges danışmanlık konya", "güneş enerjisi fizibilite", "çatı ges"],
  },
  {
    slug: "transformator-seciminde-5-kritik-faktor",
    title: "Transformatör Seçiminde 5 Kritik Faktör",
    excerpt:
      "Güç kapasitesi, gerilim seviyesi, kayıp değerleri, saha koşulları ve bakım planı üzerinden doğru trafo seçiminin ipuçları.",
    description:
      "Doğru transformatör seçiminde dikkate alınması gereken 5 kritik teknik faktörü anlaşılır şekilde özetliyoruz.",
    date: "2026-01-17",
    category: "teknik-rehber",
    readTime: 5,
    coverImage: "/images/blog/blog-trafo.svg",
    keywords: ["trafo seçimi", "dağıtım trafosu", "güç trafosu"],
  },
];

/**
 * Returns a post by URL slug.
 */
export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

/**
 * Returns the last revision date, or the publish date for untouched posts.
 */
export function getBlogPostDate(post: BlogPost) {
  return post.updated ?? post.date;
}

/**
 * Returns the latest posts for the home page.
 */
export function getLatestBlogPosts(limit = 3) {
  return [...blogPosts]
    .sort((a, b) => getBlogPostDate(b).localeCompare(getBlogPostDate(a)))
    .slice(0, limit);
}

/**
 * Loads the MDX component associated with a blog post slug.
 */
export async function getBlogPostContent(slug: string) {
  const loaders = {
    "turkiyede-elektrikli-arac-sarj-agi-genisliyor": () =>
      import("@/content/blog/konyada-elektrikli-arac-sarj-agi-genisliyor.mdx"),
    "ev-icin-dogru-sarj-unitesi-nasil-secilir": () =>
      import("@/content/blog/ev-icin-dogru-sarj-unitesi-nasil-secilir.mdx"),
    "avmler-icin-ev-sarj-istasyonu-yatirimi": () =>
      import("@/content/blog/avmler-icin-ev-sarj-istasyonu-yatirimi.mdx"),
    "ges-kurulumunda-dikkat-edilmesi-gerekenler": () =>
      import("@/content/blog/ges-kurulumunda-dikkat-edilmesi-gerekenler.mdx"),
    "apartmanlarda-sarj-istasyonu-hukuki-surec": () =>
      import("@/content/blog/apartmanlarda-sarj-istasyonu-hukuki-surec.mdx"),
    "transformator-seciminde-5-kritik-faktor": () =>
      import("@/content/blog/transformator-seciminde-5-kritik-faktor.mdx"),
    "cati-ges-saatlik-mahsuplasma": () =>
      import("@/content/blog/cati-ges-saatlik-mahsuplasma.mdx"),
    "tarlaya-ges-kurulur-mu": () => import("@/content/blog/tarlaya-ges-kurulur-mu.mdx"),
  } as const;

  const loader = loaders[slug as keyof typeof loaders];
  return loader ? loader() : null;
}

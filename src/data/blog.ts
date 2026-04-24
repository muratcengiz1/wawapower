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
    slug: "konyada-elektrikli-arac-sarj-agi-genisliyor",
    title: "Konya'da Elektrikli Araç Şarj Ağı Genişliyor",
    excerpt:
      "Konya'daki yeni yatırım eğilimleri, ticari noktalar ve konut projelerinde büyüyen EV altyapısı üzerine kısa bir değerlendirme.",
    description:
      "Konya’da büyüyen elektrikli araç şarj ağı, yatırım fırsatları ve yerel altyapı ihtiyaçları hakkında güncel bir değerlendirme.",
    date: "2026-03-18",
    category: "haberler",
    readTime: 4,
    coverImage: "/images/blog/blog-ev-ag.svg",
    keywords: ["konya elektrikli araç", "şarj ağı", "ev şarj istasyonu konya"],
  },
  {
    slug: "ev-icin-dogru-sarj-unitesi-nasil-secilir",
    title: "Ev İçin Doğru Şarj Ünitesi Nasıl Seçilir?",
    excerpt:
      "Konut tipi şarj istasyonu seçiminde güç, faz sayısı, güvenlik ve günlük kullanım senaryolarını nasıl dengelemelisiniz?",
    description:
      "Ev için doğru şarj ünitesi seçerken 7.4 kW, 11 kW ve 22 kW alternatifleri nasıl değerlendirilir? Pratik bir seçim rehberi.",
    date: "2026-03-11",
    category: "ev-sarj",
    readTime: 6,
    coverImage: "/images/blog/blog-ev-secim.svg",
    keywords: ["ev şarj ünitesi", "22 kW şarj", "konut tipi şarj istasyonu"],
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
    title: "GES Kurulumunda Dikkat Edilmesi Gerekenler",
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
    slug: "apartmanlarda-sarj-istasyonu-hukuki-surec",
    title: "Apartmanlarda Şarj İstasyonu: Hukuki Süreç",
    excerpt:
      "Kat malikleri kararı, ortak alan elektrik kullanımı ve ücretlendirme modeli gibi kritik hukuki başlıkları sade dille ele alıyoruz.",
    description:
      "Apartman ve site projelerinde EV şarj istasyonu kurulumu için hukuki süreç, onay mekanizması ve işletme modeli rehberi.",
    date: "2026-01-29",
    category: "teknik-rehber",
    readTime: 8,
    coverImage: "/images/blog/blog-apartman.svg",
    keywords: ["apartmanda şarj istasyonu", "site yönetimi ev şarj", "hukuki süreç"],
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
 * Returns the latest posts for the home page.
 */
export function getLatestBlogPosts(limit = 3) {
  return [...blogPosts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
}

/**
 * Loads the MDX component associated with a blog post slug.
 */
export async function getBlogPostContent(slug: string) {
  const loaders = {
    "konyada-elektrikli-arac-sarj-agi-genisliyor": () =>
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
  } as const;

  const loader = loaders[slug as keyof typeof loaders];
  return loader ? loader() : null;
}

import type { ChargingProductCategory, Product } from "@/types";

/**
 * Human-readable labels for EV charging categories.
 */
export const chargingCategoryLabels: Record<ChargingProductCategory, string> = {
  "bireysel-ac": "AC Bireysel",
  "bireysel-dc": "DC Bireysel",
  "ticari-ac": "AC Ticari",
  "ticari-dc": "DC Ticari",
  mobil: "Mobil",
};

/**
 * Example EV charging products used throughout the marketing site.
 */
export const products: Product[] = [
  {
    id: "bac-001",
    slug: "beny-homebox-7-4kw",
    name: "BENY HomeBox 7.4 kW",
    category: "bireysel-ac",
    brand: "BENY",
    power_kw: 7.4,
    current_a: 32,
    connector_type: "Type2",
    phases: 1,
    price: 18500,
    price_on_request: false,
    features: [
      "Wi-Fi ve mobil uygulama desteği",
      "RFID kullanıcı doğrulaması",
      "IP65 dış mekan koruması",
      "Dinamik yük dengeleme",
    ],
    images: ["/images/products/ev-ac-bireysel.svg"],
    in_stock: true,
    description:
      "Ev kullanımı için geliştirilen kompakt AC şarj istasyonu. Tek fazlı altyapılarda güvenli ve kararlı şarj sunar.",
    meta_title: "BENY HomeBox 7.4 kW | Wawa Power — Konya",
    meta_description:
      "BENY HomeBox 7.4 kW ev tipi AC şarj istasyonu. Konya kurulum, keşif ve fiyat desteği için Wawa Power ile iletişime geçin.",
  },
  {
    id: "bac-002",
    slug: "umay-tech-residence-11kw",
    name: "Umay Tech Residence 11 kW",
    category: "bireysel-ac",
    brand: "Umay Tech",
    power_kw: 11,
    current_a: 16,
    connector_type: "Type2",
    phases: 3,
    price: 23900,
    price_on_request: false,
    features: [
      "Üç fazlı altyapıya tam uyum",
      "Zamanlama ve seans yönetimi",
      "Aşırı akım ve kaçak akım koruması",
      "Yerli teknik servis desteği",
    ],
    images: ["/images/products/ev-ac-bireysel.svg"],
    in_stock: true,
    description:
      "Üç fazlı konutlar için verimli şarj deneyimi sağlayan 11 kW duvar tipi çözüm.",
    meta_title: "Umay Tech Residence 11 kW | Wawa Power — Konya",
    meta_description:
      "Umay Tech Residence 11 kW AC şarj ünitesi ile evinizde hızlı ve güvenli şarj altyapısı kurun. Konya keşif desteği alın.",
  },
  {
    id: "bac-003",
    slug: "piwin-smartwall-22kw",
    name: "PİWİN SmartWall 22 kW",
    category: "bireysel-ac",
    brand: "PİWİN",
    power_kw: 22,
    current_a: 32,
    connector_type: "Type2",
    phases: 3,
    price: 32900,
    price_on_request: false,
    features: [
      "OCPP 1.6 uyumluluğu",
      "Uzaktan erişim ve raporlama",
      "Enerji tüketim takibi",
      "Üç yıl ürün garantisi",
    ],
    images: ["/images/products/ev-ac-bireysel.svg"],
    in_stock: true,
    description:
      "Yüksek hızlı ev tipi AC şarj çözümü. Villa, müstakil konut ve küçük filo uygulamaları için idealdir.",
    meta_title: "PİWİN SmartWall 22 kW | Wawa Power — Konya",
    meta_description:
      "PİWİN SmartWall 22 kW ile evinizde yüksek kapasiteli AC şarj altyapısı kurun. Konya kurulum ve fiyat desteği Wawa Power’da.",
  },
  {
    id: "bdc-001",
    slug: "beny-homefast-30kw",
    name: "BENY HomeFast 30 kW",
    category: "bireysel-dc",
    brand: "BENY",
    power_kw: 30,
    current_a: 63,
    connector_type: "CCS",
    phases: 3,
    price_on_request: true,
    features: [
      "30 kW DC hızlı şarj",
      "7 inç dokunmatik ekran",
      "Akıllı soğutma yönetimi",
      "CCS2 soket desteği",
    ],
    images: ["/images/products/ev-dc-hizli.svg"],
    in_stock: true,
    description:
      "Kısa sürede yüksek menzil ihtiyacı olan kullanıcılar için kompakt DC çözüm.",
    meta_title: "BENY HomeFast 30 kW | Wawa Power — Konya",
    meta_description:
      "BENY HomeFast 30 kW DC hızlı şarj ünitesi ile konut projelerinde yüksek hızlı şarj altyapısı kurun. Teklif isteyin.",
  },
  {
    id: "bdc-002",
    slug: "piwin-quickdc-30kw",
    name: "PİWİN QuickDC 30 kW",
    category: "bireysel-dc",
    brand: "PİWİN",
    power_kw: 30,
    current_a: 63,
    connector_type: "CCS",
    phases: 3,
    price_on_request: true,
    features: [
      "CCS2 ve CHAdeMO opsiyonu",
      "Dış mekan kullanım sınıfı",
      "Akıllı güç paylaşımı",
      "Bulut tabanlı yönetim",
    ],
    images: ["/images/products/ev-dc-hizli.svg"],
    in_stock: false,
    description:
      "Premium konut ve özel garaj projeleri için yüksek performanslı DC hızlı şarj istasyonu.",
    meta_title: "PİWİN QuickDC 30 kW | Wawa Power — Konya",
    meta_description:
      "PİWİN QuickDC 30 kW DC şarj çözümü ile hızlı dolum altyapısı kurun. Konya ve çevre illerde keşif için bize ulaşın.",
  },
  {
    id: "tac-001",
    slug: "beny-business-ac-11kw",
    name: "BENY Business AC 11 kW",
    category: "ticari-ac",
    brand: "BENY",
    power_kw: 11,
    current_a: 16,
    connector_type: "Type2",
    phases: 3,
    price: 44900,
    price_on_request: false,
    features: [
      "OCPP uyumlu ticari yönetim",
      "RFID kart ve kullanıcı tanımı",
      "Otopark ve işyeri senaryolarına uygun",
      "Merkezi raporlama paneli",
    ],
    images: ["/images/products/ev-ac-ticari.svg"],
    in_stock: true,
    description:
      "İşyeri otoparklarında çalışanlar ve ziyaretçiler için güvenilir ticari AC şarj ünitesi.",
    meta_title: "BENY Business AC 11 kW | Wawa Power — Konya",
    meta_description:
      "BENY Business AC 11 kW ile işyeri ve ofis projeleri için ticari şarj altyapısı kurun. Wawa Power’dan teklif alın.",
  },
  {
    id: "tac-002",
    slug: "umay-tech-dual-22kw",
    name: "Umay Tech Dual 22 kW",
    category: "ticari-ac",
    brand: "Umay Tech",
    power_kw: 22,
    current_a: 32,
    connector_type: "Type2",
    phases: 3,
    price_on_request: true,
    features: [
      "Çift soket yapısı",
      "Yük dengeleme destekli mimari",
      "Kurum içi faturalama entegrasyonu",
      "RFID ve mobil erişim",
    ],
    images: ["/images/products/ev-ac-ticari.svg"],
    in_stock: true,
    description:
      "Ofis, restoran ve butik otel otoparklarında iki aracı eş zamanlı şarj edebilen çözüm.",
    meta_title: "Umay Tech Dual 22 kW | Wawa Power — Konya",
    meta_description:
      "Umay Tech Dual 22 kW ticari AC şarj istasyonu ile çift araç şarj kapasitesi sunun. Konya ve çevresinde keşif alın.",
  },
  {
    id: "tac-003",
    slug: "piwin-prohub-2x22kw",
    name: "PİWİN ProHub 2x22 kW",
    category: "ticari-ac",
    brand: "PİWİN",
    power_kw: 44,
    current_a: 32,
    connector_type: "Type2",
    phases: 3,
    price_on_request: true,
    features: [
      "İki bağımsız 22 kW çıkış",
      "Site ve AVM senaryolarına uygun",
      "Abone ve seans yönetimi",
      "Uzaktan yazılım güncellemesi",
    ],
    images: ["/images/products/ev-ac-ticari.svg"],
    in_stock: true,
    description:
      "Site yönetimleri ve alışveriş merkezi projeleri için gelir odaklı ticari şarj çözümü.",
    meta_title: "PİWİN ProHub 2x22 kW | Wawa Power — Konya",
    meta_description:
      "PİWİN ProHub 2x22 kW ticari şarj istasyonu ile iki araç için yüksek verimli altyapı kurun. Teklif isteyin.",
  },
  {
    id: "tdc-001",
    slug: "beny-rapid-60kw",
    name: "BENY Rapid 60 kW",
    category: "ticari-dc",
    brand: "BENY",
    power_kw: 60,
    current_a: 150,
    connector_type: "CCS",
    phases: 3,
    price_on_request: true,
    features: [
      "60 kW ticari DC hızlı şarj",
      "CCS2 + CHAdeMO desteği",
      "Kartlı ödeme altyapısına hazır",
      "Dış saha kullanımına uygun kabin",
    ],
    images: ["/images/products/ev-dc-ticari.svg"],
    in_stock: true,
    description:
      "Akaryakıt istasyonu, yol üstü tesis ve büyük otopark projeleri için hızlı DC çözüm.",
    meta_title: "BENY Rapid 60 kW | Wawa Power — Konya",
    meta_description:
      "BENY Rapid 60 kW ticari DC hızlı şarj istasyonu ile yüksek sirkülasyonlu alanlarda güçlü altyapı kurun.",
  },
  {
    id: "tdc-002",
    slug: "piwin-ultrafast-120kw",
    name: "PİWİN UltraFast 120 kW",
    category: "ticari-dc",
    brand: "PİWİN",
    power_kw: 120,
    current_a: 250,
    connector_type: "CCS",
    phases: 3,
    price_on_request: true,
    features: [
      "120 kW yüksek hızlı DC şarj",
      "Dinamik güç paylaşımı",
      "Kurumsal yönetim paneli",
      "7/24 uzaktan izleme",
    ],
    images: ["/images/products/ev-dc-ticari.svg"],
    in_stock: false,
    description:
      "Uzun yol, filo ve yoğun müşteri trafiğine sahip lokasyonlar için premium hızlı şarj çözümü.",
    meta_title: "PİWİN UltraFast 120 kW | Wawa Power — Konya",
    meta_description:
      "PİWİN UltraFast 120 kW ile yüksek hacimli ticari DC şarj altyapısı kurun. Konya ve çevresi için teklif alın.",
  },
  {
    id: "mob-001",
    slug: "beny-mobilego-7-4kw",
    name: "BENY MobileGo 7.4 kW",
    category: "mobil",
    brand: "BENY",
    power_kw: 7.4,
    current_a: 32,
    connector_type: "Schuko",
    phases: 1,
    price: 12900,
    price_on_request: false,
    features: [
      "Taşınabilir kompakt tasarım",
      "Schuko priz uyumluluğu",
      "Kablo koruma sensörü",
      "Acil durum ve seyahat kullanımı",
    ],
    images: ["/images/products/ev-mobil.svg"],
    in_stock: true,
    description:
      "Seyahatler, yazlıklar ve geçici kurulum ihtiyaçları için pratik mobil şarj çözümü.",
    meta_title: "BENY MobileGo 7.4 kW | Wawa Power — Konya",
    meta_description:
      "BENY MobileGo 7.4 kW taşınabilir şarj cihazı ile farklı lokasyonlarda güvenli enerji erişimi sağlayın.",
  },
  {
    id: "mob-002",
    slug: "umay-mobilepro-22kw",
    name: "Umay MobilePro 22 kW",
    category: "mobil",
    brand: "Umay Tech",
    power_kw: 22,
    current_a: 32,
    connector_type: "Type2",
    phases: 3,
    price_on_request: true,
    features: [
      "Tekerlekli saha tipi gövde",
      "Etkinlik ve filo desteği",
      "Dijital ekran ve oturum takibi",
      "Üç fazlı hızlı mobil kullanım",
    ],
    images: ["/images/products/ev-mobil.svg"],
    in_stock: true,
    description:
      "Fuar, organizasyon, saha operasyonu ve geçici şarj noktaları için profesyonel mobil çözüm.",
    meta_title: "Umay MobilePro 22 kW | Wawa Power — Konya",
    meta_description:
      "Umay MobilePro 22 kW mobil şarj çözümü ile geçici lokasyonlarda yüksek güçlü enerji altyapısı kurun.",
  },
];

/**
 * Returns all available EV charging brands.
 */
export const chargingBrands = Array.from(
  new Set(products.map((product) => product.brand))
);

/**
 * Returns six featured charging products for the home page.
 */
export function getFeaturedProducts() {
  return products.slice(0, 6);
}

/**
 * Resolves a charging product by its URL slug.
 */
export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

/**
 * Returns products for a single charging category.
 */
export function getProductsByCategory(category: ChargingProductCategory) {
  return products.filter((product) => product.category === category);
}

/**
 * Returns products related to the active one by category.
 */
export function getRelatedProducts(activeProduct: Product) {
  return products
    .filter(
      (product) =>
        product.slug !== activeProduct.slug &&
        product.category === activeProduct.category
    )
    .slice(0, 3);
}

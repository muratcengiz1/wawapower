import type { TransformerCategory, TransformerProduct } from "@/types";

/**
 * Human-readable labels for transformer categories.
 */
export const transformerCategoryLabels: Record<TransformerCategory, string> = {
  dagitim: "Dağıtım Trafoları",
  guc: "Güç Trafoları",
};

/**
 * Example transformer catalogue entries used in product listings.
 */
export const transformers: TransformerProduct[] = [
  {
    id: "trf-001",
    slug: "elektra-dagitim-630kva",
    name: "Elektra Dağıtım Trafosu 630 kVA",
    category: "dagitim",
    brand: "Elektra",
    power_kva: 630,
    primary_voltage_kv: "34.5 kV",
    secondary_voltage_v: "400 V",
    cooling_type: "ONAN",
    installation_type: "Harici tip",
    price_on_request: true,
    features: [
      "Bakır sargı seçeneği",
      "Yüksek verimli çekirdek yapısı",
      "Kompakt dış ortam kabini",
      "Dağıtım merkezleri için uygun",
    ],
    images: ["/images/products/transformator-dagitim.svg"],
    in_stock: true,
    description:
      "Orta gerilimden alçak gerilime güvenli enerji dönüşümü sağlayan saha tipi dağıtım trafosu.",
    meta_title: "Elektra 630 kVA Dağıtım Trafosu | Wawa Power — Konya",
    meta_description:
      "Elektra 630 kVA dağıtım trafosu ile ticari tesis ve altyapı projelerinde güvenilir enerji dağıtımı sağlayın.",
  },
  {
    id: "trf-002",
    slug: "astor-dagitim-1000kva",
    name: "Astor Dağıtım Trafosu 1000 kVA",
    category: "dagitim",
    brand: "Astor",
    power_kva: 1000,
    primary_voltage_kv: "34.5 kV",
    secondary_voltage_v: "400 V",
    cooling_type: "ONAN",
    installation_type: "Dahili tip",
    price_on_request: true,
    features: [
      "Yüksek kısa devre dayanımı",
      "Endüstriyel tesislere uygun",
      "Düşük kayıp değerleri",
      "Kompakt pano entegrasyonu",
    ],
    images: ["/images/products/transformator-dagitim.svg"],
    in_stock: true,
    description:
      "Fabrika ve üretim tesislerinde güvenilir dağıtım altyapısı için tercih edilen kompakt çözüm.",
    meta_title: "Astor 1000 kVA Dağıtım Trafosu | Wawa Power — Konya",
    meta_description:
      "Astor 1000 kVA dağıtım trafosu ile endüstriyel tesislerde verimli enerji dağıtımı kurun. Teklif alın.",
  },
  {
    id: "trf-003",
    slug: "beta-dagitim-1600kva",
    name: "Beta Dağıtım Trafosu 1600 kVA",
    category: "dagitim",
    brand: "Beta",
    power_kva: 1600,
    primary_voltage_kv: "34.5 kV",
    secondary_voltage_v: "400 V",
    cooling_type: "ONAN",
    installation_type: "Harici tip",
    price_on_request: true,
    features: [
      "Yüksek yüklenme performansı",
      "Ağır hizmete uygun yapı",
      "Düşük ses seviyesi",
      "Uzun ömürlü tank tasarımı",
    ],
    images: ["/images/products/transformator-dagitim.svg"],
    in_stock: false,
    description:
      "Yoğun enerji ihtiyacı olan tesisler ve hızlı büyüyen kampüs yapıları için güçlü dağıtım çözümü.",
    meta_title: "Beta 1600 kVA Dağıtım Trafosu | Wawa Power — Konya",
    meta_description:
      "Beta 1600 kVA dağıtım trafosu ile ağır hizmet enerji altyapılarını güvenle yönetin. Wawa Power ile iletişime geçin.",
  },
  {
    id: "trf-004",
    slug: "teknotrans-guc-2500kva",
    name: "Teknotrans Güç Trafosu 2500 kVA",
    category: "guc",
    brand: "Teknotrans",
    power_kva: 2500,
    primary_voltage_kv: "154 kV",
    secondary_voltage_v: "34.5 kV",
    cooling_type: "ONAF",
    installation_type: "Harici tip",
    price_on_request: true,
    features: [
      "Yüksek gerilim geçiş çözümü",
      "SCADA entegrasyonu için hazır altyapı",
      "Özel koruma rölesi desteği",
      "Şebeke bağlantılı büyük projelere uygun",
    ],
    images: ["/images/products/transformator-guc.svg"],
    in_stock: true,
    description:
      "Büyük ölçekli enerji projeleri ve üretim tesislerinde güvenilir gerilim dönüşümü sağlayan güç trafosu.",
    meta_title: "Teknotrans 2500 kVA Güç Trafosu | Wawa Power — Konya",
    meta_description:
      "Teknotrans 2500 kVA güç trafosu ile yüksek gerilim projelerinde güçlü ve güvenli altyapı çözümü kurun.",
  },
  {
    id: "trf-005",
    slug: "astor-guc-5000kva",
    name: "Astor Güç Trafosu 5000 kVA",
    category: "guc",
    brand: "Astor",
    power_kva: 5000,
    primary_voltage_kv: "154 kV",
    secondary_voltage_v: "34.5 kV",
    cooling_type: "ONAF",
    installation_type: "Harici tip",
    price_on_request: true,
    features: [
      "Yüksek verim sınıfı",
      "Şalt saha projelerine uygun",
      "Sıcaklık ve yük izleme sensörleri",
      "Özel mühendislik raporlama",
    ],
    images: ["/images/products/transformator-guc.svg"],
    in_stock: true,
    description:
      "GES, sanayi ve özel enerji yatırımlarında yüksek güç gereksinimlerini karşılayan çözüm.",
    meta_title: "Astor 5000 kVA Güç Trafosu | Wawa Power — Konya",
    meta_description:
      "Astor 5000 kVA güç trafosu ile yüksek güçlü enerji yatırımlarında verimli dönüşüm sağlayın. Teklif isteyin.",
  },
  {
    id: "trf-006",
    slug: "elektra-guc-10000kva",
    name: "Elektra Güç Trafosu 10000 kVA",
    category: "guc",
    brand: "Elektra",
    power_kva: 10000,
    primary_voltage_kv: "154 kV",
    secondary_voltage_v: "34.5 kV",
    cooling_type: "ODAF",
    installation_type: "Harici tip",
    price_on_request: true,
    features: [
      "Büyük ölçekli üretim ve iletim projeleri için",
      "Gelişmiş soğutma mimarisi",
      "Uzun ömürlü saha performansı",
      "Özelleştirilebilir test ve kabul süreçleri",
    ],
    images: ["/images/products/transformator-guc.svg"],
    in_stock: false,
    description:
      "Büyük sanayi ve enerji üretim tesislerinin kritik omurgasında kullanılan yüksek kapasiteli güç trafosu.",
    meta_title: "Elektra 10000 kVA Güç Trafosu | Wawa Power — Konya",
    meta_description:
      "Elektra 10000 kVA güç trafosu ile yüksek ölçekli enerji projeleri için güvenilir şebeke altyapısı planlayın.",
  },
];

/**
 * Lists unique transformer brands for filters.
 */
export const transformerBrands = Array.from(
  new Set(transformers.map((product) => product.brand))
);

/**
 * Resolves a transformer product by slug.
 */
export function getTransformerBySlug(slug: string) {
  return transformers.find((product) => product.slug === slug);
}

/**
 * Filters transformer products by category.
 */
export function getTransformersByCategory(category: TransformerCategory) {
  return transformers.filter((product) => product.category === category);
}

/**
 * Returns related transformer products by category.
 */
export function getRelatedTransformers(activeProduct: TransformerProduct) {
  return transformers
    .filter(
      (product) =>
        product.slug !== activeProduct.slug &&
        product.category === activeProduct.category
    )
    .slice(0, 3);
}

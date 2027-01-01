export type ChargingProductCategory =
  | "bireysel-ac"
  | "bireysel-dc"
  | "ticari-ac"
  | "ticari-dc"
  | "mobil";

export type TransformerCategory = "dagitim" | "guc";

export type ConnectorType = "Type2" | "CCS" | "CHAdeMO" | "Schuko";

export type BlogCategory = "ev-sarj" | "ges" | "teknik-rehber" | "haberler";

export type LeadType =
  | "sarj-kurulum"
  | "ges-danismanlik"
  | "site-yoneticileri"
  | "scada"
  | "og-ag-sebekesi"
  | "yeralti-tesisleri"
  | "enerji-nakil-hatlari"
  | "urun-teklifi"
  | "genel";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ChargingProductCategory;
  brand: string;
  power_kw: number;
  current_a: number;
  connector_type: ConnectorType;
  phases: 1 | 3;
  features: string[];
  images: string[];
  datasheet_url?: string;
  in_stock: boolean;
  description: string;
  meta_title: string;
  meta_description: string;
}

export interface TransformerProduct {
  id: string;
  slug: string;
  name: string;
  category: TransformerCategory;
  brand: string;
  power_kva: number;
  primary_voltage_kv: string;
  secondary_voltage_v: string;
  cooling_type: string;
  installation_type: string;
  price?: number;
  price_on_request: boolean;
  features: string[];
  images: string[];
  datasheet_url?: string;
  in_stock: boolean;
  description: string;
  meta_title: string;
  meta_description: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  date: string;
  /** Last content revision; shown instead of `date` when set. */
  updated?: string;
  /** Person who confirmed the technical and legal content. */
  reviewedBy?: string;
  category: BlogCategory;
  readTime: number;
  coverImage: string;
  keywords: string[];
}

export interface ContactFormData {
  adSoyad: string;
  telefon: string;
  whatsapp: boolean;
  eposta: string;
  sehir: string;
  hizmetTuru: LeadType;
  mesaj: string;
  kvkkOnay: boolean;
  urunIlgisi?: string;
  binaTipi?: string;
  daireSayisi?: string;
  parkYeri?: string;
  recaptchaToken?: string;
}

export interface ServiceArea {
  il: string;
  oncelikli: boolean;
  aciklama: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  /** Drawing of what happens in this step. */
  image?: { src: string; alt: string };
}

export interface NavigationItem {
  href: string;
  label: string;
}

export interface NavigationGroup {
  title: string;
  items: NavigationItem[];
}

export interface BreadcrumbItem {
  href?: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail?: string;
}

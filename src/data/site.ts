import type { NavigationItem, ServiceArea, StatItem } from "@/types";

/**
 * Shared brand and contact configuration for the site shell.
 */
export const siteConfig = {
  name: "Wawa Power",
  shortName: "Wawa Power",
  url: "https://wawapower.com",
  description:
    "Konya ve çevre illerde elektrikli araç şarj istasyonu kurulumu, GES danışmanlığı ve enerji ekipmanları çözümleri sunan Wawa Power.",
  phoneDisplay: "0 (555) 123 45 67",
  phoneRaw: "+905551234567",
  whatsappUrl: "https://wa.me/905551234567",
  email: "info@wawapower.com",
  addressLine: "Konya, Türkiye",
  provinces: ["Konya", "Karaman", "Aksaray", "Niğde", "Kayseri"],
};

/**
 * Desktop and mobile navigation links used in the header and footer.
 */
export const mainNavigation: NavigationItem[] = [
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/blog", label: "Blog" },
  { href: "/iletisim", label: "İletişim" },
];

/**
 * Charging product menu items shown in navigation dropdowns.
 */
export const chargingNavigation: NavigationItem[] = [
  { href: "/urunler/sarj-istasyonlari/bireysel-ac", label: "AC Bireysel" },
  { href: "/urunler/sarj-istasyonlari/bireysel-dc", label: "DC Bireysel" },
  { href: "/urunler/sarj-istasyonlari/ticari-ac", label: "AC Ticari" },
  { href: "/urunler/sarj-istasyonlari/ticari-dc", label: "DC Ticari" },
  { href: "/urunler/sarj-istasyonlari/mobil", label: "Mobil" },
  { href: "/urunler/transformatorler", label: "Transformatörler" },
];

/**
 * Service menu items shown in navigation dropdowns.
 */
export const serviceNavigation: NavigationItem[] = [
  {
    href: "/hizmetler/sarj-istasyonu-kurulum",
    label: "Şarj İstasyonu Kurulumu",
  },
  { href: "/hizmetler/ges-danismanlik", label: "GES Danışmanlık" },
  {
    href: "/hizmetler/site-yoneticileri-icin",
    label: "Site Yöneticileri İçin",
  },
];

/**
 * Footer quick links grouped by subject.
 */
export const footerGroups = [
  {
    title: "Şirket",
    links: [
      { href: "/hakkimizda", label: "Hakkımızda" },
      { href: "/blog", label: "Blog" },
      { href: "/iletisim", label: "İletişim" },
    ],
  },
  {
    title: "Ürünler",
    links: chargingNavigation,
  },
  {
    title: "Hizmetler",
    links: serviceNavigation,
  },
  {
    title: "İletişim",
    links: [
      { href: `tel:${siteConfig.phoneRaw}`, label: siteConfig.phoneDisplay },
      { href: `mailto:${siteConfig.email}`, label: siteConfig.email },
      { href: "/iletisim", label: "Konya, Türkiye" },
    ],
  },
];

/**
 * Provinces served by the field team.
 */
export const serviceAreas: ServiceArea[] = [
  {
    il: "Konya",
    oncelikli: true,
    aciklama: "Merkez ofis, keşif ve devreye alma ekipleri aynı gün sahada.",
  },
  {
    il: "Karaman",
    oncelikli: true,
    aciklama: "Ticari şarj ve site projelerinde düzenli saha desteği.",
  },
  {
    il: "Aksaray",
    oncelikli: true,
    aciklama: "Kurulum, bakım ve ürün tedarik süreçlerinde hızlı erişim.",
  },
  {
    il: "Niğde",
    oncelikli: false,
    aciklama: "GES fizibilite ve çok noktalı EV şarj projeleri için aktif saha.",
  },
  {
    il: "Kayseri",
    oncelikli: false,
    aciklama: "Kurumsal şarj altyapısı ve trafo çözümleri için proje desteği.",
  },
];

/**
 * Home page statistics used in hero and references sections.
 */
export const referenceStats: StatItem[] = [
  { value: "50+", label: "Tamamlanan Kurulum" },
  { value: "5 İl", label: "Aktif Hizmet Ağı" },
  { value: "3 MW+", label: "GES Kapasitesi" },
  { value: "7/24", label: "Teknik Destek" },
];

/**
 * Social links displayed in the footer.
 */
export const socialLinks = [
  { href: "https://www.instagram.com", label: "Instagram" },
  { href: "https://www.linkedin.com", label: "LinkedIn" },
  { href: "https://www.facebook.com", label: "Facebook" },
];

import type { NavigationGroup, NavigationItem, ServiceArea, StatItem } from "@/types";

/**
 * Shared brand and contact configuration for the site shell.
 */
export const siteConfig = {
  name: "Wawa Power",
  shortName: "Wawa Power",
  url: "https://wawapower.com",
  tagline: "Enerji Danışmanlık Mühendislik Teknoloji",
  description:
    "Elektrikli Araç Şarj İstasyonları, Yenilenebilir Enerji Santralleri, SCADA Yapım İşleri, OG-AG Elektrik Şebekesi, Yeraltı Tesisleri ve Enerji Nakil Hatlarının projelendirilmesi, tesis edilmesi ve danışmanlığı üzerine faaliyet göstermektedir.",
  seoDescription:
    "Konya merkezli Wawa Power; EV şarj istasyonu kurulumu, GES danışmanlığı, SCADA, OG-AG şebeke ve enerji nakil hattı projeleri sunar.",
  phoneDisplay: "+90 533 499 81 50",
  phoneRaw: "+905334998150",
  whatsappUrl: "https://wa.me/905334998150",
  email: "info@wawapower.com",
  secondaryEmail: "mzc@wawapower.com",
  emails: ["info@wawapower.com", "mzc@wawapower.com"],
  addressLine:
    "Büsan Özel OSB Fevzi Çakmak Mah. Medcezir Cad. KTM B Blok No:8 Daire:125 Karatay / Konya",
  streetAddress:
    "Büsan Özel OSB Fevzi Çakmak Mah. Medcezir Cad. KTM B Blok No:8 Daire:125",
  addressLocality: "Karatay",
  addressRegion: "Konya",
  addressCountry: "TR",
  logoPath: "/images/logo-wawapower.svg",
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
  { href: "/hizmetler/scada-yapim-isleri", label: "SCADA Yapım İşleri" },
  {
    href: "/hizmetler/og-ag-elektrik-sebekesi",
    label: "OG-AG Elektrik Şebekesi",
  },
  { href: "/hizmetler/yeralti-tesisleri", label: "Yeraltı Tesisleri" },
  {
    href: "/hizmetler/enerji-nakil-hatlari",
    label: "Enerji Nakil Hatları",
  },
];

/**
 * Service navigation grouped by business segment for the mega menu.
 */
export const serviceNavigationGroups: NavigationGroup[] = [
  {
    title: "Elektrikli Şarj İstasyonu İşleri",
    items: [
      {
        href: "/hizmetler/sarj-istasyonu-kurulum",
        label: "Şarj İstasyonu Kurulumu",
      },
      {
        href: "/hizmetler/site-yoneticileri-icin",
        label: "Site Yöneticileri İçin",
      },
    ],
  },
  {
    title: "Elektrik İşleri",
    items: [
      { href: "/hizmetler/ges-danismanlik", label: "GES Danışmanlık" },
      {
        href: "/hizmetler/og-ag-elektrik-sebekesi",
        label: "OG-AG Elektrik Şebekesi",
      },
      { href: "/hizmetler/scada-yapim-isleri", label: "SCADA Yapım İşleri" },
    ],
  },
  {
    title: "Saha & Müteahhitlik Projeleri",
    items: [
      { href: "/hizmetler/yeralti-tesisleri", label: "Yeraltı Tesisleri" },
      {
        href: "/hizmetler/enerji-nakil-hatlari",
        label: "Enerji Nakil Hatları",
      },
    ],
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
];

/**
 * Provinces served by the field team.
 */
export const serviceAreas: ServiceArea[] = [
  {
    il: "Konya",
    oncelikli: true,
    aciklama:
      "Merkez ofis, keşif ve saha koordinasyonu ile aynı gün planlama esnekliği.",
  },
  {
    il: "Karaman",
    oncelikli: true,
    aciklama:
      "Şarj altyapısı, enerji danışmanlığı ve OG-AG proje desteği için aktif saha erişimi.",
  },
  {
    il: "Aksaray",
    oncelikli: true,
    aciklama:
      "Kurulum, bakım ve projelendirme süreçlerinde hızlı erişim sağlanan hizmet bölgesi.",
  },
  {
    il: "Niğde",
    oncelikli: false,
    aciklama:
      "GES fizibilite, enerji nakil hattı ve saha uygulama projelerinde hizmet verilmektedir.",
  },
  {
    il: "Kayseri",
    oncelikli: false,
    aciklama:
      "Kurumsal enerji altyapısı, trafo ve şebeke projeleri için proje bazlı destek sunulmaktadır.",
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
 * Social links displayed in the footer and contact page.
 */
export const socialLinks = [
  {
    href: "https://www.instagram.com/wawa.power/",
    label: "Instagram",
  },
  {
    href: "https://tr.linkedin.com/company/wawa-power",
    label: "LinkedIn",
  },
];

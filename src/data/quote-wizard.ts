export type QuoteProjectType =
  | "home"
  | "site-avm"
  | "factory"
  | "ges"
  | "scada-ogag"
  | "field";

export interface QuoteProjectOption {
  id: QuoteProjectType;
  label: string;
  title: string;
  description: string;
  servicePath: string;
}

/**
 * Project types shown in the smart quote wizard.
 */
export const quoteProjectOptions: QuoteProjectOption[] = [
  {
    id: "home",
    label: "Ev",
    title: "Bireysel EV şarj",
    description: "Müstakil ev, villa veya kişisel park alanı için şarj kurulumu.",
    servicePath: "/hizmetler/sarj-istasyonu-kurulum",
  },
  {
    id: "site-avm",
    label: "Site / AVM",
    title: "Çok kullanıcılı şarj altyapısı",
    description: "Apartman, site, AVM ve otopark yönetimleri için gelir odaklı çözüm.",
    servicePath: "/hizmetler/site-yoneticileri-icin",
  },
  {
    id: "factory",
    label: "Fabrika",
    title: "Ticari enerji altyapısı",
    description: "İşyeri, fabrika, depo ve filo otoparkları için OG-AG destekli kurulum.",
    servicePath: "/hizmetler/og-ag-elektrik-sebekesi",
  },
  {
    id: "ges",
    label: "GES",
    title: "GES ön fizibilite",
    description: "Çatı veya arazi GES yatırımı için kapasite ve tasarruf senaryosu.",
    servicePath: "/hizmetler/ges-danismanlik",
  },
  {
    id: "scada-ogag",
    label: "SCADA / OG-AG",
    title: "İzleme, otomasyon ve şebeke",
    description: "SCADA, pano, trafo, OG-AG ve saha otomasyonu ihtiyaçları.",
    servicePath: "/hizmetler/scada-yapim-isleri",
  },
  {
    id: "field",
    label: "Saha Projesi",
    title: "Yeraltı tesisleri ve ENH",
    description: "Kablo güzergahı, yeraltı tesisleri ve enerji nakil hattı projeleri.",
    servicePath: "/hizmetler/enerji-nakil-hatlari",
  },
];

/**
 * Cities covered by Wawa Power's field team.
 */
export const quoteWizardCities = ["Konya", "Karaman", "Aksaray", "Niğde", "Kayseri"];

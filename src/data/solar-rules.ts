/**
 * Prices, fees and limits behind the GES simulator. Everything here comes from an official text and
 * has to be checked when a new tariff or fee decision is published.
 */
export const RULES_CHECKED_ON = "2027-01-01";
export const TARIFF_DATE = "2026-04-04";

/** National tariff in TL per kWh, taxes excluded. */
export const TARIFF = {
  sanayi: {
    AG: { energy: 2.985253, distribution: 1.829503 },
    OG: { energy: 2.909687, distribution: 1.182457 },
  },
  isyeri: {
    AG: {
      lowEnergy: 2.873087,
      energy: 3.454688,
      distribution: 2.479368,
      lowDaily: 30,
    },
    OG: { energy: 3.262024, distribution: 2.081065 },
  },
  mesken: {
    lowEnergy: 0.494065,
    energy: 1.895808,
    distribution: 2.4249,
    lowDaily: 8,
  },
  sulama: {
    AG: { energy: 2.333838, distribution: 2.037247 },
    OG: { energy: 2.437156, distribution: 1.710785 },
  },
};

/** Paid to the grid operator for every kWh a new unlicensed plant feeds in, TL. */
export const PRODUCER_DISTRIBUTION = 0.656;

/** Above this yearly consumption the energy price follows the market, kWh. */
export const HIGH_CONSUMPTION = { mesken: 3000, isyeri: 15000 };

/** Roof or land area that 1 kWp needs, including walkways and the gaps between rows, m². */
export const AREA_PER_KW = { roof: 5, flatRoof: 8, land: 13 };

/** An irrigation plant may cover at most this share of the irrigated land. */
export const IRRIGATION_AREA_SHARE = 0.015;

interface FeeRow {
  /** Upper edge of the power band in kW, included. */
  upTo: number;
  amount: number;
}

const applicationFees: FeeRow[] = [
  { upTo: 50, amount: 0 },
  { upTo: 250, amount: 4304 },
  { upTo: 5000, amount: 8610 },
  { upTo: Infinity, amount: 17220 },
];
/** Supplier and grid operator together. */
const yearlyFees: FeeRow[] = [
  { upTo: 50, amount: 0 },
  { upTo: 250, amount: 8610 + 12039 },
  { upTo: 5000, amount: 17220 + 24077 },
  { upTo: Infinity, amount: 34438 + 48151 },
];
const projectFees: FeeRow[] = [
  { upTo: 50, amount: 0 },
  { upTo: 100, amount: 2811 },
  { upTo: 300, amount: 9002 },
  { upTo: 500, amount: 24407 },
  { upTo: 700, amount: 38850 },
  { upTo: Infinity, amount: 59877 },
];
const acceptanceFees: FeeRow[] = [
  { upTo: 50, amount: 0 },
  { upTo: 100, amount: 5350 },
  { upTo: 300, amount: 15771 },
  { upTo: 500, amount: 33924 },
  { upTo: 700, amount: 39547 },
  { upTo: Infinity, amount: 64982 },
];

const pick = (rows: FeeRow[], power: number) =>
  rows.find(({ upTo }) => power <= upTo)?.amount ?? 0;

/** Official 2027 fees for an unlicensed solar plant of the given power, TL. */
export function getOfficialFees(power: number) {
  const aboveMegawatt = Math.max(0, power - 1000);

  return {
    application: pick(applicationFees, power),
    project: pick(projectFees, power) + aboveMegawatt * 70.4,
    acceptance: pick(acceptanceFees, power) + aboveMegawatt * 76.7,
    yearly: pick(yearlyFees, power),
  };
}

export const SOLAR_SOURCES = {
  lisanssiz: {
    label: "Lisanssız Elektrik Üretim Yönetmeliği",
    href: "https://www.mevzuat.gov.tr/File/GeneratePdf?mevzuatNo=31502&mevzuatTur=KurumVeKurulusYonetmeligi&mevzuatTertip=5",
    detail: "Güç sınırı, başvuru, mahsuplaşma ve fazla elektriğin satışı",
  },
  bedel: {
    label: "EPDK kararları 15217-5, 6, 7, 9 ve 12, 31 Aralık 2026",
    href: "https://www.resmigazete.gov.tr/eskiler/2026/12/20261231-25.pdf",
    detail: "2027 başvuru, proje onayı, kabul ve yıllık işletim bedelleri",
  },
  sinir: {
    label: "EPDK’nın 15005 sayılı kararı, 31 Ekim 2026",
    href: "https://www.resmigazete.gov.tr/eskiler/2026/10/20261031-9.pdf",
    detail:
      "Evler için 3.000 kWh, iş yerleri için 15.000 kWh yıllık tüketim sınırı",
  },
  tarife: {
    label: "Meram EDAŞ tarife tabloları",
    href: "https://www.meramedas.com.tr/tr/epdk-kurul-kararlari-ulusal-tarifeler.html",
    detail: "4 Nisan 2026’dan beri geçerli enerji ve dağıtım bedelleri",
  },
  imar: {
    label: "Planlı Alanlar İmar Yönetmeliği",
    href: "https://www.mevzuat.gov.tr/File/GeneratePdf?mevzuatNo=23722&mevzuatTur=KurumVeKurulusYonetmeligi&mevzuatTertip=5",
    detail:
      "Madde 59: çatı sistemlerinde ruhsat muafiyeti, kat maliklerinin izni",
  },
  vergi: {
    label: "Gelir Vergisi Kanunu",
    href: "https://www.mevzuat.gov.tr/mevzuatmetin/1.4.193.pdf",
    detail: "Madde 9: konutlarda 50 kW’a kadar esnaf muaflığı",
  },
  tarim: {
    label:
      "Tarım Arazilerinin Korunması ve Kullanılması Hakkında Yönetmelik, 4 Nisan 2026",
    href: "https://www.resmigazete.gov.tr/eskiler/2026/04/20260404-2.htm",
    detail: "Madde 4, 6, 7, 14 ve 15; sulama için ek 1 ve ek 15",
  },
  ced: {
    label: "ÇED Yönetmeliği değişikliği, 5 Mart 2026",
    href: "https://www.resmigazete.gov.tr/eskiler/2026/03/20260305-3.htm",
    detail: "Arazi tipi güneş santralleri için 7,5 ve 25 hektar eşikleri",
  },
} as const;

export type SolarSource = keyof typeof SOLAR_SOURCES;

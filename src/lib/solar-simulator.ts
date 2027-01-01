import {
  AREA_PER_KW,
  HIGH_CONSUMPTION,
  IRRIGATION_AREA_SHARE,
  PRODUCER_DISTRIBUTION,
  TARIFF,
  getOfficialFees,
} from "@/data/solar-rules";

export type Place =
  "ev" | "apartman" | "isyeri" | "sanayi" | "sulama" | "arazi";
export type Direction = "d" | "gd" | "g" | "gb" | "b";
export type Roof = "egimli" | "azEgimli" | "duz";
export type Schedule = "gunduz5" | "gunduz6" | "uzun" | "surekli" | "okul";
export type Pumping = "gunduz" | "surekli" | "gece";
export type Consumer = "sanayi" | "isyeri" | "ev" | "yok";
export type LandClass = "bilinmiyor" | "kuruMarjinal" | "diger" | "tarimDisi";
export type YesNoUnknown = "evet" | "hayir" | "bilinmiyor";

export interface SolarAnswers {
  place: Place;
  province: string;
  /** Free roof area in m². */
  roofArea: number | null;
  roof: Roof;
  direction: Direction;
  /** Average month; for irrigation an average month of the season. */
  monthlyKwh: number | null;
  contractKw: number | null;
  voltage: "AG" | "OG";
  schedule: Schedule;
  /** Energy and distribution price on the visitor's own bill, TL per kWh. */
  unitPrice: number | null;
  tenant: boolean;
  /** Apartment buildings: shared areas only, or every flat. */
  flatsIncluded: boolean;
  flats: number | null;
  landDekar: number | null;
  landClass: LandClass;
  greatPlain: YesNoUnknown;
  consumer: Consumer;
  irrigatedDekar: number | null;
  pressurised: boolean;
  irrigationLand: "degerli" | "marjinal" | "bilinmiyor";
  ownsTwentyHectares: boolean;
  seasonMonths: 4 | 5 | 6 | 7;
  pumping: Pumping;
}

/** 12 months x 3 kinds of day (cloudy, average, clear) x 24 hours, Wh per kWp. */
export type SolarTable = number[][][];
export type ProvinceTables = Record<string, SolarTable>;

export interface MonthResult {
  production: number;
  consumption: number;
  /** Production set against consumption in the same hour, or in the same month for homes. */
  matched: number;
}

export interface DayHour {
  production: number;
  used: number;
  consumption: number;
}

export interface SolarResult {
  power: number;
  production: number;
  consumption: number;
  matched: number;
  surplus: number;
  /** Surplus that nobody pays for. */
  unpaid: number;
  months: MonthResult[];
  benefit: { low: number; high: number };
  fees: ReturnType<typeof getOfficialFees>;
}

const MONTH_DAYS = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const SEASONS: Record<
  SolarAnswers["seasonMonths"],
  [first: number, last: number]
> = {
  4: [5, 8],
  5: [4, 8],
  6: [3, 8],
  7: [3, 9],
};
/** Share of the production a business should use in the same hour, for the suggested power. */
const TARGET_MATCH = 0.7;

const sum = (values: number[]) =>
  values.reduce((total, value) => total + value, 0);

/** Homes and apartment buildings are settled month by month, everyone else hour by hour. */
export function isMonthlyNetting({ place, consumer }: SolarAnswers) {
  return (
    place === "ev" ||
    place === "apartman" ||
    (place === "arazi" && consumer === "ev")
  );
}

/** Which tariff group the consumption belongs to. */
function getGroup(
  answers: SolarAnswers,
): "mesken" | "isyeri" | "sanayi" | "sulama" {
  if (isMonthlyNetting(answers)) return "mesken";
  if (answers.place === "sulama") return "sulama";
  if (answers.place === "arazi")
    return answers.consumer === "sanayi" ? "sanayi" : "isyeri";

  return answers.place === "sanayi" ? "sanayi" : "isyeri";
}

/** Relative consumption in one hour. Weekday 0 is Monday. */
function getLoad(
  answers: SolarAnswers,
  month: number,
  weekday: number,
  hour: number,
) {
  const group = getGroup(answers);
  if (group === "mesken") {
    return hour < 7 ? 0.6 : hour < 17 ? 0.8 : hour < 23 ? 1.8 : 1;
  }
  if (group === "sulama") {
    const [first, last] = SEASONS[answers.seasonMonths];
    if (month < first || month > last) return 0;
    const isDay = hour >= 7 && hour < 19;
    return answers.pumping === "surekli" ||
      isDay === (answers.pumping === "gunduz")
      ? 1
      : 0;
  }
  switch (answers.schedule) {
    case "gunduz5":
      return weekday < 5 && hour >= 8 && hour < 18 ? 1 : 0.1;
    case "gunduz6":
      return weekday < 6 && hour >= 8 && hour < 18 ? 1 : 0.1;
    case "uzun":
      return hour >= 10 && hour < 22 ? 1 : 0.15;
    case "okul":
      return (
        (weekday < 5 && hour >= 8 && hour < 16 ? 1 : 0.08) *
        (month === 6 || month === 7 ? 0.15 : 1)
      );
    default:
      return 1;
  }
}

export function getYearlyConsumption(answers: SolarAnswers) {
  const monthly = answers.monthlyKwh ?? 0;
  if (answers.place === "sulama") return monthly * answers.seasonMonths;
  const flats =
    answers.place === "apartman" && answers.flatsIncluded
      ? (answers.flats ?? 0)
      : 1;

  return monthly * 12 * flats;
}

/** Hourly consumption in kWh: month, weekday, hour. */
function getLoads(answers: SolarAnswers) {
  const shape = MONTH_DAYS.map((_, month) =>
    Array.from({ length: 7 }, (_, weekday) =>
      Array.from({ length: 24 }, (_, hour) =>
        getLoad(answers, month, weekday, hour),
      ),
    ),
  );
  const total = sum(
    shape.map((week, month) => (sum(week.flat()) * MONTH_DAYS[month]) / 7),
  );
  const scale = total ? getYearlyConsumption(answers) / total : 0;

  return shape.map((week) =>
    week.map((day) => day.map((value) => value * scale)),
  );
}

/** Name of the solar table that fits the roof. Flat roofs and land face south. */
export function getTableName({ place, roof, direction }: SolarAnswers) {
  if (place === "sulama" || place === "arazi") return "g30";
  if (roof === "duz") return "g10";

  return `${direction}${roof === "egimli" ? 30 : 10}`;
}

export function getYearlyYield(table: SolarTable) {
  return (
    sum(
      table.map((days, month) => (MONTH_DAYS[month] * sum(days.flat())) / 3),
    ) / 1000
  );
}

/** Production and hour by hour matching of every month, before any money. */
function getEnergy(table: SolarTable, loads: number[][][], power: number) {
  return table.map((days, month) => {
    const weight = MONTH_DAYS[month] / 21;
    let hourly = 0;
    for (const sun of days) {
      for (const load of loads[month]) {
        for (let hour = 0; hour < 24; hour++) {
          hourly += Math.min((sun[hour] * power) / 1000, load[hour]) * weight;
        }
      }
    }
    return {
      production: (sum(days.flat()) * power * MONTH_DAYS[month]) / 3000,
      consumption: (sum(loads[month].flat()) * MONTH_DAYS[month]) / 7,
      hourly,
    };
  });
}

export interface PowerLimits {
  /** Power that fits on the roof or the land, kW. */
  area: number | null;
  /** Power the grid contract allows, kW. */
  contract: number | null;
  max: number;
  boundBy: "alan" | "sozlesme";
  /** Times the contract power may be installed. */
  factor: 1 | 2;
}

export function getPowerStep(power: number) {
  return power < 10 ? 0.5 : power < 100 ? 1 : power < 1000 ? 5 : 50;
}

const roundDown = (power: number) => {
  const step = getPowerStep(power);
  return Math.floor(power / step + 1e-9) * step;
};

export function getLimits(answers: SolarAnswers): PowerLimits {
  const { place, roof, roofArea, landDekar, irrigatedDekar, contractKw } =
    answers;
  const area =
    place === "arazi"
      ? ((landDekar ?? 0) * 1000) / AREA_PER_KW.land
      : place === "sulama"
        ? ((irrigatedDekar ?? 0) * 1000 * IRRIGATION_AREA_SHARE) /
          AREA_PER_KW.land
        : (roofArea ?? 0) /
          (roof === "duz" ? AREA_PER_KW.flatRoof : AREA_PER_KW.roof);
  // An irrigation plant on farmland is limited to the contract power itself (article 11/4).
  const factor = getGroup(answers) === "sanayi" ? 2 : 1;
  const contract = contractKw ? contractKw * factor : null;
  const max = contract ? Math.min(area, contract) : area;

  return {
    area: area > 0 ? roundDown(area) : null,
    contract,
    max: roundDown(max),
    boundBy: contract && contract < area ? "sozlesme" : "alan",
    factor,
  };
}

/** Energy bill of a home for one month without distribution and taxes, TL. */
function getHomeEnergyBill(monthlyKwh: number, month: number) {
  const { lowEnergy, energy, lowDaily } = TARIFF.mesken;
  const low = Math.min(monthlyKwh, lowDaily * MONTH_DAYS[month]);

  return low * lowEnergy + (monthlyKwh - low) * energy;
}

function getBenefit(
  answers: SolarAnswers,
  months: (MonthResult & { hourly: number })[],
  paidShare: number,
) {
  const group = getGroup(answers);
  const yearly = getYearlyConsumption(answers);
  const surplus = months.map(
    ({ production, matched }) => (production - matched) * paidShare,
  );
  const matched = sum(months.map((month) => month.matched));
  const isElsewhere = answers.place === "arazi";

  if (group === "mesken") {
    const homes =
      answers.place === "apartman" && answers.flatsIncluded
        ? (answers.flats ?? 1)
        : 1;
    const { energy, distribution } = TARIFF.mesken;
    const saved =
      yearly / homes > HIGH_CONSUMPTION.mesken
        ? matched * energy
        : sum(
            months.map(
              (month, index) =>
                homes *
                (getHomeEnergyBill(month.consumption / homes, index) -
                  getHomeEnergyBill(
                    (month.consumption - month.matched) / homes,
                    index,
                  )),
            ),
          );
    const sold = sum(surplus) * (energy - PRODUCER_DISTRIBUTION);
    const sameHour = sum(months.map(({ hourly }) => hourly));

    return {
      low:
        saved +
        sold +
        (isElsewhere
          ? -matched * PRODUCER_DISTRIBUTION
          : sameHour * distribution),
      high: saved + sold + matched * distribution,
    };
  }

  if (group === "isyeri" && answers.voltage === "AG") {
    const { lowEnergy, energy, distribution, lowDaily } = TARIFF.isyeri.AG;
    const sold = sum(
      surplus.map((kwh, month) => {
        const low = Math.min(kwh, lowDaily * MONTH_DAYS[month]);
        return (
          low * lowEnergy + (kwh - low) * energy - kwh * PRODUCER_DISTRIBUTION
        );
      }),
    );
    const price = yearly > HIGH_CONSUMPTION.isyeri ? energy : lowEnergy;

    return addSavings(answers, matched, sold, price, distribution);
  }

  const { energy, distribution } = TARIFF[group][answers.voltage];

  return addSavings(
    answers,
    matched,
    sum(surplus) * (energy - PRODUCER_DISTRIBUTION),
    energy,
    distribution,
  );
}

function addSavings(
  { place, unitPrice }: SolarAnswers,
  matched: number,
  sold: number,
  energy: number,
  distribution: number,
) {
  if (place === "arazi") {
    // The plant stands elsewhere, so it is not settled whether distribution is saved as well.
    return {
      low: matched * (energy - PRODUCER_DISTRIBUTION) + sold,
      high: matched * (energy + distribution) + sold,
    };
  }
  const total = matched * (unitPrice ?? energy + distribution) + sold;

  return { low: total, high: total };
}

/** Yearly result for one power. */
export function simulate(
  answers: SolarAnswers,
  table: SolarTable,
  power: number,
): SolarResult {
  const isMonthly = isMonthlyNetting(answers);
  const months = getEnergy(table, getLoads(answers), power).map((month) => ({
    ...month,
    matched: isMonthly
      ? Math.min(month.production, month.consumption)
      : month.hourly,
  }));
  const production = sum(months.map((month) => month.production));
  const consumption = sum(months.map((month) => month.consumption));
  const matched = sum(months.map((month) => month.matched));
  const surplus = production - matched;
  const unpaid =
    answers.place === "sulama"
      ? surplus
      : isMonthly
        ? 0
        : Math.min(surplus, Math.max(0, production - 2 * consumption));

  return {
    power,
    production,
    consumption,
    matched,
    surplus,
    unpaid,
    months: months.map(({ production, consumption, matched }) => ({
      production,
      consumption,
      matched,
    })),
    benefit: getBenefit(
      answers,
      months,
      surplus > 0 ? 1 - unpaid / surplus : 0,
    ),
    fees: getOfficialFees(power),
  };
}

/** Powers above which the yearly operating fee jumps, kW. */
const FEE_EDGES = [250, 50];

/** Starting point for the power slider. */
export function getSuggestedPower(answers: SolarAnswers, table: SolarTable) {
  const power = getBalancedPower(answers, table);
  const net = (kw: number) => {
    const { benefit, fees } = simulate(answers, table, kw);
    return benefit.low - fees.yearly;
  };
  const edge = FEE_EDGES.find((kw) => kw < power);

  // Staying at the edge is better when the extra panels do not even pay the extra fee.
  return edge && net(edge) >= net(power) ? edge : power;
}

function getBalancedPower(answers: SolarAnswers, table: SolarTable) {
  const { max } = getLimits(answers);
  const consumption = getYearlyConsumption(answers);
  if (max <= 0 || consumption <= 0) return 0;

  const balanced = consumption / getYearlyYield(table);
  if (isMonthlyNetting(answers)) {
    const step = getPowerStep(balanced);
    return Math.min(max, Math.max(step, Math.round(balanced / step) * step));
  }

  const loads = getLoads(answers);
  const matchesEnough = (power: number) => {
    // Months without any consumption say nothing about the right size of an irrigation plant.
    const active = getEnergy(table, loads, power).filter(
      (month) => month.consumption > 0,
    );
    return (
      sum(active.map(({ hourly }) => hourly)) >=
      TARGET_MATCH * sum(active.map(({ production }) => production))
    );
  };
  let [low, high] = [0, Math.min(max, balanced * 2)];
  if (matchesEnough(high)) return roundDown(high);
  for (let round = 0; round < 20; round++) {
    const middle = (low + high) / 2;
    if (matchesEnough(middle)) low = middle;
    else high = middle;
  }

  return roundDown(low);
}

/** An average working day of one month, hour by hour in kWh. */
export function getWorkday(
  answers: SolarAnswers,
  table: SolarTable,
  power: number,
  month: number,
): DayHour[] {
  const load = getLoads(answers)[month][1];

  return load.map((consumption, hour) => {
    const produced = table[month].map((day) => (day[hour] * power) / 1000);
    return {
      production: sum(produced) / produced.length,
      used:
        sum(produced.map((value) => Math.min(value, consumption))) /
        produced.length,
      consumption,
    };
  });
}

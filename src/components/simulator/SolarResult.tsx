"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import {
  CircleAlert,
  CircleCheck,
  CircleX,
  Info,
  type LucideIcon,
} from "lucide-react";

import {
  ArticleSources,
  ArticleTable,
} from "@/components/shared/ArticleBlocks";
import {
  EnergyBarChart,
  EnergyBarLegend,
  HOUR_TICKS,
  formatHourSpan,
} from "@/components/shared/EnergyBarChart";
import {
  NumberField,
  SelectField,
  buttonClass,
} from "@/components/simulator/fields";
import {
  AREA_PER_KW,
  HIGH_CONSUMPTION,
  RULES_CHECKED_ON,
  SOLAR_SOURCES,
  TARIFF_DATE,
  type SolarSource,
} from "@/data/solar-rules";
import {
  getChecks,
  getSteps,
  type CheckLevel,
  type SolarCheck,
} from "@/lib/solar-eligibility";
import { formatEstimate, formatNumber } from "@/lib/solar-format";
import {
  getLimits,
  getPowerStep,
  getSuggestedPower,
  getTableName,
  getWorkday,
  getYearlyConsumption,
  isMonthlyNetting,
  simulate,
  type PowerLimits,
  type ProvinceTables,
  type SolarAnswers,
  type SolarResult as Result,
} from "@/lib/solar-simulator";
import { cn, formatDate } from "@/lib/utils";

const MONTHS = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
];
const MONTH_TICKS = [0, 3, 6, 9].map((index) => ({
  index,
  label: MONTHS[index],
}));

const levels: Record<
  CheckLevel,
  { Icon: LucideIcon; color: string; label: string }
> = {
  engel: { Icon: CircleX, color: "text-primary", label: "Engel" },
  sart: {
    Icon: CircleAlert,
    color: "text-amber-600",
    label: "Yapılması gereken",
  },
  uygun: { Icon: CircleCheck, color: "text-green-600", label: "Uygun" },
  bilgi: { Icon: Info, color: "text-secondary", label: "Bilgi" },
};

const verdicts = {
  engel: {
    title: "Bu hâliyle kurulamaz",
    text: "Yanıtlarınıza göre kurallar bu projeye izin vermiyor. Nedenleri aşağıda.",
    tone: "border-primary/30 bg-primary/5",
  },
  sart: {
    title: "Şartları tamamlarsanız kurulabilir",
    text: "Mevzuatta baştan engel görünmüyor. Başvurudan önce aşağıdaki işleri tamamlayın.",
    tone: "border-amber-300 bg-amber-50",
  },
  uygun: {
    title: "Kurulabilir görünüyor",
    text: "Yanıtlarınıza göre mevzuatta bir engel yok. Kesin sonuç keşif ve başvuruyla belli olur.",
    tone: "border-green-300 bg-green-50",
  },
};

function Check({ level, title, text, source, article }: SolarCheck) {
  const { Icon, color, label } = levels[level];

  return (
    <li className="flex gap-3 py-4">
      <Icon
        className={cn("mt-0.5 size-5 shrink-0", color)}
        aria-hidden="true"
      />
      <div className="min-w-0">
        <h4 className="font-semibold text-slate-900">
          <span className="sr-only">{label}: </span>
          {title}
        </h4>
        <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
        {source ? (
          <p className="mt-1 text-sm leading-6 text-slate-500">
            <a
              href={SOLAR_SOURCES[source].href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-slate-300 underline-offset-4 hover:text-secondary"
            >
              {SOLAR_SOURCES[source].label}
            </a>
            {article ? `, ${article.replace(/ /g, "\u00a0")}` : null}
          </p>
        ) : null}
      </div>
    </li>
  );
}

function Stat({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <dt className="text-sm text-slate-600">{label}</dt>
      <dd>
        <span className="mt-1 block text-2xl font-semibold tracking-tight text-slate-900">
          {value}
        </span>
        <span className="mt-1 block text-sm leading-5 text-slate-500">
          {note}
        </span>
      </dd>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-slate-200 pt-8">
      <h3 className="text-xl font-semibold">{title}</h3>
      {children}
    </section>
  );
}

/** Above these limits the price follows the market and the tariff is only its lower edge. */
function isPriceFloor(answers: SolarAnswers) {
  const { place, unitPrice } = answers;
  if (place === "sulama" || unitPrice) return false;
  const homes =
    place === "apartman" && answers.flatsIncluded ? (answers.flats ?? 1) : 1;
  const limit = isMonthlyNetting(answers)
    ? HIGH_CONSUMPTION.mesken
    : HIGH_CONSUMPTION.isyeri;

  return getYearlyConsumption(answers) / homes > limit;
}

function formatBenefit({ low, high }: Result["benefit"], isFloor: boolean) {
  const from = formatEstimate(low);
  const to = formatEstimate(high);
  if (from !== to) return `${from}–${to} TL`;

  return isFloor ? `En az ${from} TL` : `${from} TL`;
}

function getPowerReason(
  answers: SolarAnswers,
  limits: PowerLimits,
  suggested: number,
) {
  if (suggested >= limits.max) {
    return limits.boundBy === "alan"
      ? "Alanınıza sığan en büyük sistem bu."
      : "Sözleşme gücünüzün izin verdiği en büyük sistem bu.";
  }
  if (isMonthlyNetting(answers))
    return "Bu sistem bir yılda yaklaşık tükettiğiniz kadar üretir.";
  if (suggested === 50 || suggested === 250) {
    return `${suggested} kW’ın üzerinde yıllık işletim bedeli artar. Küçük bir güç artışı bu bedeli karşılamaz.`;
  }
  return answers.place === "sulama"
    ? "Bu güçte, sezonda ürettiğinizin en az yüzde 70’ini aynı saatte kullanırsınız."
    : "Bu güçte ürettiğinizin en az yüzde 70’ini aynı saatte kullanırsınız. Büyüdükçe bu pay düşer.";
}

function Payback({ result }: { result: Result }) {
  const [offer, setOffer] = useState<number | null>(null);
  const years = (benefit: number) =>
    (offer ?? 0) / (benefit - result.fees.yearly);
  const [fast, slow] = [years(result.benefit.high), years(result.benefit.low)];
  const isPayable = result.benefit.low > result.fees.yearly;
  const format = (value: number) => formatNumber(value, value < 10 ? 1 : 0);

  return (
    <div className="mt-6 grid gap-x-6 gap-y-3 md:grid-cols-2 md:items-center">
      <NumberField
        label={`${formatNumber(result.power)} kW için aldığınız teklif`}
        unit="TL"
        optional
        hint="Anahtar teslim fiyatı yazın, kendini kaç yılda ödeyeceğini görün."
        value={offer}
        onChange={setOffer}
      />
      <p className="text-sm leading-6 text-slate-600" aria-live="polite">
        {!offer ? null : isPayable ? (
          <>
            <strong className="block text-2xl font-semibold text-slate-900">
              {format(fast) === format(slow)
                ? format(slow)
                : `${format(fast)}–${format(slow)}`}{" "}
              yıl
            </strong>
            Bugünkü fiyatlarla, vergiler hariç. Bakım, kredi faizi ve panellerin
            yaşlanması hesaba katılmadı.
          </>
        ) : (
          "Bu güçte kazanç, yıllık işletim bedelini karşılamıyor."
        )}
      </p>
    </div>
  );
}

/**
 * Verdict, numbers, legal conditions and next steps for a complete set of answers.
 */
export function SolarResult({
  answers,
  tables,
  power: chosenPower,
  onPowerChange,
  onRequest,
}: {
  answers: SolarAnswers;
  tables: ProvinceTables;
  /** Null until the visitor moves the slider. */
  power: number | null;
  onPowerChange: (power: number) => void;
  /** Opens the contact form with the answers and, if one was calculated, the power. */
  onRequest: (power: number | null) => void;
}) {
  const sliderId = useId();
  const [month, setMonth] = useState(5);
  const table = tables[getTableName(answers)];
  const limits = useMemo(() => getLimits(answers), [answers]);
  const suggested = useMemo(
    () => getSuggestedPower(answers, table),
    [answers, table],
  );

  const step = getPowerStep(suggested || limits.max);
  const power = chosenPower ?? Math.max(suggested, Math.min(step, limits.max));
  const result = simulate(answers, table, power);
  const checks = getChecks(answers, limits, power, result.production);
  const worst = checks[0]?.level;
  const verdict = worst === "engel" || worst === "sart" ? worst : "uygun";
  const isTooSmall = verdict !== "engel" && limits.max <= 0;
  const hasNumbers = verdict !== "engel" && !isTooSmall;
  const sources = Array.from(
    new Set<SolarSource>([
      "lisanssiz",
      ...checks.flatMap(({ source }) => source ?? []),
      ...(verdict === "engel" ? [] : (["tarife", "sinir", "bedel"] as const)),
    ]),
  );

  return (
    <div className="space-y-8">
      <div
        className={cn("rounded-2xl border p-5 sm:p-6", verdicts[verdict].tone)}
      >
        <p className="text-2xl font-semibold text-slate-900">
          {verdicts[verdict].title}
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-700">
          {verdicts[verdict].text}
        </p>
      </div>

      {isTooSmall ? (
        <p className="text-base leading-7 text-slate-700">
          Yazdığınız alan en küçük sisteme bile yetmiyor. Alanı kontrol edin.
        </p>
      ) : null}

      {hasNumbers ? (
        <Numbers
          answers={answers}
          limits={limits}
          result={result}
          reason={
            power === suggested
              ? getPowerReason(answers, limits, suggested)
              : null
          }
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <label
                htmlFor={sliderId}
                className="text-sm font-medium text-slate-900"
              >
                Başka bir güç deneyin: {formatNumber(power)} kW
              </label>
              {power === suggested ? null : (
                <button
                  type="button"
                  onClick={() => onPowerChange(suggested)}
                  className="min-h-11 text-sm font-medium text-secondary underline underline-offset-4"
                >
                  Önerilene dön ({formatNumber(suggested)} kW)
                </button>
              )}
            </div>
            <input
              id={sliderId}
              type="range"
              min={Math.min(step, limits.max)}
              max={limits.max}
              step={step}
              value={power}
              aria-valuetext={`${formatNumber(power)} kW`}
              onChange={(event) => onPowerChange(Number(event.target.value))}
              className="mt-2 h-11 w-full cursor-pointer accent-secondary"
            />
            <p className="text-sm leading-6 text-slate-500">
              En çok {formatNumber(limits.max)} kW.{" "}
              {limits.boundBy === "alan"
                ? "Bu sınır alanınızdan geliyor."
                : "Bu sınır sözleşme gücünüzden geliyor."}
            </p>
          </div>
        </Numbers>
      ) : null}

      <Block title={verdict === "engel" ? "Neden kurulamaz?" : "Yasal durum"}>
        <ul className="mt-2 divide-y divide-slate-200">
          {checks.map((check) => (
            <Check key={check.title} {...check} />
          ))}
        </ul>
      </Block>

      {hasNumbers ? (
        <>
          <Block title="Aylara göre üretim ve tüketim">
            <Charts answers={answers} result={result}>
              {isMonthlyNetting(answers) ? null : (
                <DayChart
                  month={month}
                  onMonthChange={setMonth}
                  bars={getWorkday(answers, table, power, month)}
                />
              )}
            </Charts>
          </Block>
          <Block title="Resmî bedeller, 2027">
            <Fees fees={result.fees} />
          </Block>
          <Block title="Teklif aldıysanız">
            <Payback result={result} />
          </Block>
          <Block title="Hangi sırayla ilerlemeli?">
            <ol className="mt-4 space-y-3">
              {getSteps(answers, power).map((text, index) => (
                <li
                  key={text}
                  className="flex gap-3 text-sm leading-6 text-slate-700"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-sm font-semibold text-secondary">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{text}</span>
                </li>
              ))}
            </ol>
          </Block>
        </>
      ) : null}

      <div className="flex flex-col gap-4 rounded-2xl bg-secondary/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="font-semibold text-slate-900">
            {verdict === "engel"
              ? "Başka bir yol var mı, birlikte bakalım"
              : "Birlikte netleştirelim"}
          </p>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Yanıtlarınızı forma aktarırız, yeniden yazmazsınız.
          </p>
        </div>
        <button
          type="button"
          className={buttonClass}
          onClick={() => onRequest(hasNumbers ? power : null)}
        >
          Fizibilite iste
        </button>
      </div>

      <ArticleSources items={sources.map((source) => SOLAR_SOURCES[source])}>
        <p>
          Kurallar {formatDate(RULES_CHECKED_ON)} tarihinde kontrol edildi.
          Fiyatlar {formatDate(TARIFF_DATE)} tarihli tarifeden.
        </p>
        <p className="mt-2">
          Bu sonuç ön bilgidir; keşif, mühendislik hesabı ve hukuki görüş yerine
          geçmez. Kesin cevabı dağıtım şirketi ve ilgili kurumlar verir. Güneş
          verisi:{" "}
          <a
            href="https://power.larc.nasa.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            NASA POWER
          </a>
          .
        </p>
      </ArticleSources>
    </div>
  );
}

function Numbers({
  answers,
  limits,
  result,
  reason,
  children,
}: {
  answers: SolarAnswers;
  limits: PowerLimits;
  result: Result;
  reason: string | null;
  children: ReactNode;
}) {
  const { place } = answers;
  const { power, production, consumption, matched, unpaid, benefit } = result;
  const isMonthly = isMonthlyNetting(answers);
  const isGround = place === "arazi" || place === "sulama";
  const area =
    power *
    (isGround
      ? AREA_PER_KW.land
      : answers.roof === "duz"
        ? AREA_PER_KW.flatRoof
        : AREA_PER_KW.roof);
  const isFloor = isPriceFloor(answers);
  const isRange = formatEstimate(benefit.low) !== formatEstimate(benefit.high);

  return (
    <div className="space-y-4">
      <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label={reason ? "Önerilen güç" : "Seçtiğiniz güç"}
          value={`${formatNumber(power)} kW`}
          note={
            place === "arazi"
              ? `Yaklaşık ${formatEstimate(area / 1000)} dekar yer kaplar.`
              : `Yaklaşık ${formatEstimate(area)} m² yer kaplar.`
          }
        />
        <Stat
          label="Yıllık üretim"
          value={`${formatEstimate(production, 3)} kWh`}
          note={`Yıllık tüketiminizin yüzde ${formatNumber((production / consumption) * 100, 0)} kadarı.`}
        />
        <Stat
          label={
            isMonthly ? "Faturadan düşen pay" : "Aynı saatte kullandığınız pay"
          }
          value={`%${formatNumber((matched / production) * 100, 0)}`}
          note={
            matched / production > 0.995
              ? "Satılacak fazla kalmaz."
              : place === "sulama"
                ? "Kalanı şebekeye bedelsiz gider."
                : unpaid > 1
                  ? "Kalanın bir kısmına ödeme yapılmaz."
                  : "Kalanı şebekeye satılır."
          }
        />
        <Stat
          label="Yıllık kazanç"
          value={formatBenefit(benefit, isFloor)}
          note="Bugünkü fiyatlarla, vergiler hariç."
        />
      </dl>
      {reason ? (
        <p className="text-sm leading-6 text-slate-600">{reason}</p>
      ) : null}
      {children}
      <details className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <summary className="cursor-pointer text-sm font-medium text-slate-900">
          Bu sayılar nasıl hesaplandı?
        </summary>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
          <li>
            Üretim, ilinizin beş yıllık güneş verisinden saat saat hesaplandı.
            Sistem kayıpları düşüldü, gölge hesaba katılmadı.
          </li>
          <li>
            {isMonthly
              ? "Konutlarda üretim ve tüketim ay sonunda toplam üzerinden karşılaştırılır."
              : "Üretim ve tüketim saat saat karşılaştırılır. Aynı saatte kullandığınız elektrik faturanızdan düşer, kalanı şebekeye gider."}
          </li>
          <li>
            1 kW için {isGround ? "arazide" : "çatınızda"} yaklaşık{" "}
            {formatNumber(area / power)} m² yer ayrıldı. Gerçek değer keşifte
            belli olur.
          </li>
          {isRange ? (
            <li>
              {place === "arazi"
                ? "Kazancın alt ucu, dağıtım bedelinin düşmediğini varsayar. Üst ucu, düştüğünü varsayar. Santral başka yerde olduğu için bunu dağıtım şirketine sorun."
                : "Dağıtım bedeli alt uçta yalnızca aynı saatte kullanılan elektrik için, üst uçta faturadan düşen elektriğin tamamı için düşüldü."}
            </li>
          ) : null}
          {isFloor ? (
            <li>
              Yıllık tüketiminiz {isMonthly ? "3.000" : "15.000"} kWh’nin
              üzerinde. Bu durumda elektrik fiyatınız piyasaya göre değişir ve
              ulusal tarifeden düşük olmaz. Kazanç bu yüzden daha yüksek
              çıkabilir. Özel anlaşmanız varsa kendi fiyatınızı esas alın.
            </li>
          ) : null}
          {limits.contract === null ? (
            <li>
              Sözleşme gücünüzü yazmadığınız için sınır yalnızca alana göre
              hesaplandı. Yasal sınır daha düşük olabilir.
            </li>
          ) : null}
        </ul>
      </details>
    </div>
  );
}

function Charts({
  answers,
  result,
  children,
}: {
  answers: SolarAnswers;
  result: Result;
  children: ReactNode;
}) {
  const usedLabel = isMonthlyNetting(answers)
    ? "Faturadan düşen"
    : "Aynı saatte kullanılan";
  const bars = result.months.map(({ production, matched, consumption }) => ({
    production,
    used: matched,
    consumption,
  }));
  const kwh = (value: number) => formatEstimate(value, 3);

  return (
    <>
      <EnergyBarLegend used={usedLabel} surplus="Fazla, şebekeye verilen" />
      <div
        className={cn(
          "mt-5 grid gap-8",
          children ? "lg:grid-cols-2" : "max-w-2xl",
        )}
      >
        <div>
          <h4 className="text-sm font-semibold text-slate-900 lg:min-h-[5.25rem]">
            Yıl boyunca (kWh)
          </h4>
          <EnergyBarChart
            bars={bars}
            label="Aylık güneş üretimi ve tüketim"
            summary={`Yılda ${kwh(result.production)} kWh üretim, ${kwh(result.consumption)} kWh tüketim.`}
            describe={(index) =>
              `${MONTHS[index]}: üretim ${kwh(bars[index].production)}, tüketim ${kwh(bars[index].consumption)}, fazla ${kwh(bars[index].production - bars[index].used)} kWh`
            }
            ticks={MONTH_TICKS}
          />
        </div>
        {children}
      </div>
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-medium text-secondary">
          Aylık sayıları tablo olarak göster
        </summary>
        <ArticleTable
          caption="Aylık üretim ve tüketim (kWh)"
          head={["Ay", "Üretim", "Tüketim", usedLabel]}
          rows={bars.map(({ production, consumption, used }, index) => [
            MONTHS[index],
            kwh(production),
            kwh(consumption),
            kwh(used),
          ])}
        />
      </details>
    </>
  );
}

function DayChart({
  month,
  onMonthChange,
  bars,
}: {
  month: number;
  onMonthChange: (month: number) => void;
  bars: ReturnType<typeof getWorkday>;
}) {
  const total = (pick: (bar: (typeof bars)[number]) => number) =>
    bars.reduce((sum, bar) => sum + pick(bar), 0);
  const share =
    (total((bar) => bar.used) / total((bar) => bar.production)) * 100;
  const kwh = (value: number) => formatEstimate(value, 3);

  return (
    <div>
      <div className="lg:min-h-[5.25rem]">
        <SelectField
          label="Ortalama bir iş günü boyunca (kWh)"
          value={month}
          options={MONTHS.map((label, value) => ({ value, label }))}
          onChange={onMonthChange}
        />
      </div>
      <EnergyBarChart
        bars={bars}
        label={`${MONTHS[month]} ayında ortalama bir iş gününde saatlik güneş üretimi ve tüketim`}
        summary={`O gün üretilenin yüzde ${formatNumber(share, 0)} kadarı aynı saatte kullanılıyor.`}
        describe={(hour) =>
          `${formatHourSpan(hour)}: üretim ${kwh(bars[hour].production)}, tüketim ${kwh(bars[hour].consumption)}, fazla ${kwh(bars[hour].production - bars[hour].used)} kWh`
        }
        ticks={HOUR_TICKS}
      />
    </div>
  );
}

function Fees({ fees }: { fees: Result["fees"] }) {
  const rows: [string, number][] = [
    ["Başvuru", fees.application],
    ["Proje onayı", fees.project],
    ["Kabul", fees.acceptance],
    ["Yıllık işletim, her yıl", fees.yearly],
  ];

  if (rows.every(([, amount]) => amount === 0)) {
    return (
      <p className="mt-3 text-sm leading-6 text-slate-600">
        50 kW’a kadar olan sistemlerde başvuru, proje onayı, kabul ve yıllık
        işletim bedeli alınmaz. Malzeme, işçilik ve proje hazırlama ücreti bunun
        dışındadır.
      </p>
    );
  }

  return (
    <>
      <dl className="mt-3 max-w-xl divide-y divide-slate-200 text-sm">
        {rows.map(([label, amount]) => (
          <div key={label} className="flex justify-between gap-4 py-3">
            <dt className="text-slate-600">{label}</dt>
            <dd className="font-semibold text-slate-900">
              {formatNumber(amount, 0)} TL
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Yıllık kazançtan düşülmedi. Malzeme, işçilik ve proje hazırlama ücreti
        bunun dışındadır.
      </p>
    </>
  );
}

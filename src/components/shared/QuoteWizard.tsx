"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  Home,
  MapPin,
  MessageCircle,
  Network,
  Route,
  SunMedium,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  quoteProjectOptions,
  quoteWizardCities,
  type QuoteProjectType,
} from "@/data/quote-wizard";
import { siteConfig } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { formatCurrency } from "@/lib/utils";

type Timeline = "hemen" | "1-3-ay" | "planlama";
type FieldScope = "yeralti" | "enh" | "karma";

interface QuoteResult {
  packageTitle: string;
  serviceLabel: string;
  servicePath: string;
  summary: string;
  process: string;
  discovery: string;
  metrics: { label: string; value: string }[];
  checklist: string[];
}

const stepLabels = ["Proje tipi", "Lokasyon", "Detaylar", "Sonuç"];

const timelineLabels: Record<Timeline, string> = {
  hemen: "Hemen / acil",
  "1-3-ay": "1-3 ay içinde",
  planlama: "Planlama aşaması",
};

const projectIcons: Record<QuoteProjectType, LucideIcon> = {
  home: Home,
  "site-avm": Building2,
  factory: Factory,
  ges: SunMedium,
  "scada-ogag": Network,
  field: Route,
};

const cityYieldFactors: Record<string, number> = {
  Konya: 1550,
  Karaman: 1580,
  Aksaray: 1530,
  Niğde: 1560,
  Kayseri: 1480,
};

const clampValue = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

/**
 * Guides visitors to the right Wawa Power service package before they request an offer.
 */
export function QuoteWizard() {
  const [step, setStep] = useState(0);
  const completedRef = useRef(false);
  const initialProjectTypeRef = useRef<QuoteProjectType>("site-avm");
  const [projectType, setProjectType] = useState<QuoteProjectType>("site-avm");
  const [city, setCity] = useState("Konya");
  const [district, setDistrict] = useState("");
  const [timeline, setTimeline] = useState<Timeline>("1-3-ay");
  const [chargerPower, setChargerPower] = useState(11);
  const [parkingCapacity, setParkingCapacity] = useState(80);
  const [dailySessions, setDailySessions] = useState(12);
  const [monthlyBill, setMonthlyBill] = useState(85000);
  const [roofArea, setRoofArea] = useState(650);
  const [requestedPower, setRequestedPower] = useState(250);
  const [facilityType, setFacilityType] = useState("Fabrika / üretim tesisi");
  const [signalCount, setSignalCount] = useState(40);
  const [lineLength, setLineLength] = useState(450);
  const [fieldScope, setFieldScope] = useState<FieldScope>("karma");

  const activeProject =
    quoteProjectOptions.find((option) => option.id === projectType) ??
    quoteProjectOptions[0];

  const result = createQuoteResult({
    projectType,
    city,
    district,
    timeline,
    chargerPower,
    parkingCapacity,
    dailySessions,
    monthlyBill,
    roofArea,
    requestedPower,
    facilityType,
    signalCount,
    lineLength,
    fieldScope,
  });
  const resultRef = useRef(result);

  const whatsappUrl = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(
    createWhatsappMessage({
      result,
      projectType,
      city,
      district,
      timeline,
      chargerPower,
      parkingCapacity,
      dailySessions,
      monthlyBill,
      roofArea,
      requestedPower,
      facilityType,
      signalCount,
      lineLength,
      fieldScope,
    })
  )}`;

  useEffect(() => {
    resultRef.current = result;
  }, [result]);

  useEffect(() => {
    trackEvent("quote_wizard_start", {
      project_type: initialProjectTypeRef.current,
    });
  }, []);

  useEffect(() => {
    trackEvent("quote_wizard_step", {
      step,
      step_label: stepLabels[step],
      project_type: projectType,
      city,
    });

    if (step === 3 && !completedRef.current) {
      const completedResult = resultRef.current;
      completedRef.current = true;
      trackEvent("quote_wizard_complete", {
        project_type: projectType,
        city,
        package_title: completedResult.packageTitle,
        service_label: completedResult.serviceLabel,
      });
    }
  }, [city, projectType, step]);

  return (
    <section className="py-16 sm:py-20">
      <div className="section-shell">
        <div className="panel overflow-hidden p-0">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap gap-2">
                {stepLabels.map((label, index) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setStep(index)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      step === index
                        ? "bg-primary text-white"
                        : index < step
                          ? "bg-primary/10 text-primary"
                          : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {index + 1}. {label}
                  </button>
                ))}
              </div>

              <div className="mt-8">
                {step === 0 ? (
                  <ProjectTypeStep
                    projectType={projectType}
                    onSelect={(value) => {
                      trackEvent("quote_wizard_step", {
                        step: 0,
                        step_label: "project_type_selected",
                        project_type: value,
                      });
                      setProjectType(value);
                      setStep(1);
                    }}
                  />
                ) : null}
                {step === 1 ? (
                  <LocationStep
                    city={city}
                    district={district}
                    timeline={timeline}
                    onCityChange={setCity}
                    onDistrictChange={setDistrict}
                    onTimelineChange={setTimeline}
                  />
                ) : null}
                {step === 2 ? (
                  <DetailsStep
                    projectType={projectType}
                    chargerPower={chargerPower}
                    parkingCapacity={parkingCapacity}
                    dailySessions={dailySessions}
                    monthlyBill={monthlyBill}
                    roofArea={roofArea}
                    requestedPower={requestedPower}
                    facilityType={facilityType}
                    signalCount={signalCount}
                    lineLength={lineLength}
                    fieldScope={fieldScope}
                    onChargerPowerChange={setChargerPower}
                    onParkingCapacityChange={setParkingCapacity}
                    onDailySessionsChange={setDailySessions}
                    onMonthlyBillChange={setMonthlyBill}
                    onRoofAreaChange={setRoofArea}
                    onRequestedPowerChange={setRequestedPower}
                    onFacilityTypeChange={setFacilityType}
                    onSignalCountChange={setSignalCount}
                    onLineLengthChange={setLineLength}
                    onFieldScopeChange={setFieldScope}
                  />
                ) : null}
                {step === 3 ? (
                  <ResultSummary
                    result={result}
                    city={city}
                    district={district}
                    whatsappUrl={whatsappUrl}
                  />
                ) : null}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  disabled={step === 0}
                  onClick={() => setStep((currentStep) => Math.max(currentStep - 1, 0))}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 px-6 text-sm font-semibold text-secondary transition hover:border-primary/30 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="mr-2 size-4" />
                  Geri
                </button>
                <button
                  type="button"
                  onClick={() => setStep((currentStep) => Math.min(currentStep + 1, 3))}
                  className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-700"
                >
                  {step === 3 ? "Sonucu güncel tut" : "Devam et"}
                  <ArrowRight className="ml-2 size-4" />
                </button>
              </div>
            </div>

            <aside className="bg-secondary p-6 text-white sm:p-8 lg:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/55">
                Canlı Öneri
              </p>
              <div className="mt-5 rounded-[1.5rem] border border-white/15 bg-white/10 p-5">
                <p className="text-sm text-white/60">Seçilen proje tipi</p>
                <h3 className="mt-2 text-2xl font-semibold">{activeProject.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">
                  {activeProject.description}
                </p>
              </div>

              <div className="mt-5 grid gap-3">
                {result.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[1.25rem] border border-white/15 bg-white/10 p-4"
                  >
                    <p className="text-sm text-white/55">{metric.label}</p>
                    <p className="mt-1 text-xl font-semibold">{metric.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[1.5rem] bg-white p-5 text-secondary">
                <p className="text-sm font-semibold text-secondary/60">Önerilen paket</p>
                <h3 className="mt-2 text-2xl font-bold">{result.packageTitle}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{result.summary}</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Renders project type cards for the first wizard step.
 */
function ProjectTypeStep({
  projectType,
  onSelect,
}: {
  projectType: QuoteProjectType;
  onSelect: (value: QuoteProjectType) => void;
}) {
  return (
    <div>
      <div className="max-w-3xl space-y-3">
        <p className="eyebrow">1. Proje tipi</p>
        <h2 className="text-3xl font-semibold">Hangi çözüm için teklif istiyorsunuz?</h2>
        <p className="text-sm leading-7 text-slate-600">
          Seçiminize göre sonraki sorular değişir ve sonunda size en uygun hizmet paketi
          önerilir.
        </p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {quoteProjectOptions.map((option) => {
          const Icon = projectIcons[option.id];
          const selected = projectType === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelect(option.id)}
              className={`rounded-[1.5rem] border p-5 text-left transition ${
                selected
                  ? "border-primary bg-primary/[0.06] shadow-lg shadow-primary/10"
                  : "border-slate-200 bg-white hover:border-primary/30 hover:bg-primary/[0.03]"
              }`}
            >
              <Icon className={selected ? "size-6 text-primary" : "size-6 text-secondary"} />
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                {option.label}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-secondary">{option.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{option.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Renders common location and timing questions.
 */
function LocationStep({
  city,
  district,
  timeline,
  onCityChange,
  onDistrictChange,
  onTimelineChange,
}: {
  city: string;
  district: string;
  timeline: Timeline;
  onCityChange: (value: string) => void;
  onDistrictChange: (value: string) => void;
  onTimelineChange: (value: Timeline) => void;
}) {
  return (
    <div>
      <div className="max-w-3xl space-y-3">
        <p className="eyebrow">2. Lokasyon</p>
        <h2 className="text-3xl font-semibold">Proje nerede ve ne zaman planlanıyor?</h2>
        <p className="text-sm leading-7 text-slate-600">
          Bu bilgi saha ekibinin keşif ve proje önceliğini doğru planlamasına yardımcı
          olur.
        </p>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <label className="grid gap-2 text-sm font-medium text-secondary">
          <span>Şehir</span>
          <select
            value={city}
            onChange={(event) => onCityChange(event.target.value)}
            className="input-shell"
          >
            {quoteWizardCities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-secondary">
          <span>İlçe / bölge</span>
          <input
            type="text"
            value={district}
            onChange={(event) => onDistrictChange(event.target.value)}
            placeholder="Örn. Karatay, Selçuklu"
            className="input-shell"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-secondary">
          <span>Zamanlama</span>
          <select
            value={timeline}
            onChange={(event) => onTimelineChange(event.target.value as Timeline)}
            className="input-shell"
          >
            {Object.entries(timelineLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}

/**
 * Renders project-specific detail questions.
 */
function DetailsStep({
  projectType,
  chargerPower,
  parkingCapacity,
  dailySessions,
  monthlyBill,
  roofArea,
  requestedPower,
  facilityType,
  signalCount,
  lineLength,
  fieldScope,
  onChargerPowerChange,
  onParkingCapacityChange,
  onDailySessionsChange,
  onMonthlyBillChange,
  onRoofAreaChange,
  onRequestedPowerChange,
  onFacilityTypeChange,
  onSignalCountChange,
  onLineLengthChange,
  onFieldScopeChange,
}: {
  projectType: QuoteProjectType;
  chargerPower: number;
  parkingCapacity: number;
  dailySessions: number;
  monthlyBill: number;
  roofArea: number;
  requestedPower: number;
  facilityType: string;
  signalCount: number;
  lineLength: number;
  fieldScope: FieldScope;
  onChargerPowerChange: (value: number) => void;
  onParkingCapacityChange: (value: number) => void;
  onDailySessionsChange: (value: number) => void;
  onMonthlyBillChange: (value: number) => void;
  onRoofAreaChange: (value: number) => void;
  onRequestedPowerChange: (value: number) => void;
  onFacilityTypeChange: (value: string) => void;
  onSignalCountChange: (value: number) => void;
  onLineLengthChange: (value: number) => void;
  onFieldScopeChange: (value: FieldScope) => void;
}) {
  return (
    <div>
      <div className="max-w-3xl space-y-3">
        <p className="eyebrow">3. Teknik detaylar</p>
        <h2 className="text-3xl font-semibold">Birkaç kritik bilgiyle paketi netleştirelim</h2>
        <p className="text-sm leading-7 text-slate-600">
          Kesin teklif için saha keşfi gerekir; bu adım doğru ekibe ve doğru ön pakete
          yönlendirme yapar.
        </p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {projectType === "home" ? (
          <>
            <NumberField
              label="İstenen cihaz gücü"
              suffix="kW"
              value={chargerPower}
              min={7}
              max={22}
              step={1}
              onChange={onChargerPowerChange}
            />
            <NumberField
              label="Aylık şarj kullanım beklentisi"
              suffix="seans"
              value={dailySessions}
              min={4}
              max={80}
              step={1}
              onChange={onDailySessionsChange}
            />
          </>
        ) : null}

        {projectType === "site-avm" ? (
          <>
            <NumberField
              label="Otopark kapasitesi"
              suffix="araç"
              value={parkingCapacity}
              min={10}
              max={1000}
              step={5}
              onChange={onParkingCapacityChange}
            />
            <NumberField
              label="Günlük şarj seansı hedefi"
              suffix="seans"
              value={dailySessions}
              min={2}
              max={250}
              step={1}
              onChange={onDailySessionsChange}
            />
          </>
        ) : null}

        {projectType === "factory" ? (
          <>
            <SelectField
              label="Tesis tipi"
              value={facilityType}
              options={[
                "Fabrika / üretim tesisi",
                "Depo / lojistik merkezi",
                "Otel / restoran",
                "Filo otoparkı",
              ]}
              onChange={onFacilityTypeChange}
            />
            <NumberField
              label="Tahmini güç ihtiyacı"
              suffix="kW"
              value={requestedPower}
              min={50}
              max={5000}
              step={50}
              onChange={onRequestedPowerChange}
            />
          </>
        ) : null}

        {projectType === "ges" ? (
          <>
            <NumberField
              label="Aylık elektrik faturası"
              prefix="₺"
              value={monthlyBill}
              min={10000}
              max={1000000}
              step={5000}
              onChange={onMonthlyBillChange}
            />
            <NumberField
              label="Kullanılabilir çatı / saha alanı"
              suffix="m²"
              value={roofArea}
              min={100}
              max={30000}
              step={50}
              onChange={onRoofAreaChange}
            />
          </>
        ) : null}

        {projectType === "scada-ogag" ? (
          <>
            <SelectField
              label="Tesis tipi"
              value={facilityType}
              options={[
                "GES sahası",
                "Trafo merkezi",
                "Fabrika / üretim tesisi",
                "OSB altyapısı",
              ]}
              onChange={onFacilityTypeChange}
            />
            <NumberField
              label="İzlenecek sinyal / ekipman"
              suffix="nokta"
              value={signalCount}
              min={10}
              max={500}
              step={5}
              onChange={onSignalCountChange}
            />
          </>
        ) : null}

        {projectType === "field" ? (
          <>
            <SelectField
              label="Saha kapsamı"
              value={fieldScope}
              options={[
                { value: "yeralti", label: "Yeraltı tesisleri" },
                { value: "enh", label: "Enerji nakil hattı" },
                { value: "karma", label: "Karma saha projesi" },
              ]}
              onChange={(value) => onFieldScopeChange(value as FieldScope)}
            />
            <NumberField
              label="Tahmini hat / güzergah uzunluğu"
              suffix="m"
              value={lineLength}
              min={50}
              max={10000}
              step={50}
              onChange={onLineLengthChange}
            />
          </>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Renders the final recommendation and conversion actions.
 */
function ResultSummary({
  result,
  city,
  district,
  whatsappUrl,
}: {
  result: QuoteResult;
  city: string;
  district: string;
  whatsappUrl: string;
}) {
  return (
    <div>
      <div className="max-w-3xl space-y-3">
        <p className="eyebrow">4. Önerilen çözüm</p>
        <h2 className="text-3xl font-semibold">{result.packageTitle}</h2>
        <p className="text-sm leading-7 text-slate-600">{result.summary}</p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <InfoCard label="Hizmet" value={result.serviceLabel} />
        <InfoCard label="Süreç" value={result.process} />
        <InfoCard label="Keşif" value={result.discovery} />
      </div>

      <div className="mt-6 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
        <p className="font-semibold text-secondary">Hazırlanması faydalı bilgiler</p>
        <div className="mt-4 grid gap-3">
          {result.checklist.map((item) => (
            <div key={item} className="flex gap-3 text-sm leading-7 text-slate-600">
              <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() =>
            trackEvent("quote_wizard_whatsapp_click", {
              city,
              package_title: result.packageTitle,
              service_label: result.serviceLabel,
            })
          }
          className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:bg-accent-600"
        >
          <MessageCircle className="mr-2 size-4" />
          WhatsApp ile gönder
        </a>
        <Link
          href="/iletisim"
          onClick={() =>
            trackEvent("cta_click", {
              location: "quote_wizard_result",
              cta: "Teklif formuna geç",
              service_label: result.serviceLabel,
            })
          }
          className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-700"
        >
          Teklif formuna geç
          <ArrowRight className="ml-2 size-4" />
        </Link>
        <Link
          href={result.servicePath}
          onClick={() =>
            trackEvent("cta_click", {
              location: "quote_wizard_result",
              cta: "Hizmeti incele",
              service_label: result.serviceLabel,
            })
          }
          className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 px-6 text-sm font-semibold text-secondary transition hover:border-primary/30 hover:text-primary"
        >
          Hizmeti incele
        </Link>
      </div>

      <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-slate-500">
        <MapPin className="mt-0.5 size-4 shrink-0" />
        {city}
        {district ? ` / ${district}` : ""} için oluşturulan bu öneri ön değerlendirmedir;
        kesin kapsam saha keşfi ve teknik incelemeyle netleşir.
      </p>
    </div>
  );
}

/**
 * Renders a numeric input with bounds for wizard assumptions.
 */
function NumberField({
  label,
  value,
  min,
  max,
  step,
  onChange,
  prefix,
  suffix,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
}) {
  const handleChange = (rawValue: string) => {
    const nextValue = Number(rawValue);

    if (Number.isNaN(nextValue)) {
      return;
    }

    onChange(clampValue(nextValue, min, max));
  };

  return (
    <label className="grid gap-3 text-sm font-medium text-secondary">
      <span>{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        className="accent-primary"
      />
      <div className="flex items-center rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        {prefix ? <span className="mr-2 text-slate-500">{prefix}</span> : null}
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => handleChange(event.target.value)}
          className="w-full bg-transparent text-base font-semibold outline-none"
        />
        {suffix ? <span className="ml-2 whitespace-nowrap text-slate-500">{suffix}</span> : null}
      </div>
    </label>
  );
}

/**
 * Renders a select field for wizard choices.
 */
function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: (string | { value: string; label: string })[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-secondary">
      <span>{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="input-shell"
      >
        {options.map((option) => {
          const value = typeof option === "string" ? option : option.value;
          const label = typeof option === "string" ? option : option.label;

          return (
            <option key={value} value={value}>
              {label}
            </option>
          );
        })}
      </select>
    </label>
  );
}

/**
 * Displays a compact result field in the final step.
 */
function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.25rem] border border-slate-200 bg-white p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 font-semibold text-secondary">{value}</p>
    </div>
  );
}

function createQuoteResult({
  projectType,
  city,
  timeline,
  chargerPower,
  parkingCapacity,
  dailySessions,
  monthlyBill,
  roofArea,
  requestedPower,
  facilityType,
  signalCount,
  lineLength,
  fieldScope,
}: {
  projectType: QuoteProjectType;
  city: string;
  district: string;
  timeline: Timeline;
  chargerPower: number;
  parkingCapacity: number;
  dailySessions: number;
  monthlyBill: number;
  roofArea: number;
  requestedPower: number;
  facilityType: string;
  signalCount: number;
  lineLength: number;
  fieldScope: FieldScope;
}): QuoteResult {
  if (projectType === "home") {
    return {
      packageTitle: `${chargerPower} kW bireysel AC şarj kurulum paketi`,
      serviceLabel: "Şarj İstasyonu Kurulumu",
      servicePath: "/hizmetler/sarj-istasyonu-kurulum",
      summary:
        "Ev tipi kullanım için pano kontrolü, kablo güzergahı, koruma ekipmanları ve cihaz montajını kapsayan hızlı kurulum önerilir.",
      process: "Keşif sonrası 1-2 gün",
      discovery: "Elektrik panosu kontrolü gerekli",
      metrics: [
        { label: "Cihaz gücü", value: `${chargerPower} kW` },
        { label: "Aylık kullanım", value: `${dailySessions} seans` },
        { label: "Öncelik", value: timelineLabels[timeline] },
      ],
      checklist: [
        "Elektrik panosu ve sayaç konumu fotoğrafları",
        "Araç park noktasına kablo mesafesi",
        "Tercih edilen cihaz gücü ve araç modeli",
      ],
    };
  }

  if (projectType === "site-avm") {
    const chargingPoints = Math.max(
      2,
      Math.ceil(parkingCapacity * 0.04),
      Math.ceil(dailySessions / 5)
    );

    return {
      packageTitle: `${chargingPoints} noktalı site / AVM şarj altyapısı`,
      serviceLabel: "Site Yöneticileri İçin Şarj Çözümleri",
      servicePath: "/hizmetler/site-yoneticileri-icin",
      summary:
        "Çok kullanıcılı otopark için yük yönetimi, ödeme/raporlama kurgusu ve ölçeklenebilir cihaz yerleşimi önerilir.",
      process: "Keşif + yönetim kararı sonrası 2-4 hafta",
      discovery: "Otopark ve ana pano keşfi gerekli",
      metrics: [
        { label: "Otopark", value: `${parkingCapacity} araç` },
        { label: "Önerilen başlangıç", value: `${chargingPoints} şarj noktası` },
        { label: "Günlük hedef", value: `${dailySessions} seans` },
      ],
      checklist: [
        "Daire/mağaza sayısı ve otopark kapasitesi",
        "Ana pano gücü ve ortak alan elektrik yapısı",
        "Yönetim modeli: ortak yatırım, bireysel ödeme veya gelir paylaşımı",
      ],
    };
  }

  if (projectType === "factory") {
    return {
      packageTitle: `${facilityType} için ${requestedPower} kW ticari altyapı paketi`,
      serviceLabel: "OG-AG Elektrik Şebekesi",
      servicePath: "/hizmetler/og-ag-elektrik-sebekesi",
      summary:
        "Ticari şarj, pano, kablo, koruma ve gerekirse trafo/OG-AG kapasite değerlendirmesi birlikte planlanmalıdır.",
      process: "Teknik keşif sonrası 2-6 hafta",
      discovery: "Yük analizi ve pano incelemesi gerekli",
      metrics: [
        { label: "Tesis tipi", value: facilityType },
        { label: "Güç ihtiyacı", value: `${requestedPower} kW` },
        { label: "Öncelik", value: timelineLabels[timeline] },
      ],
      checklist: [
        "Mevcut sözleşme gücü ve trafo bilgisi",
        "Şarj edilecek araç/filo sayısı",
        "Ana pano, kablo güzergahı ve park alanı krokisi",
      ],
    };
  }

  if (projectType === "ges") {
    const unitPrice = 4.2;
    const yearlyConsumption = (monthlyBill / unitPrice) * 12;
    const cityYield = cityYieldFactors[city] ?? cityYieldFactors.Konya;
    const suggestedCapacity = Math.max(Math.min(roofArea / 7, yearlyConsumption / cityYield), 0);
    const yearlyProduction = suggestedCapacity * cityYield;
    const yearlySaving = yearlyProduction * unitPrice * 0.85;
    const payback = yearlySaving > 0 ? (suggestedCapacity * 21500) / yearlySaving : 0;

    return {
      packageTitle: `${suggestedCapacity.toFixed(1)} kWp GES ön fizibilite paketi`,
      serviceLabel: "GES Danışmanlık",
      servicePath: "/hizmetler/ges-danismanlik",
      summary:
        "Fatura ve alan bilgisine göre çatı/arazi GES için teknik fizibilite, üretim senaryosu ve yatırım geri dönüş analizi önerilir.",
      process: "Veri paylaşımı sonrası birkaç iş günü",
      discovery: "Çatı/saha ve bağlantı noktası incelemesi gerekli",
      metrics: [
        { label: "Çatı / saha alanı", value: `${roofArea} m²` },
        {
          label: "Yıllık üretim",
          value: `${Math.round(yearlyProduction).toLocaleString("tr-TR")} kWh`,
        },
        { label: "Geri dönüş", value: `${payback.toFixed(1)} yıl` },
      ],
      checklist: [
        "Son 12 aylık elektrik faturası veya tüketim ekstresi",
        "Çatı/saha ölçüsü, yön bilgisi ve gölgelenme durumu",
        "Bağlantı gücü, trafo bilgisi ve tapu/kroki dokümanı",
      ],
    };
  }

  if (projectType === "scada-ogag") {
    return {
      packageTitle: `${facilityType} için SCADA / OG-AG analiz paketi`,
      serviceLabel: "SCADA Yapım İşleri",
      servicePath: "/hizmetler/scada-yapim-isleri",
      summary:
        "İzleme, alarm, raporlama, pano/şebeke entegrasyonu ve haberleşme mimarisi birlikte değerlendirilmelidir.",
      process: "Sinyal listesi sonrası 1-4 hafta",
      discovery: "Cihaz, pano ve haberleşme keşfi gerekli",
      metrics: [
        { label: "Tesis tipi", value: facilityType },
        { label: "İzleme kapsamı", value: `${signalCount} nokta` },
        { label: "Öncelik", value: timelineLabels[timeline] },
      ],
      checklist: [
        "Tek hat şeması ve mevcut pano bilgileri",
        "İzlenecek sayaç, röle, inverter veya PLC listesi",
        "Uzaktan erişim ve raporlama beklentisi",
      ],
    };
  }

  const fieldServicePath =
    fieldScope === "yeralti"
      ? "/hizmetler/yeralti-tesisleri"
      : "/hizmetler/enerji-nakil-hatlari";

  return {
    packageTitle:
      fieldScope === "yeralti"
        ? "Yeraltı elektrik tesisleri saha paketi"
        : fieldScope === "enh"
          ? "Enerji nakil hattı proje paketi"
          : "Karma saha ve müteahhitlik proje paketi",
    serviceLabel:
      fieldScope === "yeralti" ? "Yeraltı Tesisleri" : "Enerji Nakil Hatları",
    servicePath: fieldServicePath,
    summary:
      "Güzergah, kablo/direk yapısı, mekanik koruma, saha koordinasyonu ve devreye alma planı birlikte değerlendirilmelidir.",
    process: "Güzergah keşfi sonrası 2-8 hafta",
    discovery: "Saha ve güzergah keşfi gerekli",
    metrics: [
      { label: "Kapsam", value: fieldScope === "karma" ? "Karma saha" : fieldScope },
      { label: "Güzergah", value: `${lineLength} m` },
      { label: "Öncelik", value: timelineLabels[timeline] },
    ],
    checklist: [
      "Güzergah krokisi veya saha koordinatları",
      "Bağlantı noktası, trafo ve hedef güç bilgisi",
      "Kazı, geçiş, mülkiyet ve izin durumları",
    ],
  };
}

function createWhatsappMessage({
  result,
  projectType,
  city,
  district,
  timeline,
  chargerPower,
  parkingCapacity,
  dailySessions,
  monthlyBill,
  roofArea,
  requestedPower,
  facilityType,
  signalCount,
  lineLength,
  fieldScope,
}: {
  result: QuoteResult;
  projectType: QuoteProjectType;
  city: string;
  district: string;
  timeline: Timeline;
  chargerPower: number;
  parkingCapacity: number;
  dailySessions: number;
  monthlyBill: number;
  roofArea: number;
  requestedPower: number;
  facilityType: string;
  signalCount: number;
  lineLength: number;
  fieldScope: FieldScope;
}) {
  const detailLines: string[] = [
    `Proje tipi: ${quoteProjectOptions.find((option) => option.id === projectType)?.title}`,
    `Lokasyon: ${city}${district ? ` / ${district}` : ""}`,
    `Zamanlama: ${timelineLabels[timeline]}`,
  ];

  if (projectType === "home") {
    detailLines.push(`Cihaz gücü: ${chargerPower} kW`, `Aylık seans: ${dailySessions}`);
  }

  if (projectType === "site-avm") {
    detailLines.push(
      `Otopark kapasitesi: ${parkingCapacity}`,
      `Günlük seans hedefi: ${dailySessions}`
    );
  }

  if (projectType === "factory") {
    detailLines.push(`Tesis tipi: ${facilityType}`, `Güç ihtiyacı: ${requestedPower} kW`);
  }

  if (projectType === "ges") {
    detailLines.push(
      `Aylık fatura: ${formatCurrency(monthlyBill)}`,
      `Çatı/saha alanı: ${roofArea} m²`
    );
  }

  if (projectType === "scada-ogag") {
    detailLines.push(`Tesis tipi: ${facilityType}`, `İzleme noktası: ${signalCount}`);
  }

  if (projectType === "field") {
    detailLines.push(`Saha kapsamı: ${fieldScope}`, `Güzergah uzunluğu: ${lineLength} m`);
  }

  return [
    "Merhaba, Wawa Power web sitesindeki teklif sihirbazından geldim.",
    `Önerilen paket: ${result.packageTitle}`,
    ...detailLines,
    "Bu senaryo için keşif/teklif süreci hakkında bilgi almak istiyorum.",
  ].join("\n");
}

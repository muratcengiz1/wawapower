"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Building2,
  Droplets,
  Factory,
  House,
  LandPlot,
  Store,
  type LucideIcon,
} from "lucide-react";

import { InquiryForm } from "@/components/shared/InquiryForm";
import { buttonClass } from "@/components/simulator/fields";
import {
  SolarQuestions,
  getErrors,
} from "@/components/simulator/SolarQuestions";
import { SolarResult } from "@/components/simulator/SolarResult";
import provinces from "@/data/provinces.json";
import { trackEvent } from "@/lib/analytics";
import { formatNumber } from "@/lib/solar-format";
import type {
  Place,
  ProvinceTables,
  SolarAnswers,
} from "@/lib/solar-simulator";

const places: {
  value: Place;
  label: string;
  text: string;
  Icon: LucideIcon;
}[] = [
  { value: "ev", label: "Müstakil ev", text: "Kendi çatınıza", Icon: House },
  {
    value: "apartman",
    label: "Apartman veya site",
    text: "Ortak çatıya",
    Icon: Building2,
  },
  {
    value: "isyeri",
    label: "İş yeri",
    text: "Dükkân, ofis, otel, okul",
    Icon: Store,
  },
  {
    value: "sanayi",
    label: "Sanayi tesisi",
    text: "Aboneliği “sanayi” olanlar",
    Icon: Factory,
  },
  {
    value: "sulama",
    label: "Tarımsal sulama",
    text: "Kuyu ve pompalar için",
    Icon: Droplets,
  },
  {
    value: "arazi",
    label: "Arazi",
    text: "Başka yerdeki tüketim için",
    Icon: LandPlot,
  },
];

const defaults: Omit<SolarAnswers, "place"> = {
  province: "konya",
  roofArea: null,
  roof: "egimli",
  direction: "g",
  monthlyKwh: null,
  contractKw: null,
  voltage: "AG",
  schedule: "gunduz6",
  unitPrice: null,
  tenant: false,
  flatsIncluded: false,
  flats: null,
  landDekar: null,
  landClass: "bilinmiyor",
  greatPlain: "bilinmiyor",
  consumer: "sanayi",
  irrigatedDekar: null,
  pressurised: true,
  irrigationLand: "bilinmiyor",
  ownsTwentyHectares: false,
  seasonMonths: 5,
  pumping: "surekli",
};

/** Summary of the answers for the contact form. */
function getMessage(answers: SolarAnswers, power: number | null) {
  const { place, roofArea, landDekar, irrigatedDekar, monthlyKwh, contractKw } =
    answers;
  const hasConsumption = place !== "arazi" || answers.consumer !== "yok";

  return [
    "GES simülatörünü doldurdum, fizibilite istiyorum.",
    `Yer: ${places.find(({ value }) => value === place)?.label}, ${provinces.find(({ slug }) => slug === answers.province)?.name}`,
    place === "arazi"
      ? landDekar && hasConsumption && `Arazi: ${formatNumber(landDekar)} dekar`
      : place === "sulama"
        ? irrigatedDekar &&
          `Sulanan alan: ${formatNumber(irrigatedDekar)} dekar`
        : roofArea && `Boş çatı alanı: ${formatNumber(roofArea)} m²`,
    place === "apartman" &&
      answers.flatsIncluded &&
      `Daire sayısı: ${answers.flats}`,
    hasConsumption &&
      monthlyKwh &&
      `${place === "apartman" && answers.flatsIncluded ? "Daire başına aylık" : "Aylık"} tüketim: ${formatNumber(monthlyKwh)} kWh`,
    hasConsumption &&
      contractKw &&
      `Sözleşme gücü: ${formatNumber(contractKw)} kW`,
    hasConsumption && power && `Simülatördeki güç: ${formatNumber(power)} kW`,
    answers.tenant &&
      ["ev", "isyeri", "sanayi"].includes(place) &&
      "Kiracıyım.",
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * Asks about the visitor's place and shows whether and how a solar plant fits there.
 */
export function SolarSimulator() {
  const [answers, setAnswers] = useState<SolarAnswers | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [power, setPower] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loaded, setLoaded] = useState<{
    province: string;
    tables: ProvinceTables;
  } | null>(null);
  const [hasFailed, setHasFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const questionsRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const province = answers?.province;
  useEffect(() => {
    if (!province) return;
    let isStale = false;
    setHasFailed(false);
    fetch(`/data/gunes/${province}.json`)
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<ProvinceTables>;
      })
      .then((tables) => {
        if (!isStale) setLoaded({ province, tables });
      })
      .catch(() => {
        if (!isStale) setHasFailed(true);
      });

    return () => {
      isStale = true;
    };
  }, [province, attempt]);

  const errors = answers ? getErrors(answers) : {};
  const isComplete = Object.keys(errors).length === 0;
  const isShown = isSubmitted && isComplete;
  const tables = loaded?.province === province ? loaded?.tables : undefined;

  const change = (changes: Partial<SolarAnswers>) => {
    setAnswers((current) => current && { ...current, ...changes });
    setPower(null);
  };

  const choosePlace = (place: Place) => {
    setAnswers((current) => ({ ...(current ?? defaults), place }));
    setPower(null);
    setIsSubmitted(false);
    setMessage(null);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitted(true);
    // Waits for the error texts or the result to be on the page.
    requestAnimationFrame(() => {
      const target = isComplete
        ? resultRef.current
        : questionsRef.current?.querySelector<HTMLInputElement>(
            "input[aria-invalid='true']",
          );
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: isComplete ? "start" : "center" });
    });
  };

  const request = (chosenPower: number | null) => {
    if (!answers) return;
    trackEvent("ges_calculator_cta_click", { place: answers.place });
    setMessage(getMessage(answers, chosenPower));
    requestAnimationFrame(() =>
      formRef.current?.scrollIntoView({ block: "start" }),
    );
  };

  return (
    <div className="space-y-8">
      <form
        ref={questionsRef}
        onSubmit={submit}
        noValidate
        className="panel p-5 sm:p-8"
      >
        <fieldset>
          <legend className="text-2xl font-semibold">
            Güneş sistemini nereye kuracaksınız?
          </legend>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {places.map(({ value, label, text, Icon }) => (
              <label key={value} className="cursor-pointer">
                <input
                  type="radio"
                  name="yer"
                  checked={answers?.place === value}
                  onChange={() => choosePlace(value)}
                  className="peer sr-only"
                />
                <span className="flex h-full flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-secondary/50 peer-checked:border-secondary peer-checked:bg-secondary/5 peer-checked:ring-1 peer-checked:ring-secondary peer-focus-visible:ring-4 peer-focus-visible:ring-secondary/20 sm:flex-row sm:items-center">
                  <Icon
                    className="size-6 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-slate-900 sm:text-base">
                      {label}
                    </span>
                    <span className="mt-0.5 block text-sm leading-5 text-slate-500">
                      {text}
                    </span>
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {answers ? (
          <div className="mt-10 border-t border-slate-200 pt-8">
            <SolarQuestions
              answers={answers}
              errors={isSubmitted ? errors : {}}
              onChange={change}
            />
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button type="submit" className={buttonClass}>
                Sonucu göster
              </button>
              <p className="text-sm leading-6 text-slate-500">
                Hesap cihazınızda yapılır. Tüketim ve alan bilgileriniz, siz
                form göndermedikçe bize ulaşmaz.
              </p>
            </div>
          </div>
        ) : null}
      </form>

      {answers && isShown ? (
        <section className="panel p-5 sm:p-8">
          <h2
            ref={resultRef}
            tabIndex={-1}
            className="scroll-mt-28 text-3xl font-semibold outline-none"
          >
            Sonucunuz
          </h2>
          <div className="mt-6">
            {tables ? (
              <SolarResult
                answers={answers}
                tables={tables}
                power={power}
                onPowerChange={setPower}
                onRequest={request}
              />
            ) : (
              <p
                className="text-sm leading-6 text-slate-600"
                aria-live="polite"
              >
                {hasFailed ? (
                  <>
                    Güneş verisi yüklenemedi.{" "}
                    <button
                      type="button"
                      onClick={() => setAttempt((count) => count + 1)}
                      className="font-medium text-secondary underline underline-offset-4"
                    >
                      Yeniden deneyin
                    </button>
                  </>
                ) : (
                  "Güneş verisi yükleniyor…"
                )}
              </p>
            )}
          </div>
        </section>
      ) : null}

      {message !== null ? (
        <div ref={formRef} className="scroll-mt-28">
          <InquiryForm
            title="Fizibilite isteyin"
            description="Yanıtlarınız mesaj alanında. Göndermeden önce değiştirebilirsiniz."
            submitLabel="Fizibilite Talebi Gönder"
            defaultServiceType="ges-danismanlik"
            defaultMessage={message}
          />
        </div>
      ) : null}
    </div>
  );
}

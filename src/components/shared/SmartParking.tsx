"use client";

import { useState } from "react";
import Image from "next/image";

import { FigurePins, PinNumber } from "@/components/shared/FigurePins";
import marks from "@/data/illustration-pins.json";
import { cn } from "@/lib/utils";

const BAYS = [1, 2, 3, 4, 5, 6];
/** Example values: power set aside for charging, and the most one charger gives. */
const SHARED_KW = 44;
const CHARGER_KW = 11;

const parts = [
  {
    title: "Elektrik panosu",
    description: "Şarj hattının beslendiği ve korunduğu yer.",
  },
  {
    title: "Yük yönetimi",
    description: "Ayrılan gücü bağlı araçlara paylaştırır, sınırı aştırmaz.",
  },
  {
    title: "Şarj cihazları",
    description: "Her park yerinin tüketimi ayrı ölçülür.",
  },
  {
    title: "Site sakini",
    description: "Yetkili kullanıcı olarak aracını şarj eder, kendi kullanımını görür.",
  },
  {
    title: "Yönetim paneli",
    description: "Kullanım raporları ve ücretlendirme yöneticinin ekranındadır.",
  },
];

const kw = (value: number) =>
  value.toLocaleString("tr-TR", { maximumFractionDigits: 1 });

/**
 * Shared car park of an apartment block: what the parts do, and how the
 * available power is split when more cars are connected.
 */
export function SmartParking() {
  const [cars, setCars] = useState(BAYS.length);
  const perCar = Math.min(CHARGER_KW, SHARED_KW / cars);
  const total = perCar * cars;
  const wanted = CHARGER_KW * cars;
  const { width, height, pins } = marks.parking;

  return (
    <section className="panel overflow-hidden" aria-labelledby="akilli-otopark">
      <div className="grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="bg-gradient-to-b from-[#EEF4FB] to-transparent lg:flex lg:items-center lg:bg-gradient-to-r">
          <div className="relative w-full">
            <Image
              src="/images/otopark/zemin.svg"
              alt="Apartmanın önündeki altı araçlık ortak otopark: duvarda pano, yük yönetimi ve şarj cihazları; solda yönetim panelini izleyen yönetici, önde telefonundan şarjını takip eden site sakini."
              width={width}
              height={height}
              className="h-auto w-full"
            />
            {BAYS.map((bay) => (
              <Image
                key={bay}
                src={`/images/otopark/arac-${bay}.svg`}
                alt=""
                width={width}
                height={height}
                className={cn(
                  "absolute inset-0 size-full transition-opacity duration-500 motion-reduce:transition-none",
                  bay <= cars ? "opacity-100" : "opacity-0"
                )}
              />
            ))}
            <Image
              src="/images/otopark/on.svg"
              alt=""
              width={width}
              height={height}
              className="absolute inset-0 size-full"
            />
            <FigurePins pins={pins} />
          </div>
        </div>

        <div className="space-y-7 p-6 sm:p-8">
          <h2 id="akilli-otopark" className="text-balance text-3xl font-semibold">
            Site yöneticileri için akıllı otopark kurgusu
          </h2>
          <ol className="space-y-4">
            {parts.map((part, index) => (
              <li key={part.title} className="flex gap-3">
                <span aria-hidden="true" className="flex pt-0.5">
                  <PinNumber number={index + 1} />
                </span>
                <div>
                  <h3 className="font-semibold">{part.title}</h3>
                  <p className="text-sm leading-6 text-slate-600">{part.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <fieldset className="rounded-3xl bg-slate-50 p-5">
            <legend className="float-left w-full font-semibold">Kaç araç şarjda?</legend>
            <div className="clear-both grid grid-cols-6 gap-1.5 pt-3">
              {BAYS.map((count) => (
                <button
                  key={count}
                  type="button"
                  aria-pressed={count === cars}
                  onClick={() => setCars(count)}
                  className={cn(
                    "h-11 rounded-xl text-base font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary",
                    count === cars
                      ? "bg-secondary text-white"
                      : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
                  )}
                >
                  {count}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="mt-5">
              <p className="flex items-baseline justify-between gap-3">
                <span className="text-sm text-slate-600">Araç başına</span>
                <span className="text-2xl font-bold text-slate-900">{kw(perCar)} kW</span>
              </p>
              <div
                aria-hidden="true"
                className="mt-3 flex h-3 gap-0.5 overflow-hidden rounded-full bg-slate-200"
              >
                {BAYS.slice(0, cars).map((bay) => (
                  <span
                    key={bay}
                    className="bg-accent transition-[width] duration-500 motion-reduce:transition-none"
                    style={{ width: `${(perCar / SHARED_KW) * 100}%` }}
                  />
                ))}
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Toplam {kw(total)} kW.{" "}
                {wanted > SHARED_KW
                  ? `Yük yönetimi olmasaydı ${kw(wanted)} kW gerekirdi.`
                  : "Her araç tam güç alıyor."}
              </p>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              Örnek hesap: şarja ayrılan güç {SHARED_KW} kW, cihaz başına en fazla{" "}
              {CHARGER_KW} kW.
            </p>
          </fieldset>
        </div>
      </div>
    </section>
  );
}

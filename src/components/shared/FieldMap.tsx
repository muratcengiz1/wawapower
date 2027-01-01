import Image from "next/image";

import { FigurePins, PinNumber } from "@/components/shared/FigurePins";
import marks from "@/data/illustration-pins.json";

const fields = [
  "Elektrikli araç şarj istasyonları",
  "Yenilenebilir enerji santralleri",
  "SCADA yapım işleri",
  "OG-AG elektrik şebekesi",
  "Yeraltı tesisleri",
  "Enerji nakil hatları",
];

/**
 * One landscape that shows the six fields of work and the field team.
 */
export function FieldMap() {
  return (
    <figure className="panel overflow-hidden">
      <div className="relative bg-gradient-to-b from-[#EEF4FB] to-transparent">
        <Image
          src="/images/hakkimizda-saha.svg"
          alt="Plan masası başındaki saha ekibi; çevresinde güneş santrali, şarj istasyonu, kumanda binası, trafo, yeraltı kabloları ve enerji nakil hattı."
          width={marks.about.width}
          height={marks.about.height}
          priority
          className="h-auto w-full"
        />
        <FigurePins pins={marks.about.pins} />
      </div>
      <figcaption className="px-5 pb-6 pt-2 sm:px-8 sm:pb-8">
        <p className="text-xl font-semibold text-slate-900">
          Konya merkezli ekip, sahaya yakın kararlar
        </p>
        <ol className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {fields.map((field, index) => (
            <li key={field} className="flex items-center gap-3 text-sm text-slate-700">
              <span aria-hidden="true" className="flex">
                <PinNumber number={index + 1} />
              </span>
              {field}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

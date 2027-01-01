"use client";

import provinces from "@/data/provinces.json";
import {
  ChoiceField,
  NumberField,
  SelectField,
} from "@/components/simulator/fields";
import type { SolarAnswers } from "@/lib/solar-simulator";

export type SolarErrors = Partial<Record<keyof SolarAnswers, string>>;

/** Answers that are still needed before anything can be calculated. */
export function getErrors(answers: SolarAnswers): SolarErrors {
  const { place, consumer, flatsIncluded } = answers;
  if (place === "arazi" && consumer === "yok") return {};

  const errors: SolarErrors = {};
  if (place === "arazi") {
    if (!answers.landDekar) errors.landDekar = "Arazinizin büyüklüğünü yazın.";
  } else if (place === "sulama") {
    if (!answers.irrigatedDekar)
      errors.irrigatedDekar = "Suladığınız alanı yazın.";
  } else if (!answers.roofArea) {
    errors.roofArea = "Boş çatı alanını yazın.";
  }
  if (!answers.monthlyKwh) errors.monthlyKwh = "Aylık tüketimi yazın.";
  if (place === "apartman" && flatsIncluded && !answers.flats) {
    errors.flats = "Daire sayısını yazın.";
  }

  return errors;
}

const yesNo = [
  { value: true, label: "Evet" },
  { value: false, label: "Hayır" },
];

const provinceOptions = provinces.map(({ slug, name }) => ({
  value: slug,
  label: name,
}));

/**
 * Questions that fit the chosen place.
 */
export function SolarQuestions({
  answers,
  errors,
  onChange,
}: {
  answers: SolarAnswers;
  errors: SolarErrors;
  onChange: (changes: Partial<SolarAnswers>) => void;
}) {
  const { place, consumer } = answers;
  const isLand = place === "arazi";
  const isIrrigation = place === "sulama";
  const isRoof = !isLand && !isIrrigation;
  const isBusiness =
    place === "isyeri" ||
    place === "sanayi" ||
    (isLand && (consumer === "sanayi" || consumer === "isyeri"));
  const hasConsumption = !isLand || consumer !== "yok";

  return (
    <div className="space-y-10">
      <section className="space-y-5">
        <h3 className="text-xl font-semibold">Yeriniz</h3>
        <div className="grid gap-x-6 gap-y-6 md:grid-cols-2">
          <SelectField
            label="İl"
            value={answers.province}
            options={provinceOptions}
            onChange={(province) => onChange({ province })}
          />
          {isRoof ? (
            <>
              <NumberField
                label="Boş çatı alanı"
                unit="m²"
                hint="Baca, klima ve gölgede kalan yerleri saymayın."
                value={answers.roofArea}
                error={errors.roofArea}
                onChange={(roofArea) => onChange({ roofArea })}
              />
              <ChoiceField
                label="Çatı tipi"
                value={answers.roof}
                options={[
                  { value: "egimli", label: "Eğimli, kiremit" },
                  { value: "azEgimli", label: "Az eğimli, sac" },
                  { value: "duz", label: "Düz, beton" },
                ]}
                onChange={(roof) => onChange({ roof })}
              />
              {answers.roof === "duz" ? null : (
                <ChoiceField
                  label="Panellerin bakacağı yön"
                  hint="Çatınızın en çok güneş alan yüzünü seçin."
                  value={answers.direction}
                  options={[
                    { value: "g", label: "Güney" },
                    { value: "gd", label: "Güneydoğu" },
                    { value: "gb", label: "Güneybatı" },
                    { value: "d", label: "Doğu" },
                    { value: "b", label: "Batı" },
                  ]}
                  onChange={(direction) => onChange({ direction })}
                />
              )}
              {place === "apartman" ? null : (
                <ChoiceField
                  label="Burada kiracı mısınız?"
                  value={answers.tenant}
                  options={yesNo}
                  onChange={(tenant) => onChange({ tenant })}
                />
              )}
            </>
          ) : null}
          {isLand ? (
            <>
              <ChoiceField
                label="Arazinin sınıfı"
                hint="Sınıfı il tarım ve orman müdürlüğü belirler. Tapuda yazmaz."
                value={answers.landClass}
                options={[
                  { value: "bilinmiyor", label: "Bilmiyorum" },
                  {
                    value: "kuruMarjinal",
                    label: "Kuru marjinal tarım arazisi",
                  },
                  {
                    value: "diger",
                    label: "Diğer tarım arazisi (sulu, mutlak, dikili)",
                  },
                  { value: "tarimDisi", label: "Tarım arazisi değil" },
                ]}
                onChange={(landClass) => onChange({ landClass })}
              />
              {answers.landClass === "tarimDisi" ? null : (
                <ChoiceField
                  label="Büyük ova koruma alanında mı?"
                  value={answers.greatPlain}
                  options={[
                    { value: "bilinmiyor", label: "Bilmiyorum" },
                    { value: "evet", label: "Evet" },
                    { value: "hayir", label: "Hayır" },
                  ]}
                  onChange={(greatPlain) => onChange({ greatPlain })}
                />
              )}
              <ChoiceField
                label="Elektriği nerede kullanacaksınız?"
                hint="Size ait bir abonelik olmalı. Arazide olması gerekmez."
                value={consumer}
                options={[
                  { value: "sanayi", label: "Sanayi tesisimde" },
                  { value: "isyeri", label: "İş yerimde" },
                  { value: "ev", label: "Evimde" },
                  { value: "yok", label: "Kullanmayacağım, satacağım" },
                ]}
                onChange={(next) => onChange({ consumer: next })}
              />
              {hasConsumption ? (
                <NumberField
                  label="Arazinin büyüklüğü"
                  unit="dekar"
                  hint="1 dekar 1.000 metrekaredir."
                  value={answers.landDekar}
                  error={errors.landDekar}
                  onChange={(landDekar) => onChange({ landDekar })}
                />
              ) : null}
            </>
          ) : null}
          {isIrrigation ? (
            <>
              <NumberField
                label="Suladığınız alan"
                unit="dekar"
                hint="Paneller bu alanın en çok yüzde 1,5’ini kaplayabilir."
                value={answers.irrigatedDekar}
                error={errors.irrigatedDekar}
                onChange={(irrigatedDekar) => onChange({ irrigatedDekar })}
              />
              <ChoiceField
                label="Yağmurlama veya damla sulama kullanıyor musunuz?"
                value={answers.pressurised}
                options={yesNo}
                onChange={(pressurised) => onChange({ pressurised })}
              />
              <ChoiceField
                label="Panellerin duracağı arazinin sınıfı"
                value={answers.irrigationLand}
                options={[
                  { value: "bilinmiyor", label: "Bilmiyorum" },
                  { value: "degerli", label: "Mutlak, özel ürün veya dikili" },
                  { value: "marjinal", label: "Marjinal" },
                ]}
                onChange={(irrigationLand) => onChange({ irrigationLand })}
              />
              {answers.irrigationLand === "marjinal" ? null : (
                <ChoiceField
                  label="Size ait en az 200 dekar tarım arazisi var mı?"
                  hint="Kiraladığınız arazi sayılmaz."
                  value={answers.ownsTwentyHectares}
                  options={yesNo}
                  onChange={(ownsTwentyHectares) =>
                    onChange({ ownsTwentyHectares })
                  }
                />
              )}
            </>
          ) : null}
        </div>
      </section>

      {hasConsumption ? (
        <section className="space-y-5">
          <h3 className="text-xl font-semibold">Elektrik tüketiminiz</h3>
          <div className="grid gap-x-6 gap-y-6 md:grid-cols-2">
            {place === "apartman" ? (
              <ChoiceField
                label="Elektrik ne için kullanılacak?"
                value={answers.flatsIncluded}
                options={[
                  { value: false, label: "Ortak alanlar" },
                  { value: true, label: "Bütün daireler" },
                ]}
                onChange={(flatsIncluded) => onChange({ flatsIncluded })}
              />
            ) : null}
            {place === "apartman" && answers.flatsIncluded ? (
              <NumberField
                label="Daire sayısı"
                unit="daire"
                value={answers.flats}
                error={errors.flats}
                onChange={(flats) => onChange({ flats })}
              />
            ) : null}
            <NumberField
              label={
                isIrrigation
                  ? "Sezonda aylık tüketim"
                  : place === "apartman" && answers.flatsIncluded
                    ? "Bir dairenin aylık tüketimi"
                    : "Aylık tüketim"
              }
              unit="kWh"
              hint={
                isIrrigation
                  ? "Faturanızda kWh olarak yazar. Yalnızca sezon aylarının ortalamasını alın."
                  : "Faturanızda kWh olarak yazar. Son 12 ayın ortalaması en doğru sonucu verir."
              }
              value={answers.monthlyKwh}
              error={errors.monthlyKwh}
              onChange={(monthlyKwh) => onChange({ monthlyKwh })}
            />
            {isIrrigation ? (
              <>
                <SelectField
                  label="Sulama sezonu"
                  value={answers.seasonMonths}
                  options={[
                    { value: 4, label: "4 ay, haziran–eylül" },
                    { value: 5, label: "5 ay, mayıs–eylül" },
                    { value: 6, label: "6 ay, nisan–eylül" },
                    { value: 7, label: "7 ay, nisan–ekim" },
                  ]}
                  onChange={(seasonMonths) => onChange({ seasonMonths })}
                />
                <ChoiceField
                  label="Pompa ne zaman çalışıyor?"
                  value={answers.pumping}
                  options={[
                    { value: "gunduz", label: "Gündüz" },
                    { value: "surekli", label: "Gece gündüz" },
                    { value: "gece", label: "Gece" },
                  ]}
                  onChange={(pumping) => onChange({ pumping })}
                />
              </>
            ) : null}
            {isBusiness ? (
              <SelectField
                label="Çalışma saatleri"
                hint="Güneş varken ne kadar çok tüketirseniz kazancınız o kadar artar."
                value={answers.schedule}
                options={[
                  { value: "gunduz5", label: "Hafta içi, gündüz" },
                  { value: "gunduz6", label: "Haftada 6 gün, gündüz" },
                  { value: "uzun", label: "Her gün, 10.00–22.00" },
                  { value: "surekli", label: "Gece gündüz, her gün" },
                  { value: "okul", label: "Okul, yaz tatilli" },
                ]}
                onChange={(schedule) => onChange({ schedule })}
              />
            ) : null}
            <NumberField
              label="Sözleşme gücü"
              unit="kW"
              optional
              hint="Kurabileceğiniz en büyük gücü belirler. Bağlantı anlaşmanızda yazar."
              value={answers.contractKw}
              onChange={(contractKw) => onChange({ contractKw })}
            />
            {isBusiness || isIrrigation ? (
              <ChoiceField
                label="Gerilim seviyesi"
                hint="Faturanızda yazar. Emin değilseniz alçak gerilimi seçin."
                value={answers.voltage}
                options={[
                  { value: "AG", label: "Alçak gerilim (AG)" },
                  { value: "OG", label: "Orta gerilim (OG)" },
                ]}
                onChange={(voltage) => onChange({ voltage })}
              />
            ) : null}
            {(isBusiness || isIrrigation) && !isLand ? (
              <NumberField
                label="Elektrik birim fiyatınız"
                unit="TL/kWh"
                optional
                decimal
                hint="Tedarikçinizle özel anlaşmanız varsa yazın. Enerji ve dağıtım toplamı, vergiler hariç."
                value={answers.unitPrice}
                onChange={(unitPrice) => onChange({ unitPrice })}
              />
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}

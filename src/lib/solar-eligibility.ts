import type { SolarSource } from "@/data/solar-rules";
import { AREA_PER_KW } from "@/data/solar-rules";
import {
  getYearlyConsumption,
  type PowerLimits,
  type SolarAnswers,
} from "@/lib/solar-simulator";

/** "engel" stops the project, "sart" has to be met first, "uygun" and "bilgi" are good to know. */
export type CheckLevel = "engel" | "sart" | "uygun" | "bilgi";

export interface SolarCheck {
  level: CheckLevel;
  title: string;
  text: string;
  source?: SolarSource;
  article?: string;
}

const format = (value: number) =>
  value.toLocaleString("tr-TR", { maximumFractionDigits: 1 });

function getRoofChecks(answers: SolarAnswers): SolarCheck[] {
  const { place, tenant, flatsIncluded } = answers;
  const checks: SolarCheck[] = [];

  if (place === "apartman") {
    checks.push({
      level: "sart",
      title: "Kat maliklerinin izni gerekir",
      text: "Çatı ortak alandır. Kurulum için Kat Mülkiyeti Kanunu’na göre muvafakat alınır.",
      source: "imar",
      article: "md. 59/2",
    });
    checks.push(
      flatsIncluded
        ? {
            level: "sart",
            title: "Dairelerin tüketimi birleştirilmeli",
            text: "Bunun için tüketim tek bir ortak sayaçla ölçülebilmeli ya da bina tek ruhsatla yapılmış olmalı. Dağıtım şirketine yazılı başvuru yapılır.",
            source: "lisanssiz",
            article: "md. 29",
          }
        : {
            level: "uygun",
            title: "Ortak alan aboneliği kullanılabilir",
            text: "Asansör, hidrofor ve aydınlatma tüketimi için kurulan sistem ortak alan aboneliğine bağlanır.",
            source: "lisanssiz",
            article: "md. 5",
          },
    );
  } else if (tenant) {
    checks.push({
      level: "sart",
      title: "Mal sahibiyle yazılı anlaşma yapın",
      text: "Çatı size ait değil. Sistem 20 yıldan uzun çalışabilir, bu yüzden kira süresini ve taşınma durumunu baştan yazıya dökün.",
    });
  }

  checks.push({
    level: "bilgi",
    title: "Yapı ruhsatı aranmaz, belediyenin izni aranır",
    text: "Binanın kendi ihtiyacı için kurulan ve taşıyıcı sistemi etkilemeyen güneş sistemi ruhsata tabi değildir. Uygulama projesi ve taahhütname belediyeye sunulur.",
    source: "imar",
    article: "md. 59/2",
  });

  return checks;
}

function getLandChecks(answers: SolarAnswers, power: number): SolarCheck[] {
  const { landClass, greatPlain, landDekar, consumer } = answers;
  const checks: SolarCheck[] = [];
  const isFarmland = landClass !== "tarimDisi";

  if (consumer === "yok") {
    checks.push({
      level: "engel",
      title: "Bağlanacak bir tüketim tesisi yok",
      text: "Lisanssız santral size ait bir aboneliğin tüketimi için kurulur. Hiç tüketim yoksa şebekeye verilen elektriğe ödeme yapılmaz.",
      source: "lisanssiz",
      article: "md. 28",
    });
  } else {
    checks.push({
      level: "uygun",
      title: "Santral tüketim tesisinden uzakta olabilir",
      text: "Arazi başka bir ilde olsa bile size ait tesisin tüketimi için üretim yapabilirsiniz.",
      source: "lisanssiz",
      article: "md. 5",
    });
  }

  if (landClass === "diger") {
    checks.push({
      level: "engel",
      title: "Arazi sınıfı güneş santraline kapalı",
      text: "Santral kurulacak alan kuru marjinal tarım arazisi olmalı. Mutlak, özel ürün, dikili ve sulu arazilerde başvuru gündeme alınmaz.",
      source: "tarim",
      article: "md. 7",
    });
  } else if (landClass === "bilinmiyor") {
    checks.push({
      level: "sart",
      title: "Önce arazi sınıfını öğrenin",
      text: "Sınıfı il tarım ve orman müdürlüğünün etüt raporu belirler. Kuru marjinal çıkmazsa santral kurulamaz. Tapudaki “tarla” sözü bu sınıfı göstermez.",
      source: "tarim",
      article: "md. 7",
    });
  } else if (landClass === "kuruMarjinal") {
    checks.push({
      level: "sart",
      title: "Tarım dışı kullanım izni alın",
      text: "İzni valilik verir. Toprak koruma projesi hazırlanır ve bu projeye uyulur.",
      source: "tarim",
      article: "md. 14",
    });
    if (landDekar && landDekar < 20) {
      checks.push({
        level: "sart",
        title: "20 dekardan küçük parsele dikkat",
        text: "Daha verimli arazilerin içinde kalan küçük marjinal parçalar, çevresindeki arazinin sınıfında kabul edilir.",
        source: "tarim",
        article: "md. 6",
      });
    }
  } else {
    checks.push({
      level: "sart",
      title: "İmar durumunu sorun",
      text: "Arazinizin tarım dışı olduğunu belgeleyin. Belediyeden ya da il özel idaresinden imar durumunu öğrenin.",
    });
  }

  if (isFarmland && greatPlain === "evet") {
    checks.push({
      level: "engel",
      title: "Büyük ova koruma alanı",
      text: "Bu alandaki tarım arazileri kural olarak başka amaçla kullanılamaz. İstisna, iki bakanlığın ortak kamu yararı kararıdır.",
      source: "tarim",
      article: "md. 15",
    });
  } else if (isFarmland && greatPlain === "bilinmiyor") {
    checks.push({
      level: "sart",
      title: "Büyük ova sınırını sorgulayın",
      text: "Parsel koruma alanındaysa yol büyük ölçüde kapalıdır. Bilgiyi il tarım ve orman müdürlüğü verir.",
      source: "tarim",
      article: "md. 15",
    });
  }

  const hectares = (power * AREA_PER_KW.land) / 10_000;
  if (hectares >= 7.5) {
    checks.push({
      level: "sart",
      title:
        hectares >= 25 ? "ÇED raporu gerekir" : "ÇED ön incelemesi gerekir",
      text: `Bu güç yaklaşık ${format(hectares)} hektar yer kaplar. Eşikler ön inceleme için 7,5, rapor için 25 hektardır.`,
      source: "ced",
    });
  }

  return checks;
}

function getIrrigationChecks(answers: SolarAnswers): SolarCheck[] {
  const { pressurised, irrigationLand, ownsTwentyHectares, irrigatedDekar } =
    answers;
  const checks: SolarCheck[] = [
    pressurised
      ? {
          level: "uygun",
          title: "Basınçlı sulama şartı sağlanıyor",
          text: "Sulama için güneş sistemi izni yalnızca basınçlı sulama kullanan üreticilere verilir.",
          source: "tarim",
          article: "ek 15",
        }
      : {
          level: "engel",
          title: "Basınçlı sulama şart",
          text: "İzin yalnızca yağmurlama veya damla gibi basınçlı sulama kullanan üreticilere verilir.",
          source: "tarim",
          article: "ek 15",
        },
    {
      level: "sart",
      title: "Üç belge gerekir",
      text: "Valilik izni, DSİ onay belgesi ve tarımsal üretimi bırakmayacağınıza dair noter onaylı taahhütname.",
      source: "tarim",
      article: "ek 1 ve ek 15",
    },
  ];

  if (irrigationLand !== "marjinal" && !ownsTwentyHectares) {
    checks.push({
      level: "sart",
      title: "Sabit sistem yerine seyyar sistem",
      text:
        irrigationLand === "degerli"
          ? "Mutlak, özel ürün ve dikili arazide sabit sistem için size ait en az 200 dekar tarım arazisi aranır. Kiralık arazi sayılmaz."
          : "Araziniz mutlak, özel ürün veya dikili çıkarsa sabit sistem için size ait en az 200 dekar tarım arazisi aranır. Önce sınıfı öğrenin.",
      source: "tarim",
      article: "ek 1",
    });
  }
  if (irrigatedDekar) {
    checks.push({
      level: "bilgi",
      title: `Panel alanı en çok ${format(irrigatedDekar * 15)} m²`,
      text: "Sistem, sulanan arazinin yüzde 1,5’inden fazla yer kaplayamaz.",
      source: "tarim",
      article: "ek 1",
    });
  }
  checks.push({
    level: "bilgi",
    title: "Fazla elektriğe ödeme yapılmaz",
    text: "Pompa çalışmazken ve sezon dışında üretilen elektrik şebekeye bedelsiz gider. Gücü sezondaki tüketiminize göre seçin.",
    source: "lisanssiz",
    article: "md. 11 ve 26",
  });

  return checks;
}

function getPowerChecks(
  answers: SolarAnswers,
  { factor, contract }: PowerLimits,
  power: number,
  production: number,
): SolarCheck[] {
  const { place, contractKw } = answers;
  const isHome = place === "ev" || place === "apartman";
  const checks: SolarCheck[] = [
    contractKw && contract
      ? {
          level: "uygun",
          title: `Güç sınırınız ${format(contract)} kW`,
          text:
            factor === 2
              ? "Sanayi tesisleri, bağlantı anlaşmasındaki sözleşme gücünün iki katına kadar kurabilir."
              : "Sistem, bağlantı anlaşmanızdaki sözleşme gücünü geçemez.",
          source: "lisanssiz",
          article: place === "sulama" ? "md. 11" : "md. 5",
        }
      : {
          level: "sart",
          title: "Sözleşme gücünüzü öğrenin",
          text: `Sistem, bağlantı anlaşmanızdaki sözleşme gücünü${factor === 2 ? "n iki katını" : ""} geçemez. Dağıtım şirketinden öğrenip yukarıya yazın.`,
          source: "lisanssiz",
          article: place === "sulama" ? "md. 11" : "md. 5",
        },
  ];

  if (power > 0 && power <= 25 && place !== "arazi" && place !== "sulama") {
    checks.push({
      level: "uygun",
      title: "Kısa başvuru yolu açık",
      text: "25 kW’a kadar olan çatı sistemlerinde tip proje kullanılır. Başvuruyu komisyon beklenmeden dağıtım şirketi sonuçlandırır.",
      source: "lisanssiz",
      article: "md. 11 ve 12",
    });
  }
  if (place !== "arazi" && (isHome || answers.voltage === "AG")) {
    checks.push({
      level: "bilgi",
      title: "Mahalledeki trafoda yer olmalı",
      text: "Alçak gerilimden bağlanan santrallerin toplamı, dağıtım şirketine ait trafonun gücünün yarısını geçemez. Boş yer olup olmadığını dağıtım şirketine sorun.",
      source: "lisanssiz",
      article: "md. 7",
    });
  }
  if (isHome && power > 0 && power <= 50) {
    checks.push({
      level: "uygun",
      title: "Elektrik satışı için vergi muaflığı var",
      text: "Konut çatısındaki 50 kW’a kadar tek sistem, esnaf muaflığı kapsamındadır. Kiracılar ve ortak alan sistemleri de dahildir.",
      source: "vergi",
      article: "md. 9",
    });
  }
  if (!isHome && place !== "sulama" && answers.consumer !== "ev") {
    const limit = 2 * getYearlyConsumption(answers);
    if (production > limit) {
      checks.push({
        level: "sart",
        title: "Yıllık üretim sınırı aşılıyor",
        text: `Tüketiminizin iki katını, yani ${format(Math.round(limit))} kWh’yi geçen üretimden doğan fazlaya ödeme yapılmaz.`,
        source: "lisanssiz",
        article: "md. 26",
      });
    }
  }

  return checks;
}

const ORDER: CheckLevel[] = ["engel", "sart", "uygun", "bilgi"];

/** Legal conditions that follow from the answers, most serious first. */
export function getChecks(
  answers: SolarAnswers,
  limits: PowerLimits,
  power: number,
  production: number,
): SolarCheck[] {
  const hasConsumer = answers.place !== "arazi" || answers.consumer !== "yok";
  const checks = [
    ...(answers.place === "arazi"
      ? getLandChecks(answers, power)
      : answers.place === "sulama"
        ? getIrrigationChecks(answers)
        : getRoofChecks(answers)),
    ...(hasConsumer ? getPowerChecks(answers, limits, power, production) : []),
  ];

  return checks.sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level));
}

/** Steps to follow, in order. */
export function getSteps(
  { place, landClass }: SolarAnswers,
  power: number,
): string[] {
  const application =
    power > 25 || place === "arazi" || place === "sulama"
      ? "Dağıtım şirketine elektronik başvuru yapılır. Evraklar ertesi ayın ilk 20 gününde, teknik uygunluk bir sonraki ayın ilk 20 gününde incelenir."
      : "Dağıtım şirketine elektronik başvuru yapılır. 25 kW’a kadar başvuruyu şirket kendisi sonuçlandırır.";
  const approval =
    "Çağrı mektubu gelince proje onayı için bir yılınız olur. Onaydan sonra bağlantı anlaşması imzalanır.";
  const finish =
    "Kurulum yapılır, kabul tamamlanır ve sistem devreye girer. Fazla elektrik on yıl boyunca satın alınır.";

  if (place === "sulama") {
    return [
      "Sulama sezonundaki elektrik tüketiminizi ve sözleşme gücünüzü belirleyin.",
      "Arazi sınıfını il tarım ve orman müdürlüğünden öğrenin.",
      "Valilik iznini, DSİ onay belgesini ve noter taahhütnamesini hazırlayın.",
      application,
      approval,
      "Kurulum yapılır, kabul tamamlanır ve sistem devreye girer.",
    ];
  }
  if (place === "arazi") {
    return [
      "Santralin bağlanacağı aboneliğin tüketimini ve sözleşme gücünü belirleyin.",
      landClass === "tarimDisi"
        ? "Parselin imar durumunu yazılı olarak alın."
        : "Büyük ova durumunu sorgulayın ve arazi sınıfı tespiti isteyin. Uygun çıkmazsa başka masrafa girmeyin.",
      "Dağıtım şirketine bölgede yeni santral için yer olup olmadığını sorun.",
      landClass === "tarimDisi"
        ? application
        : `Tarım dışı kullanım iznini alın. ${application}`,
      approval,
      finish,
    ];
  }

  return [
    "Dağıtım şirketinden son 24 ayın tüketim belgesini ve sözleşme gücünüzü isteyin.",
    place === "apartman"
      ? "Kat maliklerinin iznini yazılı olarak alın."
      : "Yerinde keşif yaptırın: gölge, çatının durumu ve panoya olan mesafe ölçülür.",
    "Çatının taşıma gücünü bir inşaat mühendisine kontrol ettirin.",
    application,
    approval,
    finish,
  ];
}

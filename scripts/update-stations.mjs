/**
 * Rebuilds src/data/konya-stations.json from EPDK's public charging station register.
 *
 *   node scripts/update-stations.mjs            asks EPDK once
 *   node scripts/update-stations.mjs list.json  uses a saved answer
 *
 * EPDK limits how often the list may be asked for. When it answers 429 the script stops and prints
 * how long to wait.
 */
import fs from "node:fs";
import https from "node:https";

const SOURCE = "https://apigateway.epdk.gov.tr/sarjIstasyonlari";
const OUTPUT = new URL("../src/data/konya-stations.json", import.meta.url);
const DISTRICTS =
  "Ahırlı Akören Akşehir Altınekin Beyşehir Bozkır Cihanbeyli Çeltik Çumra Derbent Derebucak Doğanhisar Emirgazi Ereğli Güneysınır Hadim Halkapınar Hüyük Ilgın Kadınhanı Karapınar Karatay Kulu Meram Sarayönü Selçuklu Seydişehir Taşkent Tuzlukçu Yalıhüyük Yunak".split(
    " "
  );
/** Edges of the province: south, north, west and east. */
const PROVINCE = [36.6, 39.35, 31.2, 34.5];
const ACRONYMS = new Set(
  "AC AKF AVM AŞ A.Ş. BP CV CW DC ECON EKA ENH EPSIS FLZ LPG MFC MM MYZCO OPET OSB PO RHG TCDD TP TŞOF TÜVTURK YHT ZES".split(" ")
);
/** Spellings in the register that the letter rules cannot put right. */
const WORDS = {
  aş: "AŞ",
  chargıng: "Charging",
  dıamond: "Diamond",
  hyundaı: "Hyundai",
  kulesıte: "Kulesite",
  lnn: "Inn",
  multı: "Multi",
  pırömer: "Pirömer",
  prkı: "Parkı",
  soıl: "Soil",
  turızm: "Turizm",
  vehıcles: "Vehicles",
  ve: "ve",
};
const BRANDS = { "ENERGY CHARGING OPERATOR NETWORK ECON": "ECON", zes: "ZES" };

function ask() {
  return new Promise((resolve, reject) => {
    // EPDK expects a JSON body on a GET request, which fetch() does not allow.
    const body = "{}";
    const request = https.request(
      SOURCE,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "Content-Length": body.length,
        },
        timeout: 120_000,
      },
      (response) => {
        if (response.statusCode !== 200) {
          const wait = response.headers["retry-after"];
          reject(new Error(`EPDK ${response.statusCode}${wait ? `, ${wait} sn sonra deneyin` : ""}`));
          response.resume();
          return;
        }
        const parts = [];
        response.on("data", (part) => parts.push(part));
        response.on("end", () => resolve(Buffer.concat(parts).toString("utf8")));
      }
    );
    request.on("timeout", () => request.destroy(new Error("EPDK zamanında cevap vermedi")));
    request.on("error", reject);
    request.end(body);
  });
}

const upper = (text) => text.toLocaleUpperCase("tr");
const squeeze = (text) => text.replace(/\s+/g, " ").trim();
const capitalise = (word) => word.charAt(0).toLocaleUpperCase("tr") + word.slice(1);

/** Turns words written in capitals into normal writing and keeps known abbreviations. */
function tidy(text) {
  return squeeze(
    (text ?? "")
      .replace(/\u00ad/g, "-")
      .replace(/#[^#]*#/g, " ")
      .replace(/_şarjmatik$/i, "")
      .replace(/_/g, " ")
  )
    .split(" ")
    .map((word) => {
      const bare = word.replace(/[(),"']/g, "");
      const known = WORDS[bare.toLocaleLowerCase("tr")];
      if (known) return word.replace(bare, known);
      if (ACRONYMS.has(upper(bare)) || !/\p{L}/u.test(word)) return upper(word);
      if (word !== upper(word) && word !== word.toLocaleLowerCase("tr")) return word;
      return word
        .toLocaleLowerCase("tr")
        .split(/([-/(."&])/)
        .map(capitalise)
        .join("");
    })
    .join(" ");
}

function tidyAddress(text) {
  return squeeze(text)
    .replace(/\b(Mahallesi|Caddesi|Sokağı|Sokak|Bulvarı)( \1)+/gi, "$1")
    .replace(/No:\s*(No:\s*)+/gi, "No:")
    .replace(/\s*\/\s*KONYA$/i, " / Konya");
}

function groupSockets(sockets) {
  const groups = new Map();
  for (const { soketTipi, soketGucu } of sockets) {
    const power = Number(String(soketGucu).replace(",", "."));
    if (!(power > 0) || !["AC", "DC"].includes(soketTipi)) continue;
    const key = `${soketTipi}:${power}`;
    groups.set(key, [soketTipi, power, (groups.get(key)?.[2] ?? 0) + 1]);
  }
  return [...groups.values()].sort((a, b) => b[0].localeCompare(a[0]) || b[1] - a[1]);
}

const file = process.argv[2];
const answer = JSON.parse(file ? fs.readFileSync(file, "utf8") : await ask());
if (!Array.isArray(answer.data) || answer.data.length < 10_000) {
  throw new Error(`Beklenmeyen cevap: ${answer.data?.length ?? 0} kayıt. Dosya değiştirilmedi.`);
}

const skipped = [];
const stations = answer.data
  .filter(
    (row) => row.hizmetSekli === "HALKA_ACIK" && /\/\s*KONYA$/i.test(squeeze(row.adres ?? ""))
  )
  .flatMap((row) => {
    const district = DISTRICTS.find((name) =>
      upper(squeeze(row.adres)).endsWith(`${upper(name)} / KONYA`)
    );
    const [south, north, west, east] = PROVINCE;
    const inside =
      row.enlem > south && row.enlem < north && row.boylam > west && row.boylam < east;
    const sockets = groupSockets(row.soketler ?? []);
    if (!district || !inside || !sockets.length) {
      skipped.push(
        `${row.sarjIstasyonuAdi}: ${!district ? "ilçe yok" : !inside ? "konum il dışında" : "soket yok"}`
      );
      return [];
    }
    return {
      id: row.sarjIstasyonuNo,
      name: tidy(row.sarjIstasyonuAdi),
      brand: BRANDS[squeeze(row.marka ?? "")] ?? tidy(row.marka),
      address: tidyAddress(row.adres),
      district,
      lat: Number(row.enlem.toFixed(5)),
      lng: Number(row.boylam.toFixed(5)),
      green: row.yesilSarjIstasyonuMu === "EVET",
      sockets,
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id, "tr", { numeric: true }));

if (stations.length < 150) {
  throw new Error(`Konya için yalnızca ${stations.length} istasyon çıktı. Dosya değiştirilmedi.`);
}

const today = file ? fs.statSync(file).mtime : new Date();
const updated = today.toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });
const lines = stations.map((station) => JSON.stringify(station)).join(",\n");
fs.writeFileSync(OUTPUT, `{"updated":"${updated}","stations":[\n${lines}\n]}\n`);

const count = (kind) =>
  stations
    .flatMap((station) => station.sockets)
    .reduce((sum, [type, , amount]) => sum + (!kind || type === kind ? amount : 0), 0);
console.log(`${stations.length} istasyon, ${count()} soket, ${count("DC")} DC. Tarih: ${updated}`);
if (skipped.length) console.log(`Alınmayanlar:\n- ${skipped.join("\n- ")}`);

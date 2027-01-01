/**
 * Builds the hourly solar tables behind the GES simulator, one small file per province, in
 * public/data/gunes.
 *
 *   node scripts/build-solar-data.mjs <folder>
 *
 * The folder keeps the hourly NASA POWER answers (global horizontal irradiance and air temperature)
 * as <number>.json, in the order of src/data/provinces.json. Missing answers are downloaded first.
 *
 * Each table holds the average output of 1 kWp in Wh: 10 roof positions x 12 months x 3 kinds of day
 * (cloudy, average, clear thirds of the month) x 24 local hours. Keeping the three kinds of day
 * apart is what makes the hour by hour comparison with consumption come out right.
 */
import fs from "node:fs";
import path from "node:path";

const YEARS = [2021, 2025];
const DIRECTIONS = { d: -90, gd: -45, g: 0, gb: 45, b: 90 };
const TILTS = [10, 30];
/** Losses other than heat: inverter, cables, dirt and mismatch. */
const PERFORMANCE = 0.86;
/** PVGIS gives 1,578 kWh for a south facing 30 degree roof in Konya. All tables are scaled to it. */
const REFERENCE = { province: "konya", yearly: 1578 };
const MONTH_DAYS = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const DEGREE = Math.PI / 180;

const folder = process.argv[2];
if (!folder)
  throw new Error("Kullanım: node scripts/build-solar-data.mjs <klasör>");
const provinces = JSON.parse(
  fs.readFileSync(
    new URL("../src/data/provinces.json", import.meta.url),
    "utf8",
  ),
);
const output = new URL("../public/data/gunes/", import.meta.url);

async function readWeather(index, { lat, lng }) {
  const file = path.join(folder, `${index}.json`);
  if (!fs.existsSync(file)) {
    const query = new URLSearchParams({
      parameters: "ALLSKY_SFC_SW_DWN,T2M",
      community: "RE",
      longitude: lng,
      latitude: lat,
      start: `${YEARS[0]}0101`,
      end: `${YEARS[1]}1231`,
      format: "JSON",
      "time-standard": "UTC",
    });
    const response = await fetch(
      `https://power.larc.nasa.gov/api/temporal/hourly/point?${query}`,
    );
    if (!response.ok)
      throw new Error(
        `NASA POWER ${response.status}: ${provinces[index].name}`,
      );
    fs.writeFileSync(file, await response.text());
  }
  const { parameter } = JSON.parse(fs.readFileSync(file, "utf8")).properties;
  return Object.entries(parameter.ALLSKY_SFC_SW_DWN).map(
    ([key, irradiance]) => ({
      time: Date.UTC(
        +key.slice(0, 4),
        +key.slice(4, 6) - 1,
        +key.slice(6, 8),
        +key.slice(8, 10),
      ),
      irradiance,
      temperature: parameter.T2M[key],
    }),
  );
}

/** Output of 1 kWp in Wh for one hour, from irradiance on the ground to the tilted panel. */
function panelOutput(
  { time, irradiance, temperature },
  latitude,
  longitude,
  tilt,
  azimuth,
) {
  if (irradiance <= 0 || temperature < -90) return 0;
  const middle = new Date(time + 18e5);
  const day =
    Math.floor((middle - Date.UTC(middle.getUTCFullYear(), 0, 1)) / 864e5) + 1;
  const angle = (2 * Math.PI * (day - 81)) / 364;
  const equation =
    9.87 * Math.sin(2 * angle) - 7.53 * Math.cos(angle) - 1.5 * Math.sin(angle);
  const solarTime = middle.getUTCHours() + 0.5 + longitude / 15 + equation / 60;
  const hour = 15 * (solarTime - 12) * DEGREE;
  const declination =
    23.45 * DEGREE * Math.sin((2 * Math.PI * (284 + day)) / 365);
  const [sinD, cosD] = [Math.sin(declination), Math.cos(declination)];
  const [sinL, cosL] = [Math.sin(latitude), Math.cos(latitude)];
  const [sinT, cosT] = [Math.sin(tilt), Math.cos(tilt)];
  const zenith = sinL * sinD + cosL * cosD * Math.cos(hour);
  if (zenith < 0.05) return 0;

  const clearSky =
    1367 * (1 + 0.033 * Math.cos((2 * Math.PI * day) / 365)) * zenith;
  const k = Math.min(irradiance / clearSky, 1);
  const diffuseShare =
    k <= 0.22
      ? 1 - 0.09 * k
      : k <= 0.8
        ? 0.9511 -
          0.1604 * k +
          4.388 * k ** 2 -
          16.638 * k ** 3 +
          12.336 * k ** 4
        : 0.165;
  const diffuse = irradiance * diffuseShare;
  const incidence =
    sinD * sinL * cosT -
    sinD * cosL * sinT * Math.cos(azimuth) +
    cosD * cosL * cosT * Math.cos(hour) +
    cosD * sinL * sinT * Math.cos(azimuth) * Math.cos(hour) +
    cosD * sinT * Math.sin(azimuth) * Math.sin(hour);
  const onPanel =
    ((irradiance - diffuse) * Math.max(incidence, 0)) / zenith +
    (diffuse * (1 + cosT)) / 2 +
    (irradiance * 0.2 * (1 - cosT)) / 2;
  const cellTemperature = temperature + onPanel * 0.03;
  return Math.max(
    0,
    onPanel * (1 - 0.0035 * (cellTemperature - 25)) * PERFORMANCE,
  );
}

const sum = (values) => values.reduce((total, value) => total + value, 0);

function buildTable(weather, { lat, lng }, tilt, azimuth) {
  const days = new Map();
  for (const hour of weather) {
    const local = new Date(hour.time + 3 * 36e5);
    const key = local.toISOString().slice(0, 10);
    if (local.getUTCFullYear() < YEARS[0] || local.getUTCFullYear() > YEARS[1])
      continue;
    if (!days.has(key))
      days.set(key, { month: local.getUTCMonth(), hours: Array(24).fill(0) });
    days.get(key).hours[local.getUTCHours()] += panelOutput(
      hour,
      lat * DEGREE,
      lng,
      tilt * DEGREE,
      azimuth * DEGREE,
    );
  }
  return MONTH_DAYS.map((_, month) => {
    const sorted = [...days.values()]
      .filter((day) => day.month === month)
      .sort((a, b) => sum(a.hours) - sum(b.hours));
    return [0, 1, 2].map((third) => {
      const part = sorted.slice(
        Math.round((sorted.length * third) / 3),
        Math.round((sorted.length * (third + 1)) / 3),
      );
      return Array.from({ length: 24 }, (_, hour) =>
        part.length ? sum(part.map((day) => day.hours[hour])) / part.length : 0,
      );
    });
  });
}

const yearly = (table) =>
  sum(
    table.map((thirds, month) => (MONTH_DAYS[month] * sum(thirds.flat())) / 3),
  ) / 1000;

const tables = [];
for (const [index, province] of provinces.entries()) {
  const weather = await readWeather(index, province);
  const roofs = {};
  for (const [name, azimuth] of Object.entries(DIRECTIONS)) {
    for (const tilt of TILTS)
      roofs[name + tilt] = buildTable(weather, province, tilt, azimuth);
  }
  tables.push({ slug: province.slug, roofs });
}

const reference = tables.find(({ slug }) => slug === REFERENCE.province);
const scale = REFERENCE.yearly / yearly(reference.roofs.g30);
fs.mkdirSync(output, { recursive: true });
for (const { slug, roofs } of tables) {
  const rounded = Object.fromEntries(
    Object.entries(roofs).map(([name, table]) => [
      name,
      table.map((thirds) =>
        thirds.map((hours) => hours.map((value) => Math.round(value * scale))),
      ),
    ]),
  );
  fs.writeFileSync(new URL(`${slug}.json`, output), JSON.stringify(rounded));
}
console.log(`${tables.length} il yazıldı. Ölçek: ${scale.toFixed(4)}`);

/**
 * Turns OpenStreetMap data into the small file behind the contact page's map and street scene.
 *
 *   curl --data-urlencode "data@scripts/contact-map/query.txt" https://overpass-api.de/api/interpreter -o osm.json
 *   node scripts/contact-map/build.mjs osm.json
 *
 * Output is in metres around the office building, x to the east and y to the south.
 */
import fs from "node:fs";

/** KTM B Blok: the long block facing Medcezir Caddesi, confirmed by Wawa Power. */
const OFFICE_BUILDING = 524684731;
const HALF_EXTENT = { x: 480, y: 480 };
const ROAD_KINDS = /^(primary|secondary|tertiary|residential|living_street|service|unclassified)$/;

const { elements } = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const office = elements.find(({ type, id }) => type === "way" && id === OFFICE_BUILDING);
if (!office) {
  throw new Error("The office building is missing from the OpenStreetMap data.");
}

const { minlat, maxlat, minlon, maxlon } = office.bounds;
const center = [(minlat + maxlat) / 2, (minlon + maxlon) / 2];
const metresPerDegree = 111320 * Math.cos((center[0] * Math.PI) / 180);
const project = ({ lat, lon }) => [
  Math.round((lon - center[1]) * metresPerDegree * 10) / 10,
  Math.round((center[0] - lat) * 111130 * 10) / 10,
];
const isNear = (points) =>
  points.some(([x, y]) => Math.abs(x) < HALF_EXTENT.x && Math.abs(y) < HALF_EXTENT.y);

const roads = [];
const buildings = [];
let target = [];
for (const { id, type, tags = {}, geometry } of elements) {
  if (type !== "way" || !geometry) {
    continue;
  }
  const points = geometry.map(project);
  if (tags.building) {
    points.pop();
    if (id === OFFICE_BUILDING) {
      target = points;
    } else if (isNear(points)) {
      buildings.push(points);
    }
  } else if (tags.highway && isNear(points)) {
    const kind = tags.highway.replace("_link", "");
    if (ROAD_KINDS.test(kind) && !(kind === "service" && !tags.name)) {
      roads.push({ name: tags.name ?? "", kind, points });
    }
  }
}

const source = "© OpenStreetMap katkıda bulunanlar, ODbL";
fs.writeFileSync(
  new URL("../../src/data/contact-map.json", import.meta.url),
  `${JSON.stringify({ source, center, target, roads, buildings })}\n`
);
const names = new Map();
roads.forEach(({ name, kind }) => names.set(`${name} (${kind})`, (names.get(`${name} (${kind})`) ?? 0) + 1));
console.log({ roads: roads.length, buildings: buildings.length, target, names: [...names] });

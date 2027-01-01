import mapData from "@/data/contact-map.json";
import { officeAccess, type MapPoint as Point } from "@/data/office-access";
import type { StreetData } from "@/lib/street-scene";

/**
 * Prepares the contact page's own map from OpenStreetMap data (ODbL).
 * Used on the server only, so the full data file never reaches the browser.
 * The data is in metres around the office building, x to the east and y to the south.
 */
type Road = { name: string; kind: string; points: Point[] };

const roads = mapData.roads as unknown as Road[];
const buildings = mapData.buildings as unknown as Point[][];
const target = mapData.target as unknown as Point[];

const MAIN_STREET = "Medcezir Caddesi";
/** Names worth showing around the office. Each one is drawn only where it fits. */
const LABELS = [
  MAIN_STREET, "KOSGEB Caddesi", "10638. Sokak", "10634. Sokak", "Demir Caddesi",
  "Çelik Caddesi", "10640. Sokak", "Demirkapı Caddesi", "Sıla Caddesi",
];
/** Drawn road widths in metres, widest last so it lies on top. */
const ROAD_WIDTHS: [kind: string, width: number][] = [
  ["service", 5], ["residential", 8], ["unclassified", 8], ["tertiary", 11], ["secondary", 12],
];
const widthOf = (kind: string) => ROAD_WIDTHS.find(([name]) => name === kind)?.[1] ?? 8;

const isSame = (a: Point, b: Point) => a[0] === b[0] && a[1] === b[1];
const endsOf = ({ points }: Road) => [points[0], points[points.length - 1]] as const;
const mainEnds = roads.filter((road) => road.name === MAIN_STREET).flatMap(endsOf);

/** The main street with the nameless roundabouts it runs through, so it is not cut there. */
const mainStreetPieces = new Set(
  roads.filter((road) => {
    const [start, end] = endsOf(road);

    return (
      road.name === MAIN_STREET ||
      (!road.name &&
        isSame(start, end) &&
        road.points.some((point) => mainEnds.some((mainEnd) => isSame(point, mainEnd))))
    );
  })
);

/** Map pixels per metre. */
const SCALE = 1.4;
export const MAP_HALF_SIZE = 480 * SCALE;

const toMap = ([x, y]: Point) => ({ x: Math.round(x * SCALE), y: Math.round(y * SCALE) });

const toPath = (points: readonly Point[], close = false) =>
  `M${points.map((point) => point.map((value) => Math.round(value * SCALE)).join(" ")).join("L")}${close ? "Z" : ""}`;

/** Joins road pieces that continue one another, so a label can run across them. */
function joinPieces(pieces: Point[][]) {
  const joined = pieces.map((piece) => [...piece]);
  for (let index = 0; index < joined.length; index++) {
    const end = joined[index][joined[index].length - 1];
    const next = joined.findIndex(
      (piece, other) => other !== index && isSame(piece[0], end)
    );
    if (next >= 0) {
      joined[index].push(...joined[next].slice(1));
      joined.splice(next, 1);
      index = -1;
    }
  }

  return joined;
}

const distancesAlong = (points: readonly Point[]) =>
  points.reduce<number[]>((distances, [x, y], index) => {
    const before = points[index - 1];
    distances.push(
      before ? distances[index - 1] + Math.hypot(x - before[0], y - before[1]) : 0
    );

    return distances;
  }, []);

/** Finds the spot closest to the office where the name fits, read from left to right. */
function placeLabel(name: string) {
  const needed = (name.length * 10) / SCALE;
  let best: { away: number; points: Point[]; at: number; length: number } | null = null;
  for (const points of joinPieces(
    roads.filter((road) => road.name === name).map((road) => road.points)
  )) {
    const distances = distancesAlong(points);
    const length = distances[distances.length - 1];
    for (let at = needed / 2; at <= length - needed / 2; at += 5) {
      const index = Math.max(1, distances.findIndex((distance) => distance >= at));
      const part = (at - distances[index - 1]) / (distances[index] - distances[index - 1]);
      const [x0, y0] = points[index - 1];
      const [x1, y1] = points[index];
      const away = Math.hypot(x0 + (x1 - x0) * part, y0 + (y1 - y0) * part);
      if (!best || away < best.away) {
        best = { away, points, at, length };
      }
    }
  }
  if (!best || best.away > 420) {
    return null;
  }

  const { points, at, length } = best;
  const backwards = points[points.length - 1][0] < points[0][0];

  return {
    name,
    main: name === MAIN_STREET,
    path: toPath(backwards ? [...points].reverse() : points),
    offset: `${(((backwards ? length - at : at) / length) * 100).toFixed(1)}%`,
  };
}

/** The arrowhead at the end of a way in, in metres. */
function arrowHead(path: readonly Point[], size: number): Point[] {
  const [x, y] = path[path.length - 1];
  const [fromX, fromY] = path[path.length - 2];
  const length = Math.hypot(x - fromX, y - fromY);
  const [stepX, stepY] = [((x - fromX) / length) * size, ((y - fromY) / length) * size];

  return [
    [x + stepX, y + stepY],
    [x - stepY * 0.8, y + stepX * 0.8],
    [x + stepY * 0.8, y - stepX * 0.8],
  ];
}

export const mapDrawing = {
  buildings: buildings.map((points) => toPath(points, true)).join(""),
  target: toPath(target, true),
  roads: ROAD_WIDTHS.map(([kind, width]) => ({
    kind,
    width: Math.round(width * SCALE),
    path: roads
      .filter((road) => road.kind === kind && !mainStreetPieces.has(road))
      .map((road) => toPath(road.points))
      .join(""),
  })),
  mainStreet: {
    width: Math.round(widthOf("tertiary") * SCALE),
    path: Array.from(mainStreetPieces, (road) => toPath(road.points)).join(""),
  },
  labels: LABELS.map(placeLabel).filter((label) => label !== null),
  pin: toMap(officeAccess.pin),
  entrances: officeAccess.entrances.map(({ kind, label, path, labelAt }) => ({
    kind,
    label,
    path: toPath(path),
    head: toPath(arrowHead(path, 6), true),
    start: toMap(path[0]),
    labelAt: toMap(labelAt),
  })),
};

const isWithin = (points: readonly Point[], distance: number) =>
  points.some(([x, y]) => Math.hypot(x, y) < distance);

/** The office block's surroundings for the street scene. */
export function getStreetData(
  floor: Pick<StreetData, "storeys" | "officeStorey" | "title" | "subtitle">
): StreetData {
  const nearby = roads.filter((road) => isWithin(road.points, 260));
  const mainRoads = nearby.filter((road) => road.name === MAIN_STREET);

  return {
    ...floor,
    target,
    office: officeAccess.area,
    entrances: officeAccess.entrances.map(({ kind, label, path }) => ({
      kind,
      label,
      path,
      head: arrowHead(path, 4),
    })),
    buildings: buildings
      .filter((points) => isWithin(points, 230))
      .map((points) => ({
        points,
        attached: points.some((point) => target.some((corner) => isSame(point, corner))),
      })),
    roads: [...nearby]
      .sort((a, b) => Number(mainStreetPieces.has(a)) - Number(mainStreetPieces.has(b)))
      .map((road) => ({
        points: road.points,
        width: widthOf(road.kind),
        main: mainStreetPieces.has(road),
      })),
    lanes: joinPieces(mainRoads.map((road) => road.points))
      .filter((points) => isWithin(points, 120))
      .map((points) => ({ points, distances: distancesAlong(points) })),
    street: MAIN_STREET,
  };
}

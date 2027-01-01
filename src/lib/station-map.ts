/**
 * Shared types and geometry for the Konya charging station map.
 * Map units are 10 metres of Web Mercator around the city centre, x to the east and y to the south,
 * the same units as `src/data/konya-map.json`.
 */
export type SocketGroup = [kind: string, powerKw: number, count: number];

export interface Station {
  id: string;
  name: string;
  brand: string;
  address: string;
  district: string;
  lat: number;
  lng: number;
  green: boolean;
  sockets: SocketGroup[];
}

export interface PlacedStation extends Station {
  x: number;
  y: number;
  hasDc: boolean;
  hasAc: boolean;
  maxPower: number;
}

export interface StationCluster {
  x: number;
  y: number;
  stations: PlacedStation[];
}

/** Left, top, right and bottom edges in map units. */
export type MapBox = [left: number, top: number, right: number, bottom: number];

const EARTH_RADIUS = 6378137;
const UNIT = 10;
const ORIGIN = mercator(37.8667, 32.4833);

function mercator(lat: number, lng: number) {
  return {
    x: (EARTH_RADIUS * lng * Math.PI) / 180,
    y: EARTH_RADIUS * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)),
  };
}

/** Adds the map position and the values used for filtering and sorting. */
export function placeStation(station: Station): PlacedStation {
  const point = mercator(station.lat, station.lng);

  return {
    ...station,
    x: (point.x - ORIGIN.x) / UNIT,
    y: (ORIGIN.y - point.y) / UNIT,
    hasDc: station.sockets.some(([kind]) => kind === "DC"),
    hasAc: station.sockets.some(([kind]) => kind === "AC"),
    maxPower: Math.max(0, ...station.sockets.map(([, power]) => power)),
  };
}

function centre(cluster: StationCluster) {
  const count = cluster.stations.length;
  cluster.x = cluster.stations.reduce((sum, { x }) => sum + x, 0) / count;
  cluster.y = cluster.stations.reduce((sum, { y }) => sum + y, 0) / count;
}

/** Groups stations that lie closer together than `radius` map units. */
export function clusterStations(stations: PlacedStation[], radius: number): StationCluster[] {
  const clusters: StationCluster[] = [];
  const cells = new Map<string, StationCluster[]>();

  for (const station of stations) {
    const column = Math.floor(station.x / radius);
    const row = Math.floor(station.y / radius);
    let nearest: StationCluster | undefined;
    let nearestDistance = radius;

    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (const cluster of cells.get(`${column + dx}:${row + dy}`) ?? []) {
          const distance = Math.hypot(
            cluster.stations[0].x - station.x,
            cluster.stations[0].y - station.y
          );
          if (distance < nearestDistance) {
            nearest = cluster;
            nearestDistance = distance;
          }
        }
      }
    }

    if (nearest) {
      nearest.stations.push(station);
    } else {
      const cluster = { x: station.x, y: station.y, stations: [station] };
      const key = `${column}:${row}`;
      clusters.push(cluster);
      cells.set(key, [...(cells.get(key) ?? []), cluster]);
    }
  }

  clusters.forEach(centre);

  // Centring moves groups, so the ones that now touch are joined.
  for (let index = 0; index < clusters.length; index++) {
    for (let other = clusters.length - 1; other > index; other--) {
      const [a, b] = [clusters[index], clusters[other]];
      if (Math.hypot(a.x - b.x, a.y - b.y) < radius * 0.8) {
        a.stations.push(...b.stations);
        centre(a);
        clusters.splice(other, 1);
        other = clusters.length;
      }
    }
  }

  return clusters;
}

/** Smallest box around the given points. */
export function boxAround(points: { x: number; y: number }[]): MapBox {
  const xs = points.map(({ x }) => x);
  const ys = points.map(({ y }) => y);

  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

/** Formats a socket group, for example "4 × DC 180 kW". */
export function formatSocket([kind, power, count]: SocketGroup) {
  return `${count} × ${kind} ${power.toLocaleString("tr-TR")} kW`;
}

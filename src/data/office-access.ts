/**
 * Where the office is inside KTM B Blok and how to get in, as marked on the map by Wawa Power.
 * In metres around the building, x to the east and y to the south, like contact-map.json.
 */
export type MapPoint = readonly [number, number];

export type Entrance = {
  kind: "building" | "parking";
  label: string;
  /** The way in, ending just inside the door. */
  path: readonly MapPoint[];
  /** Middle of the label on the map. */
  labelAt: MapPoint;
};

export const officeAccess: {
  /** The office's part of its storey, outer wall first. Its size is approximate. */
  area: readonly MapPoint[];
  pin: MapPoint;
  entrances: Entrance[];
} = {
  area: [[36.6, -15.2], [27.9, -2.9], [18.1, -9.8], [26.8, -22.1]],
  pin: [28.2, -11.9],
  entrances: [
    {
      kind: "building",
      label: "Bina girişi",
      path: [[26.2, -84.4], [47, -69.7], [41, -61.1]],
      labelAt: [62, -93],
    },
    {
      kind: "building",
      label: "Bina girişi",
      path: [[-70.5, 51.3], [-51.3, 64.8], [-46.1, 57.4]],
      labelAt: [-54, 84],
    },
    {
      kind: "parking",
      label: "Otoparktan giriş",
      path: [[38.8, 14.5], [19.2, 0.7]],
      labelAt: [55, 38],
    },
  ],
};

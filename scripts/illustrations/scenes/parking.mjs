// Shared parking of an apartment block. The cars are separate layers, so the page can add and remove them.
import { Scene, bolt, box, cable, check, dot, group, item, line, mix, onLeft, onRight, onTop, project, rect, shadow } from "../iso.mjs";
import { CLIENT, HALO, K, LEAD, badge, base, car, carShadow, card, people, plug, portOf, tray, tree, wallbox, windowArt } from "../parts.mjs";

const VIEW = [-196, -152, 488, 448];
const SIZE = { width: 1220, height: 1120 };
const WALL = 52;
const H = 126;
const BAYS = 6;
const PITCH = 45;
const FIRST = 42;
const BOX = { w: 20, h: 30, d: 7 };
const TRAY_Z = 56;
const charger = (i) => [FIRST + i * PITCH + 23, WALL, 16];
const place = (i) => [FIRST + i * PITCH + 3.5, 76, "y-"];
const COLORS = ["#F8FAFC", K.blue, "#C9D3E0", K.bordo, "#F8FAFC", "#4C86C6"];

const MANAGER = [14, 134];
const RESIDENT = [196, 188];

const base0 = () => {
  const s = new Scene();
  s.ground(base(-8, -8, 318, 206, "#DDE5EF"));
  s.ground(
    onTop(0, 0, 0,
      rect(0, WALL, 312, 16, "#F4F7FB") +
      Array.from({ length: BAYS }, (_, i) => rect(FIRST + i * PITCH, 70, PITCH, 98, i % 2 ? "#CFDCEC" : "#D5E1F0") +
        `<circle cx="${FIRST + (i + 0.5) * PITCH}" cy="134" r="12" fill="none" stroke="#FFFFFF" stroke-width="2"/>` + bolt(FIRST + (i + 0.5) * PITCH, 134, 16, "#FFFFFF")).join("") +
      Array.from({ length: BAYS + 1 }, (_, i) => rect(FIRST + i * PITCH - 1, 70, 2, 98, "#FFFFFF")).join("") +
      `<path d="M14 188h60m-10-6 11 6-11 6M236 188h60m-10-6 11 6-11 6" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
    ),
    shadow(0, 0, 312, WALL, 40, { clip: [-8, -8, 312, 200], strength: 0.1 })
  );
  // Apartment block: flats above, charging wall below
  const floors = [0, 1]
    .map((floor) =>
      Array.from({ length: 7 }, (_, i) => {
        const x = 12 + i * 42.5;
        const y = 12 + floor * 32;
        const lit = (i * 3 + floor * 5) % 4 === 0;
        return windowArt(x, y, 15, 19, { bars: 0, lit }) + windowArt(x + 18, y, 11, 19, { bars: 0 });
      }).join("")
    )
    .join("");
  const side = [0, 1].map((floor) => windowArt(8, 12 + floor * 32, 13, 19, { bars: 0 }) + windowArt(30, 12 + floor * 32, 13, 19, { bars: 0, lit: floor === 1 })).join("");
  s.add(
    group(
      box(0, 0, 0, 312, WALL, H, "#F6F8FC", { top: "#DCE5F0" }),
      item(
        onLeft(0, WALL, H, rect(0, 0, 312, 4, K.blue) + floors + rect(0, H - 62, 312, 2.4, "#C4D1E2") + rect(0, H - 59.6, 312, 59.6, "#E6EDF6") + rect(0, H - 5, 312, 5, "#B9C8DB")) +
        onRight(312, WALL, H, rect(0, 0, WALL, 4, K.blue) + side + rect(0, H - 62, WALL, 2.4, "#B3C2D6") + rect(17, H - 42, 19, 42, "#FFFFFF", 1) + rect(18.6, H - 40, 15.8, 40, K.blue, 0.6) + rect(20.4, H - 37, 12.2, 20, "#B9D6F2", 0.5) + dot(32.4, H - 13, 1, "#FFFFFF")),
        [0, 0, 0, 312, WALL, H]
      )
    ),
    box(0, 0, H, 312, 3, 4, "#FFFFFF"), box(0, 3, H, 3, WALL - 3, 4, "#FFFFFF"),
    box(309, 3, H, 3, WALL - 3, 4, "#FFFFFF"), box(3, WALL - 3, H, 306, 3, 4, "#FFFFFF"),
    box(60, 14, H, 20, 16, 12, "#E3EAF3"), box(230, 14, H, 20, 16, 12, "#E3EAF3"),
    box(312, 12, 44, 14, 27, 2.4, K.blue)
  );
  // Balconies
  for (const z of [62, 94])
    for (let i = 0; i < 7; i++)
      s.add(
        group(
          box(10 + i * 42.5, WALL, z, 33, 8, 1.8, "#FFFFFF"),
          item(
            onLeft(10 + i * 42.5, WALL + 8, z + 10, rect(0, 0, 33, 8.4, "#C5DBF1", 0, 'opacity=".75"') + rect(0, -0.6, 33, 1.2, "#FFFFFF")) +
            onRight(43 + i * 42.5, WALL + 8, z + 10, rect(0, 0, 8, 8.4, "#AFC9E4", 0, 'opacity=".75"') + rect(0, -0.6, 8, 1.2, "#FFFFFF")),
            [10 + i * 42.5, WALL, z + 1.8, 43 + i * 42.5, WALL + 8, z + 10.6]
          )
        )
      );
  // Board, load manager, cable tray
  s.add(
    group(
      box(5, WALL, 10, 20, 6, 36, "#E6ECF4"),
      item(onLeft(5, WALL + 6, 46, rect(1.2, 1.2, 17.6, 33.6, "#EEF3F9", 0.8, 'stroke="#B0BFD3" stroke-width=".6"') + `<path d="M10 7l5.4 9.4H4.6z" fill="${K.sun}" stroke="#92610A" stroke-width=".6" stroke-linejoin="round"/>` + bolt(10, 13.3, 5.6, "#1B2B4B") + rect(15.6, 17, 1.5, 6, "#7D8DA6", 0.7) + line("M5 27h9M5 29.6h6", "#B0BFD3", 0.9)), [5, WALL, 10, 25, WALL + 6.1, 46])
    ),
    group(
      box(29, WALL, 20, 14, 6, 22, K.navy),
      item(onLeft(29, WALL + 6, 42, rect(1.4, 1.6, 11.2, 10.4, "#DCEBFB", 0.8) + rect(2.8, 7, 1.8, 3.6, K.blue) + rect(5.4, 5, 1.8, 5.6, K.blue) + rect(8, 3.4, 1.8, 7.2, K.green) + [0, 1, 2].map((i) => dot(3.4 + i * 3.6, 15.4, 1.1, i === 2 ? "#8FA9CC" : "#4ADE80")).join("") + rect(2, 18.4, 10, 1, "#5F7FAB", 0.5)), [29, WALL, 20, 43, WALL + 6.1, 42])
    ),
    tray([15, WALL + 2.4, 46], [15, WALL + 2.4, TRAY_Z], 4.4),
    tray([36, WALL + 2.4, 42], [36, WALL + 2.4, TRAY_Z], 3.2),
    tray([12.8, WALL + 2.4, TRAY_Z], [charger(5)[0] + 12.2, WALL + 2.4, TRAY_Z], 4.4)
  );
  for (let i = 0; i < BAYS; i++) {
    const [x, y, z] = charger(i);
    s.add(tray([x + 10, y + 2.4, TRAY_Z], [x + 10, y + 2.4, z + 30], 3.2), wallbox(x, y, z, BOX));
  }
  return s;
};

const carLayer = (i) => {
  const s = new Scene();
  const spot = place(i);
  const [x, y, z] = charger(i);
  const port = portOf(...spot);
  s.ground(carShadow(...spot, 0.22));
  s.add(
    wallbox(x, y, z, { ...BOX, on: true }),
    car(...spot, COLORS[i]),
    plug(port),
    cable([[x + 10, y + 3, z - 5], [x + 11, y + 7, 5], [x + 16, y + 16, 1.4], [port[0] + 3.4, port[1] - 12, 2.4], [port[0] + 3.6, port[1] - 2, 12], [port[0] + 1, port[1], port[2]]], "#1F8A4C", 2.6, { glow: K.green })
  );
  return s;
};

const frontLayer = () => {
  const s = new Scene();
  const phone = rect(-4.6, -29.4, 5.4, 8.6, "#17243D", 1.1) + rect(-3.9, -28.5, 4, 6.8, "#DCF5E4", 0.5) + bolt(-1.9, -25.1, 4, "#16A34A") + dot(-4.4, -23.4, 1.7, K.skin);
  const screen = rect(-5.6, -28.2, 11.2, 8.2, "#17243D", 1) + rect(-4.8, -27.4, 9.6, 6.6, "#BFE0FF", 0.5) + rect(-3.6, -24, 1.6, 2.6, K.blue) + rect(-1.2, -25.4, 1.6, 4, K.blue) + rect(1.2, -26.2, 1.6, 4.8, K.green) + dot(-5.6, -23.4, 1.7, K.skin) + dot(5.6, -23.4, 1.7, K.skin);
  people(
    s,
    [...MANAGER, { ...LEAD, helmet: null, vest: "#2D65A9", shirt: "#E6EEF8", long: true, hair: "#4A3328", arms: [[[-7.6, 23.6], [-4, 22.6]], [[7.6, 23.6], [4, 22.6]]], hold: screen }],
    [...RESIDENT, { ...CLIENT, arms: [[[-7.4, 24.4], [-3.8, 23.8]], [[7.4, 23.8], [5.4, 17.6]]], hold: phone }]
  );
  s.add(tree(-2, 192, 0.95), tree(306, 196, 1));
  s.over(
    // Management panel
    line("M-104 23C-110 10 -112 0 -110 -19", "#7C97BD", 1.6, 'stroke-dasharray="3.6 3.4"'),
    card(-186, -108, 122, 86,
      rect(0, 0, 122, 86, "#FFFFFF", 6) + `<path d="M0 6a6 6 0 0 1 6-6h110a6 6 0 0 1 6 6v10H0z" fill="${K.blue}"/>` + bolt(11, 8.2, 9.6, "#FFFFFF") + rect(20, 6.4, 34, 3.6, "#FFFFFF", 1.8) + [98, 105, 112].map((x) => dot(x, 8.2, 1.6, "#9DBCE0")).join("") +
      `<circle cx="27" cy="45" r="14.5" fill="none" stroke="#E1E9F3" stroke-width="6.4"/><circle cx="27" cy="45" r="14.5" fill="none" stroke="${K.green}" stroke-width="6.4" stroke-dasharray="62 91.1" transform="rotate(-90 27 45)" stroke-linecap="round"/>` + bolt(27, 45, 12, "#16A34A") +
      [13, 20, 17, 25, 22, 28].map((v, i) => rect(54 + i * 10.4, 60 - v, 6.6, v, i === 5 ? K.green : "#9DB8D9", 1.4)).join("") + line("M52 60.6h62", "#C6D2E2", 1) +
      [0, 1].map((i) => dot(12, 70.6 + i * 7.6, 2, i ? K.bordo : K.blue) + rect(18, 69.4 + i * 7.6, [40, 32][i], 2.4, "#C6D2E2", 1.2) + rect(96, 69.4 + i * 7.6, [18, 13][i], 2.4, "#8FA3BF", 1.2)).join("")
    ),
    // Session on the resident's phone
    line("M1 196C-2 206 -6 210 -12 211", "#7C97BD", 1.6, 'stroke-dasharray="3.6 3.4"'),
    card(-78, 196, 64, 34,
      `<circle cx="15" cy="17" r="8.6" fill="#DCF5E4"/>` + bolt(15, 17, 11, "#16A34A") + rect(28, 10, 26, 3.4, K.blue, 1.7) + rect(28, 17.4, 26, 3.4, "#E1E9F3", 1.7) + rect(28, 17.4, 17, 3.4, K.green, 1.7) + rect(28, 24, 15, 2.2, "#C6D2E2", 1.1))
  );
  return s;
};

const percent = (point) => {
  const [x, y] = point.length === 3 ? project(point) : point;
  return [((x - VIEW[0]) / VIEW[2]) * 100, ((y - VIEW[1]) / VIEW[3]) * 100].map((n) => Math.round(n * 10) / 10);
};
export const pins = {
  parking: {
    ...SIZE,
    pins: [
      percent([-60, -3]),
      percent([41, WALL + 6, 10]),
      percent([charger(3)[0] + 10, WALL + 7, 68]),
      percent([-84, 194]),
      percent([-63, -109]),
    ],
  },
};
const save = (draw) => () => draw().render({ view: VIEW, ...SIZE });
export default [
  { file: "otopark/zemin.svg", svg: () => base0().render({ view: VIEW, ...SIZE, defs: HALO }) },
  ...COLORS.map((_, i) => ({ file: `otopark/arac-${i + 1}.svg`, svg: save(() => carLayer(i)) })),
  { file: "otopark/on.svg", svg: save(frontLayer) },
];

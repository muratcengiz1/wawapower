// Reusable objects for the illustrations: cars, chargers, people, panels, buildings.
import {
  INK,
  alongX,
  alongY,
  beam,
  bolt,
  box,
  cable,
  check,
  circle,
  cylinder,
  dot,
  group,
  item,
  line,
  loft,
  mix,
  onLeft,
  onPlane,
  onRight,
  onTop,
  pathOf,
  project,
  rect,
  round,
  roundRect,
  shadow,
  straight,
  tone,
} from "./iso.mjs";

export const K = {
  white: "#FFFFFF",
  wall: "#F3F6FB",
  floor: "#E9EEF6",
  slab: "#C9D6E8",
  blue: "#2D65A9",
  navy: "#1F3F6E",
  bordo: "#7A1738",
  green: "#22C55E",
  leaf: "#4FB477",
  grass: "#C4E5CC",
  asphalt: "#8A98AE",
  steel: "#C3CEDD",
  dark: "#22314F",
  glass: "#A9CBEC",
  cell: "#234F8C",
  soil: "#D8C3A0",
  wood: "#DDBE92",
  sun: "#FBBF24",
  skin: "#E3A986",
  red: "#E5484D",
};

// ---------- vehicles ----------
const CAR = { length: 88, width: 38 };
const arch = (center) =>
  Array.from({ length: 9 }, (_, i) => {
    const angle = (i / 8) * Math.PI;
    return [center + 9.6 * Math.cos(angle), 7 + 9.6 * Math.sin(angle)];
  });
const CAR_BODY = [
  [80.5, 7], [86.5, 8], [88, 11], [87.4, 14.5], [85, 17.4], [79, 19.9], [70, 21.8], [60, 23],
  [34, 23.8], [12, 23.8], [4, 22.8], [1, 20], [0, 14], [1.5, 8.4], [8, 7],
  ...arch(19).reverse(),
  ...arch(69).reverse(),
];

/** Car with its nose towards dir ("x+", "x-", "y+", "y-"). (x, y) is the back corner of its footprint. */
export const car = (x, y, dir, color, { lights = false } = {}) => {
  const { length: L, width: W } = CAR;
  const map = {
    "x+": (l, w, z) => [x + l, y + w, z],
    "x-": (l, w, z) => [x + L - l, y + w, z],
    "y+": (l, w, z) => [x + w, y + l, z],
    "y-": (l, w, z) => [x + w, y + L - l, z],
  }[dir];
  const along = { "x+": [1, 0, 0], "x-": [-1, 0, 0], "y+": [0, 1, 0], "y-": [0, -1, 0] }[dir];
  const end = dir[0] === "x" ? [0, 1, 0] : [1, 0, 0];
  const flankNormal = dir[0] === "x" ? [0, 1, 0] : [1, 0, 0];
  const endNormal = dir[0] === "x" ? [1, 0, 0] : [0, 1, 0];
  const nose = dir[1] === "+";
  const flank = (w, art) => onPlane(along, [0, 0, -1], map(0, w, 0), art);
  const side = (w, scale) =>
    CAR_BODY.map(([l, z]) => map(44 + (l - 44) * scale, w, 15 + (z - 15) * (scale ** 5)));
  const ring = (z, l0, l1, inset, r) =>
    roundRect(l0, inset, l1 - l0, W - 2 * inset, r, 4).map(([l, w]) => map(l, w, z));
  const rings = [
    ring(22.8, 3.5, 69, 2.4, 6),
    ring(29, 7, 59, 4, 6),
    ring(33.6, 12, 49.5, 5.8, 6),
    ring(35.4, 15.5, 45, 8.4, 6),
  ];
  const glass = "#3B5578";
  const shade = tone(color, flankNormal);
  const wheel = (l) => {
    const disc = circle(l, 8.2, 8.2, 28);
    return group(
      loft(disc.map(([a, z]) => map(a, W - 7, z)), disc.map(([a, z]) => map(a, W - 0.4, z)), "#26334D"),
      flank(
        W - 0.4,
        dot(l, -8.2, 8.1, "#1C2740") +
          dot(l, -8.2, 5.7, "#D5DEEA") +
          [0, 72, 144, 216, 288]
            .map((a) => `<path transform="rotate(${a} ${l} -8.2)" d="M${l - 1.1} -9.4 ${l - 1.7} -13.2h3.4L${l + 1.1} -9.4z" fill="#8796AD"/>`)
            .join("") +
          dot(l, -8.2, 1.7, "#8796AD")
      )
    );
  };
  const pillar = (l0, l1, width) =>
    line(straight([map(l0, W - 2.6, 23), map((l0 + l1) / 2, W - 4, 29), map(l1, W - 5.9, 33.8)]), shade, width);
  const plate = nose ? 87.7 : 0.4;
  const endArt = (art) => onPlane(end, [0, 0, -1], map(plate, 0, 0), art);
  const lamp = nose
    ? endArt(rect(4, -15.6, 8, 2.4, "#FFFFFF", 1.2) + rect(W - 12, -15.6, 8, 2.4, "#FFFFFF", 1.2)) 
    : endArt(rect(3.4, -20, W - 6.8, 2, K.red, 1) + rect(3.4, -20, 7, 2.9, K.red, 1.2) + rect(W - 10.4, -20, 7, 2.9, K.red, 1.2));
  const low = mix(tone(color, endNormal), INK, 0.55);
  const body = group(
    loft(roundRect(5, 4, 78, W - 9, 3).map(([l, w]) => map(l, w, 4.6)), roundRect(5, 4, 78, W - 9, 3).map(([l, w]) => map(l, w, 17)), "#1C2740"),
    wheel(19),
    wheel(69),
    loft(side(1.6, 1), side(W - 1.8, 1), color),
    loft(side(W - 1.8, 1), side(W, 0.985), color),
    loft(side(1.6, 1), side(0, 0.985), color),
    flank(
      W,
      line("M31.5 -8.6V-22.6M52 -8.6V-21.8", INK, 0.45, 'opacity=".28"') +
        rect(29.5, -9, 29, 1.7, mix(shade, INK, 0.35), 0.8) +
        rect(35, -19.6, 5, 1.1, mix(shade, INK, 0.3), 0.5)
    ),
    endArt(rect(6, -11, W - 12, 2.7, low, 1.2) + rect(W / 2 - 5.5, -14.6, 11, 2.9, "#F8FAFC", 0.6)),
    lamp,
    loft(rings[0], rings[1], glass),
    loft(rings[1], rings[2], glass),
    `<path d="${pathOf([map(40, W - 2.7, 23.4), map(47, W - 2.7, 23.4), map(41, W - 5.6, 33), map(36, W - 5.6, 33)])}" fill="#FFFFFF" opacity=".16"/>`,
    pillar(5, 13, 3.4),
    pillar(33, 31.5, 1.5),
    pillar(67, 48.5, 1.6),
    loft(rings[2], rings[3], color),
    dir[1] === "+"
      ? line(straight([map(68, 3.2, 23), map(49, 6.4, 33.8)]), tone(color, [0.3, 0.3, 0.9]), 1.4)
      : line(straight([map(4, 3.2, 23), map(12.5, 6.4, 33.8)]), tone(color, [0.3, 0.3, 0.9]), 1.8)
  );
  const beamArt = lights && nose ? item(endArt(rect(4, -16, 8, 3, "#FEF9C3", 1.4)), body.box) : null;
  return group(body, beamArt);
};
export const carShadow = (x, y, dir, strength = 0.2) => {
  const [w, d] = dir[0] === "x" ? [CAR.length, CAR.width] : [CAR.width, CAR.length];
  return (
    shadow(x + 2, y + 2, w - 4, d - 4, 26, { r: 6, strength: strength * 0.6 }) +
    shadow(x + 1.5, y + 1.5, w - 3, d - 3, 1, { r: 7, strength: strength * 1.7 })
  );
};
/** World point of the charging port, on the visible side. */
export const portOf = (x, y, dir) =>
  ({
    "y-": [x + 38, y + 22, 18.5],
    "y+": [x + 38, y + 66, 18.5],
    "x+": [x + 66, y + 38, 18.5],
    "x-": [x + 22, y + 38, 18.5],
  })[dir];
export const plug = (point, face = "right") => {
  const [x, y, z] = point;
  const put = face === "right" ? onRight : onLeft;
  return item(
    put(x + (face === "right" ? 0.2 : 0), y + (face === "right" ? 0 : 0.2), z, dot(0, 0, 3.1, "#14532D") + dot(0, 0, 2.3, K.green)) ,
    [x, y - 3, z - 3, x + 0.4, y + 3, z + 3]
  );
};

// ---------- chargers ----------
const chargerFace = (w, h, on) =>
  rect(0, 0, w, h, "#17243D", 3.2) +
  rect(0.9, 0.9, w - 1.8, h - 1.8, "#22345A", 2.6) +
  dot(w / 2, h * 0.38, w * 0.31, on ? "#123B2A" : "#1B2B4B") +
  `<circle cx="${w / 2}" cy="${round(h * 0.38)}" r="${round(w * 0.31)}" fill="none" stroke="${on ? K.green : "#5B7096"}" stroke-width="1.3"/>` +
  bolt(w / 2, h * 0.38, w * 0.4, on ? "#4ADE80" : "#C7D5EA") +
  rect(w / 2 - 3, h * 0.72, 6, 1.3, on ? K.green : "#5B7096", 0.6);

/** Wallbox on a wall that looks to the lower left. (x, y, z) is its lower left back corner. */
export const wallbox = (x, y, z, { on = false, w = 18, h = 27, d = 7 } = {}) => {
  return group(
    alongY(roundRect(x, z, w, h, 3.6), y, y + d, "#F8FAFC", { endB: null, endA: null }),
    item(onLeft(x, y + d, z + h, chargerFace(w, h, on)), [x, y, z, x + w, y + d, z + h]),
    alongY(circle(x + w / 2, z - 4.5, 3.2, 20), y, y + 4, K.dark)
  );
};
/** Wallbox on a wall that looks to the lower right. */
export const wallboxRight = (x, y, z, { on = false, w = 18, h = 27, d = 7 } = {}) => {
  return group(
    alongX(roundRect(y, z, w, h, 3.6), x, x + d, "#F8FAFC", { endB: null, endA: null }),
    item(onRight(x + d, y + w, z + h, chargerFace(w, h, on)), [x, y, z, x + d, y + w, z + h]),
    alongX(circle(y + w / 2, z - 4.5, 3.2, 20), x, x + 4, K.dark)
  );
};
/** Free-standing charging post. face: the side its screen looks to. */
export const post = (x, y, { on = true, face = "left", h = 50, color = "#F8FAFC", w = 16, d = 11 } = {}) => {
  const [sx, sy] = face === "left" ? [w, d] : [d, w];
  const art =
    rect(1.6, 1.8, w - 3.2, h * 0.34, "#17243D", 1.6) +
    bolt(w / 2, 1.8 + h * 0.17, h * 0.2, on ? "#4ADE80" : "#C7D5EA") +
    rect(1.6, h * 0.43, w - 3.2, 1.4, on ? K.green : "#8FA1BC", 0.7) +
    dot(w / 2, h * 0.6, 2.9, "#22314F") +
    dot(w / 2, h * 0.6, 1.5, "#5B7096");
  const face2 =
    face === "left" ? onLeft(x, y + sy, 2 + h, art) : onRight(x + sx, y + sy, 2 + h, art);
  return group(
    box(x - 2, y - 2, 0, sx + 4, sy + 4, 2, "#9AA9BF", { r: 2 }),
    box(x, y, 2, sx, sy, h, color, { r: 1.6 }),
    item(face2, [x, y, 2, x + sx, y + sy, 2 + h]),
    box(x - 0.6, y - 0.6, 2 + h, sx + 1.2, sy + 1.2, 2, on ? K.green : K.blue, { r: 2 })
  );
};

/** Distribution board on a wall that looks to the lower right. */
export const board = (x, y, z, { open = false, w = 34, h = 44 } = {}) => {
  const d = 7;
  const breakers = [0, 1, 2]
    .map((row) =>
      rect(4, 6 + row * 12, w - 8, 9, "#DCE5F0", 0.8) +
      Array.from({ length: 6 }, (_, i) =>
        rect(5 + i * ((w - 10) / 6), 7 + row * 12, (w - 10) / 6 - 0.9, 7, "#F8FAFC", 0.5) +
        rect(5.9 + i * ((w - 10) / 6), 8.6 + row * 12, (w - 10) / 6 - 2.7, 3, row === 2 && i > 2 ? K.green : i === 0 ? K.bordo : K.blue, 0.4)
      ).join("")
    )
    .join("");
  const inside = rect(0, 0, w, h, "#AEBCD0", 1.2) + rect(1.8, 1.8, w - 3.6, h - 3.6, "#6F82A0", 0.8) + breakers;
  const closed =
    rect(0, 0, w, h, "#DFE7F1", 1.2) +
    rect(1.6, 1.6, w - 3.2, h - 3.2, "#EEF3F9", 0.8, 'stroke="#B9C6D8" stroke-width=".5"') +
    `<path d="M${w / 2} 9l6.6 11.4H${w / 2 - 6.6}z" fill="${K.sun}" stroke="#92610A" stroke-width=".7" stroke-linejoin="round"/>` +
    bolt(w / 2, 16.6, 7, INK) +
    rect(w - 5.4, h / 2 - 3, 1.7, 7, "#7D8DA6", 0.8) +
    line(`M${w / 2 - 7} ${h - 9}h14M${w / 2 - 7} ${h - 6.4}h9`, "#B9C6D8", 0.9);
  const body = group(
    box(x, y, z, d, w, h, "#E6ECF4", { r: 0 }),
    item(onRight(x + d, y + w, z + h, open ? inside : closed), [x, y, z, x + d, y + w, z + h])
  );
  if (!open) return body;
  // The door is swung wide open, so its inside is seen from the front.
  const reach = [10, w - 4];
  const door = loft(
    [[x + d, y + w, z], [x + d - 1.2, y + w + 0.6, z], [x + d - 1.2, y + w + 0.6, z + h], [x + d, y + w, z + h]],
    [[x + d + reach[0], y + w + reach[1], z], [x + d + reach[0] - 1.2, y + w + reach[1] + 0.6, z], [x + d + reach[0] - 1.2, y + w + reach[1] + 0.6, z + h], [x + d + reach[0], y + w + reach[1], z + h]],
    "#F3F7FC"
  );
  const note = onPlane([-reach[0] / w, -reach[1] / w, 0], [0, 0, -1], [x + d + reach[0], y + w + reach[1], z + h],
    rect(7, 8, 18, 16, "#FFFFFF", 1, 'stroke="#C6D2E2" stroke-width=".6"') + line("M10 12.4h12M10 15.6h12M10 18.8h7", "#9DB0CB", 0.9));
  return group(body, door, item(note, door.box));
};

/** Tray that carries cables along a wall. */
export const tray = (from, to, size = 5) => beam(from, to, size, "#B7C4D6");

// ---------- people ----------
const limb = (points, color, width) => line(`M${points.map((p) => p.map(round).join(" ")).join("L")}`, color, width);
/**
 * Person standing at (x, y, z). Drawn facing the viewer, 42 units tall.
 * arms: [[elbow, hand], [elbow, hand]] in figure coordinates, y up.
 */
export const person = (x, y, {
  z = 0,
  flip = false,
  vest = K.green,
  shirt = "#DCE7F5",
  legs = "#2B4570",
  helmet = null,
  hair = "#3B2A24",
  skin = K.skin,
  arms = [[[-7.5, 24], [-5.6, 17.5]], [[7.6, 24], [6, 17.5]]],
  hold = "",
  holdBehind = "",
  long = false,
} = {}) => {
  const [sx, sy] = project([x, y, z]);
  const Y = (v) => -v;
  const dark = mix(legs, INK, 0.4);
  const arm = ([elbow, hand], shoulder, width = 4) =>
    limb([[shoulder, Y(30.4)], [elbow[0], Y(elbow[1])], [hand[0], Y(hand[1])]], mix(shirt, INK, shoulder > 0 ? 0.12 : 0.02), width) +
    dot(hand[0], Y(hand[1]), 1.9, skin);
  const torso = `M-5.9 ${Y(31)}C-5.9 ${Y(33.6)} -3.4 ${Y(34)} 0 ${Y(34)}S5.9 ${Y(33.6)} 5.9 ${Y(31)}L5 ${Y(long ? 14 : 17.4)}Q0 ${Y(long ? 12.6 : 16)} -5 ${Y(long ? 14 : 17.4)}Z`;
  const half = `M0 ${Y(34)}C3.4 ${Y(34)} 5.9 ${Y(33.6)} 5.9 ${Y(31)}L5 ${Y(long ? 14 : 17.4)}Q2.6 ${Y(long ? 12.9 : 16.3)} 0.6 ${Y(long ? 12.7 : 16.1)}Z`;
  const figure =
    holdBehind +
    limb([[2.3, Y(17.5)], [2.8, Y(9)], [3, Y(1.9)]], dark, 4.3) +
    limb([[-2.3, Y(17.5)], [-2.7, Y(9)], [-2.9, Y(1.3)]], legs, 4.3) +
    `<path d="M0.9 ${Y(0)}h5.4a1.6 1.6 0 0 0-1.4-2.6H.9zM-5 ${Y(-0.7)}h5.2a1.6 1.6 0 0 0-1.4-2.6H-5z" fill="${INK}"/>` +
    arm(arms[1], 5) +
    `<path d="${torso}" fill="${vest}"/><path d="${half}" fill="${INK}" opacity=".13"/>` +
    (helmet
      ? line(`M-5.3 ${Y(23.5)}Q0 ${Y(22)} 5.3 ${Y(23.5)}`, "#F8FAFC", 1.5) +
        line(`M-2.9 ${Y(33.4)}V${Y(23)}M2.9 ${Y(33.4)}V${Y(23)}`, "#F8FAFC", 1.1)
      : "") +
    rect(-1.7, Y(36.2), 3.4, 3.4, mix(skin, INK, 0.15), 1) +
    dot(0, Y(39), 4.4, skin) +
    (helmet
      ? `<path d="M-5 ${Y(39.6)}a5 5.4 0 0 1 10 0z" fill="${helmet}"/><path d="M0.6 ${Y(45)}a5 5.4 0 0 1 4.4 5.4h-3z" fill="${INK}" opacity=".12"/>` +
        rect(-5.9, Y(40.3), 11.8, 1.6, mix(helmet, INK, 0.12), 0.8)
      : `<path d="M-4.6 ${Y(39.2)}a4.6 4.9 0 0 1 9.2 0c-1.2-1.4-2.8-2-4.8-2s-3.2.6-4.4 2z" fill="${hair}"/>`) +
    arm(arms[0], -5) +
    hold;
  return item(
    `<g transform="translate(${round(sx)} ${round(sy)})${flip ? " scale(-1 1)" : ""}">${figure}</g>`,
    [x - 4, y - 4, z, x + 4, y + 4, z + 44]
  );
};
export const personShadow = (x, y, z = 0) =>
  onTop(x, y, z, `<ellipse cx="2.5" cy="-2.5" rx="10" ry="5.4" transform="rotate(-50)" fill="${INK}" opacity=".15"/>`);

const tablet = (x, y, w = 9, h = 7) =>
  rect(x, y, w, h, "#17243D", 1) + rect(x + 0.8, y + 0.8, w - 1.6, h - 1.6, "#BFE0FF", 0.5) +
  line(`M${x + 2} ${y + h - 2.4}l1.6-1.8 1.5 1 2-2.2`, K.green, 0.8);
export const POSE = {
  tablet: {
    arms: [[[-7.4, 23.6], [-2.6, 22.4]], [[7.4, 23.6], [3.4, 22.4]]],
    hold: tablet(-4.4, -27.6) + dot(-4.6, -23.2, 1.7, K.skin) + dot(4.6, -23.2, 1.7, K.skin),
  },
  point: { arms: [[[-9.4, 31.6], [-15, 35.4]], [[7.4, 23.8], [5.4, 18]]] },
  work: { arms: [[[-9, 31], [-11.5, 37.5]], [[-1.4, 27.6], [-8.4, 32.4]]] },
  high: { arms: [[[-8.4, 35], [-7.4, 43]], [[6.6, 35.6], [2.4, 43]]] },
  shake: { arms: [[[-9.2, 25.4], [-14.5, 25.6]], [[7.4, 23.8], [5.6, 17.6]]] },
  rest: {},
};

// ---------- solar ----------
/** Tilted row of modules that looks to the lower left. (x, y) is the back left corner. */
export const panelRow = (x, y, z, count, { cell = 15, depth = 17, rise = 9, leg = 3, ghost = false, gap = 0.8 } = {}) => {
  const w = count * (cell + gap) - gap;
  const v = [0, depth / 20, -rise / 20];
  const top = z + leg + rise;
  const module = (i) => {
    const left = i * (cell + gap);
    if (ghost)
      return rect(left, 0, cell, 20, "#DCEBFB", 0.6, `fill-opacity=".75" stroke="${K.blue}" stroke-width=".8" stroke-dasharray="2.4 1.5"`);
    return (
      rect(left, 0, cell, 20, "#E4ECF6", 0.4) +
      rect(left + 0.6, 0.6, cell - 1.2, 18.8, K.cell) +
      `<path d="M${round(left + 0.6)} .6h${round((cell - 1.2) * 0.62)}L${round(left + 0.6 + (cell - 1.2) * 0.2)} 19.4H${round(left + 0.6)}z" fill="#FFFFFF" opacity=".1"/>` +
      line(
        `M${round(left + cell / 3)} .8v18.4M${round(left + (2 * cell) / 3)} .8v18.4M${round(left + 0.8)} 5.4h${round(cell - 1.6)}M${round(left + 0.8)} 10h${round(cell - 1.6)}M${round(left + 0.8)} 14.6h${round(cell - 1.6)}`,
        "#8FB3DF",
        0.35
      )
    );
  };
  const art = onPlane([1, 0, 0], v, [x, y, top], Array.from({ length: count }, (_, i) => module(i)).join(""));
  const size = [x, y, z, x + w, y + depth, top];
  if (ghost) return item(art, size);
  const side = `<path d="${pathOf([[x + w, y, z], [x + w, y, top], [x + w, y + depth, z + leg], [x + w, y + depth, z]])}" fill="#93A3BB"/>` +
    `<path d="${pathOf([[x + w, y + 2.4, z + 0.6], [x + w, y + 2.4, top - 2.6], [x + w, y + depth - 2, z + leg - 0.4], [x + w, y + depth - 2, z + 0.6]])}" fill="#5F7190"/>`;
  const foot = `<path d="${pathOf([[x, y + depth, z], [x + w, y + depth, z], [x + w, y + depth, z + leg], [x, y + depth, z + leg]])}" fill="#7789A5"/>`;
  return group(item(foot + side + art, size));
};

// ---------- surroundings ----------
export const tree = (x, y, size = 1, z = 0) => {
  const [sx, sy] = project([x, y, z]);
  const s = size;
  const ball = (cx, cy, r) =>
    dot(sx + cx * s, sy + cy * s, round(r * s), K.leaf) ;
  return item(
    line(`M${round(sx)} ${round(sy)}v${round(-16 * s)}`, "#8A6A4B", 2.6 * s) +
      ball(0, -25, 11) + ball(-6.5, -19, 7.5) + ball(6.5, -19.5, 8) +
      dot(sx - 3.4 * s, sy - 28.5 * s, round(6 * s), "#7FCF9C", 'opacity=".75"') +
      dot(sx + 7.4 * s, sy - 18 * s, round(5.4 * s), "#2F8F58", 'opacity=".45"'),
    [x - 7 * s, y - 7 * s, z, x + 7 * s, y + 7 * s, z + 36 * s]
  );
};
export const plant = (x, y) => {
  const [sx, sy] = project([x, y, 8]);
  return group(
    cylinder(x, y, 0, 5, 8, K.bordo, { top: "#5B4636" }),
    item(
      [[-7, -11], [-3.6, -16], [0.6, -18.5], [4.6, -15.5], [7.6, -10.5]]
        .map(([dx, dy], i) => `<path d="M${round(sx)} ${round(sy)}q${round(dx * 0.1 - 2)} ${round(dy * 0.7)} ${dx} ${dy}q${round(-dx * 0.25 + 3)} ${round(-dy * 0.2)} ${-dx} ${-dy}z" fill="${i % 2 ? "#3E9A63" : K.leaf}"/>`)
        .join(""),
      [x - 5, y - 5, 8, x + 5, y + 5, 27]
    )
  );
};
export const sun = (x, y, r) =>
  dot(x, y, round(r * 1.75), "#FDE68A", 'opacity=".35"') + dot(x, y, r, K.sun) + dot(x - r * 0.25, y - r * 0.25, round(r * 0.62), "#FCD34D");

/** Window with a frame, for onLeft / onRight. */
export const windowArt = (x, y, w, h, { bars = 1, lit = false } = {}) => {
  const glass = lit ? "#FDE9B4" : "#B9D6F2";
  return (
    rect(x - 1.2, y - 1.2, w + 2.4, h + 2.4, "#FFFFFF", 0.6) +
    rect(x, y, w, h, glass) +
    `<path d="M${round(x + w * 0.12)} ${round(y + h)}L${round(x + w * 0.5)} ${y}h${round(w * 0.24)}L${round(x + w * 0.36)} ${round(y + h)}z" fill="#FFFFFF" opacity=".35"/>` +
    Array.from({ length: bars }, (_, i) => rect(x + ((i + 1) * w) / (bars + 1) - 0.5, y, 1, h, "#FFFFFF")).join("")
  );
};
export const cone = (x, y) =>
  group(
    box(x - 4, y - 4, 0, 8, 8, 1, "#DB6B2C", { r: 1.4 }),
    loft(circle(x, y, 3, 16).map(([a, b]) => [a, b, 1]), circle(x, y, 2, 16).map(([a, b]) => [a, b, 6]), "#F0803C", { endB: null }),
    loft(circle(x, y, 2, 16).map(([a, b]) => [a, b, 6]), circle(x, y, 1.5, 16).map(([a, b]) => [a, b, 8.4]), "#FFFFFF", { endB: null }),
    loft(circle(x, y, 1.5, 16).map(([a, b]) => [a, b, 8.4]), circle(x, y, 0.6, 16).map(([a, b]) => [a, b, 13]), "#F0803C")
  );
export const carton = (x, y, w, d, h, z = 0) =>
  group(
    box(x, y, z, w, d, h, K.wood),
    item(onLeft(x, y + d, z + h, rect(w / 2 - 1.3, 0, 2.6, h * 0.34, "#F3E3C8") + rect(w - 8, h - 6, 5.4, 3.2, "#F8FAFC", 0.4)) + onTop(x, y, z + h, rect(w / 2 - 1.3, 0, 2.6, d, "#F3E3C8")), [x, y, z, x + w, y + d, z + h])
  );
export const toolbox = (x, y) =>
  group(
    box(x, y, 0, 18, 9, 8, K.bordo, { r: 1 }),
    box(x, y, 8, 18, 9, 1.6, "#2B3B59", { r: 1 }),
    item(line(straight([[x + 5, y + 4.5, 9.6], [x + 5, y + 4.5, 13], [x + 13, y + 4.5, 13], [x + 13, y + 4.5, 9.6]]), "#B9C6D8", 1.6), [x + 5, y + 4, 9.6, x + 13, y + 5, 13.6])
  );

/** Rounded base plate that every small scene stands on. */
export const base = (x0, y0, x1, y1, color, { thick = 9, r = 10, edge = K.slab } = {}) => {
  const plan = roundRect(x0, y0, x1 - x0, y1 - y0, r, 6);
  const [cx, cy] = project([(x0 + x1) / 2, (y0 + y1) / 2, -thick - 12]);
  return (
    `<ellipse cx="${round(cx)}" cy="${round(cy)}" rx="${round((x1 - x0 + y1 - y0) * 0.41)}" ry="${round((x1 - x0 + y1 - y0) * 0.235)}" fill="url(#halo)"/>` +
    loft(plan.map(([x, y]) => [x, y, -thick]), plan.map(([x, y]) => [x, y, 0]), edge, { endB: color }).svg
  );
};
export const HALO =
  '<radialGradient id="halo"><stop offset=".55" stop-color="#2D65A9" stop-opacity=".2"/><stop offset="1" stop-color="#2D65A9" stop-opacity="0"/></radialGradient>';

/** Round badge with a tick, drawn flat above a place. */
export const badge = (point, { color = "#16A34A", r = 11, art } = {}) => {
  const [x, y] = project(point);
  return (
    dot(x, y + 1.6, r + 1.8, INK, 'opacity=".16"') +
    dot(x, y, r + 1.6, "#FFFFFF") +
    dot(x, y, r, color) +
    (art ? art(x, y) : check(x, y + 0.4, r * 0.95, "#FFFFFF", r * 0.23))
  );
};

/** Card that floats above a scene and faces the viewer. */
export const card = (x, y, w, h, art) =>
  rect(x + 1.5, y + 3.5, w, h, INK, 6, 'opacity=".12"') +
  rect(x, y, w, h, "#FFFFFF", 6, 'stroke="#D5DFEC" stroke-width=".8"') +
  `<g transform="translate(${x} ${y})">${art}</g>`;
export const people = (scene, ...list) =>
  list.forEach(([x, y, options = {}]) => {
    scene.ground(options.z ? "" : personShadow(x, y));
    scene.add(person(x, y, options));
  });
export const TEAM = { vest: K.green, helmet: "#FFFFFF" };
export const LEAD = { vest: K.blue, helmet: "#FFFFFF" };
export const CLIENT = { vest: "#7A1738", shirt: "#8C2746", long: true, hair: "#2A211E" };
export const dashed = (points, color = K.blue, width = 1.8) =>
  line(straight(points), color, width, 'stroke-dasharray="4.4 4"');

// ---------- energy equipment ----------
/** Packaged substation: a small cabin with doors and louvres. */
export const kiosk = (x, y, { w = 30, d = 22, h = 24, z = 0 } = {}) => {
  const door = (at, width) =>
    rect(at, 4, width, h - 6, "#DDE6F1", 0.8, 'stroke="#9FB0C8" stroke-width=".6"') +
    Array.from({ length: 4 }, (_, i) => rect(at + 2, 6.6 + i * 2, width - 4, 1, "#9FB0C8", 0.5)).join("") +
    rect(at + width - 2.6, h / 2 + 1, 1.2, 4, "#7D8DA6", 0.6);
  return group(
    box(x - 1.5, y - 1.5, z, w + 3, d + 3, 2, "#AEBBCD"),
    box(x, y, z + 2, w, d, h, "#EEF3F9"),
    item(
      onLeft(x, y + d, z + 2 + h, door(2.4, w / 2 - 3.2) + door(w / 2 + 0.8, w / 2 - 3.2) +
        `<path d="M${w / 4 + 0.6} ${h - 9}l3.6 6.2h-7.2z" fill="${K.sun}" stroke="#92610A" stroke-width=".5" stroke-linejoin="round"/>` + bolt(w / 4 + 0.6, h - 5, 3.8, INK)) +
      onRight(x + w, y + d, z + 2 + h, rect(3, 5, d - 6, h - 12, "#C9D5E4", 0.8) + Array.from({ length: 5 }, (_, i) => rect(4.4, 6.6 + i * 2.1, d - 8.8, 1, "#8FA1BC", 0.5)).join("")),
      [x, y, z + 2, x + w, y + d, z + 2 + h]
    ),
    box(x - 2, y - 2, z + 2 + h, w + 4, d + 4, 2.6, K.blue)
  );
};
/** Distribution pole. The line runs along x; returns the pole and its wire points. */
export const pole = (x, y, h = 78) => {
  const arm = h - 8;
  const tips = [-9, 0, 9].map((dy) => [x, y + dy, arm + (dy ? 5 : 9)]);
  const pins = tips.map((t) =>
    item(line(straight([[t[0], t[1], arm], t]), "#8A9BB4", 1.4) + dot(...project(t), 1.7, K.bordo), [x - 1, t[1] - 1, arm, x + 1, t[1] + 1, t[2] + 1])
  );
  return {
    svg: group(
      loft(circle(x, y, 2.6, 14).map(([a, b]) => [a, b, 0]), circle(x, y, 1.7, 14).map(([a, b]) => [a, b, h - 2]), "#B7A48C"),
      beam([x, y - 11, arm], [x, y + 11, arm], 2.4, "#9AA9BF"),
      ...pins
    ),
    tips,
  };
};
/** Sagging wires between two lists of points. */
export const wires = (from, to, sag = 6, color = "#5C6F8D", width = 0.8) =>
  from.map((a, i) => {
    const b = to[i];
    const points = Array.from({ length: 9 }, (_, n) => {
      const t = n / 8;
      return [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * t - (k === 2 ? 4 * sag * t * (1 - t) : 0));
    });
    return item(line(straight(points), color, width), [
      ...[0, 1, 2].map((k) => Math.min(...points.map((p) => p[k]))),
      ...[0, 1, 2].map((k) => Math.max(...points.map((p) => p[k]))),
    ]);
  });
/** Steel lattice tower. The line runs along x. */
export const pylon = (x, y, { h = 100, z = 0, color = "#7F92AE" } = {}) => {
  const levels = [[0, 9.4], [0.17, 7.6], [0.32, 6], [0.45, 4.7], [0.56, 3.6], [0.65, 2.7], [0.8, 2.4], [0.93, 2], [1, 0.3]].map(([t, r]) => [z + t * h, r]);
  const corner = (i, sx, sy) => [x + sx * levels[i][1], y + sy * levels[i][1], levels[i][0]];
  const back = mix(color, "#FFFFFF", 0.35);
  let svg = "";
  const rail = (sx, sy, c, w) => line(straight(levels.map((_, i) => corner(i, sx, sy))), c, w);
  svg += rail(-1, -1, back, 1.1);
  for (let i = 0; i < levels.length - 2; i++) {
    svg += line(`${straight([corner(i, 1, 1), corner(i + 1, 1, -1)])}${straight([corner(i, 1, -1), corner(i + 1, 1, 1)])}${straight([corner(i + 1, 1, -1), corner(i + 1, 1, 1)])}`, mix(color, INK, 0.16), 0.75);
    svg += line(`${straight([corner(i, 1, 1), corner(i + 1, -1, 1)])}${straight([corner(i, -1, 1), corner(i + 1, 1, 1)])}${straight([corner(i + 1, -1, 1), corner(i + 1, 1, 1)])}`, color, 0.75);
  }
  svg += rail(1, -1, mix(color, INK, 0.16), 1.3) + rail(-1, 1, color, 1.3) + rail(1, 1, mix(color, INK, 0.1), 1.5);
  const tips = [];
  for (const [t, reach] of [[0.68, 15], [0.8, 19], [0.92, 14]]) {
    const at = z + t * h;
    for (const s of [-1, 1]) {
      const tip = [x, y + s * reach, at + 1.5];
      svg += line(`${straight([[x, y + s * 2, at], tip])}${straight([[x, y + s * 2, at + 5], tip])}${straight([[x, y + s * reach * 0.5, at + 0.7], [x, y + s * reach * 0.5, at + 3.4]])}`, color, 1);
      const low = [tip[0], tip[1], tip[2] - 6];
      svg += line(straight([tip, low]), K.bordo, 1.5, 'stroke-dasharray=".4 1.7"') + dot(...project(low), 0.9, "#5C6F8D");
      tips.push(low);
    }
  }
  const feet = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => box(x + sx * 9.4 - 2, y + sy * 9.4 - 2, z, 4, 4, 1.6, "#B9C4D3"));
  return { svg: group(...feet, item(svg, [x - 9, y - 19, z, x + 9, y + 19, z + h])), tips };
};

/** Oil transformer. s scales it. */
export const transformer = (x, y, s = 1, { z = 0, color = "#7E93B2" } = {}) => {
  const B = (a, b, c, w, d, h, tint, options) => box(x + a * s, y + b * s, z + c * s, w * s, d * s, h * s, tint, options && { ...options, r: (options.r ?? 0) * s });
  const C = (a, b, c, r, h, tint) => cylinder(x + a * s, y + b * s, z + c * s, r * s, h * s, tint);
  const bushing = (a, b, c, h, r, tint) => {
    const count = Math.round(h / 2.3);
    return group(
      C(a, b, c, r * 1.25, 1.6, "#AAB9CD"),
      ...Array.from({ length: count }, (_, i) => {
        const shrink = 1 - (i / count) * 0.35;
        return [C(a, b, c + 1.6 + i * 2.3, r * 0.68 * shrink, 1.3, mix(tint, INK, 0.25)), C(a, b, c + 2.9 + i * 2.3, r * shrink, 1, tint)];
      }).flat(),
      C(a, b, c + 1.6 + count * 2.3, r * 0.3, 3.4, "#D9B45B"),
      C(a, b, c + 5 + count * 2.3, r * 0.5, 1, "#D9B45B")
    );
  };
  const fins = (n, at) => Array.from({ length: n }, (_, i) => at(i));
  const pipeX = (y0, zc, r, x0, x1, tint) => alongX(circle(y + y0 * s, z + zc * s, r * s, 24), x + x0 * s, x + x1 * s, tint);
  return group(
    B(-2, 3, 0, 60, 5, 3, "#4A5D7C"), B(-2, 24, 0, 60, 5, 3, "#4A5D7C"),
    B(0, 2, 3, 56, 28, 36, color, { r: 1.5 }),
    // Cooling fins on the two visible sides
    ...fins(8, (i) => B(5 + i * 6, 30, 7, 2.6, 9, 28, mix(color, "#FFFFFF", 0.14))),
    B(4, 34, 33, 47, 2.4, 2.4, mix(color, INK, 0.15)), 
    ...fins(4, (i) => B(56, 5 + i * 6, 7, 9, 2.6, 28, mix(color, "#FFFFFF", 0.14))),
    B(-1.5, 0.5, 39, 59, 31, 2.4, mix(color, "#FFFFFF", 0.22), { r: 1.5 }),
    // Conservator on its brackets
    B(6, 5, 41.4, 2.4, 6, 9, mix(color, INK, 0.1)), B(30, 5, 41.4, 2.4, 6, 9, mix(color, INK, 0.1)),
    pipeX(8, 54, 6, 1, 38, mix(color, "#FFFFFF", 0.1)),
    item(onRight(x + 38 * s, y + 8 * s, z + 54 * s, `<g transform="scale(${s})">${dot(0, 0, 4.4, mix(color, INK, 0.12)) + dot(0, 0, 3, "#F8FAFC") + line("M0 .6l1.5-2", K.red, 0.7)}</g>`), [x + 38 * s, y + 2 * s, z + 48 * s, x + 38.1 * s, y + 14 * s, z + 60 * s]),
    bushing(46, 9, 41.4, 21, 4, "#8C3B3F"), 
    bushing(12, 22, 41.4, 21, 4, "#8C3B3F"), bushing(28, 22, 41.4, 21, 4, "#8C3B3F"), bushing(44, 22, 41.4, 21, 4, "#8C3B3F")
  );
};

/** Flatbed truck with its cab towards +x. load: what it carries. */
export const truck = (x, y, { load = [], color = K.blue } = {}) => {
  const W = 27;
  const wheel = (cx) =>
    group(
      alongY(circle(x + cx, 7, 7, 24), y + W - 7, y + W, "#26334D"),
      item(onLeft(x + cx, y + W, 7, dot(0, 0, 7, "#1C2740") + dot(0, 0, 4, "#D5DEEA") + dot(0, 0, 1.6, "#8796AD") + Array.from({ length: 6 }, (_, i) => dot(2.8 * Math.cos(i * 1.047), 2.8 * Math.sin(i * 1.047), 0.45, "#6D7F9B")).join("")), [x + cx - 7, y + W, 0, x + cx + 7, y + W + 0.1, 14])
    );
  const cab = [[70, 8], [95, 8], [96, 12], [96, 21], [92, 37], [89.5, 40], [71, 40], [70, 39]];
  const shade = tone(color, [0, 1, 0]);
  const normal = tone(color, [1, 0, 0]);
  return group(
    alongY(circle(x + 16, 7, 7, 20), y + 1, y + 8, "#26334D"), alongY(circle(x + 84, 7, 7, 20), y + 1, y + 8, "#26334D"),
    box(x + 2, y + 5, 7, 90, W - 10, 5, "#2B3B59"),
    wheel(14), wheel(31), wheel(83),
    box(x, y, 13, 68, W, 3, "#AEBBCD"),
    ...load,
    alongY(cab.map(([a, b]) => [x + a, b]), y + 0.5, y + W - 0.5, color),
    item(
      onLeft(x, y + W - 0.5, 0,
        `<path d="M76 -22.6H93.4L90.6 -35.6q-.5-1.4-2-1.4H76z" fill="#3B5578"/><path d="M79 -22.6l4.4-14.4h3.4L82.4 -22.6z" fill="#fff" opacity=".16"/>` +
        line("M74.4 -37.6V-11.6M74.4 -11.6H77", INK, 0.45, 'opacity=".3"') + rect(76, -19.6, 5, 1.2, mix(shade, INK, 0.35), 0.6) + rect(74, -11, 18, 1.6, mix(shade, INK, 0.3), 0.8) + bolt(84, -15.4, 6.6, "#FFFFFF")) +
      `<path d="${pathOf([[x + 95.8, y + 2.6, 22.4], [x + 95.8, y + W - 2.6, 22.4], [x + 92.5, y + W - 4, 36], [x + 92.5, y + 4, 36]])}" fill="#4A678F"/>` +
      `<path d="${pathOf([[x + 95.8, y + 8, 22.4], [x + 95.8, y + 13, 22.4], [x + 92.5, y + 9, 36], [x + 92.5, y + 5, 36]])}" fill="#fff" opacity=".18"/>` +
      onRight(x + 96.1, y + W - 0.5, 0, rect(2, -19, W - 5, 3.4, mix(normal, INK, 0.35), 1.2) + rect(1.6, -14, 5, 2.6, "#FEF3C7", 1) + rect(W - 7.6, -14, 5, 2.6, "#FEF3C7", 1) + rect(7.6, -14.2, W - 16, 3, "#F8FAFC", 0.6)),
      [x + 70, y, 8, x + 96.2, y + W, 40]
    )
  );
};
/** Pallet with a stack of solar modules. */
export const pallet = (x, y, z, { w = 28, d = 20, n = 5 } = {}) =>
  group(
    box(x, y, z, w, d, 2.4, K.wood),
    ...Array.from({ length: n }, (_, i) => box(x + 0.8, y + 0.8, z + 2.4 + i * 2, w - 1.6, d - 1.6, 1.4, i % 2 ? "#D5DFEC" : "#5E7FAE")),
    box(x + 0.8, y + 0.8, z + 2.4 + n * 2, w - 1.6, d - 1.6, 1.4, K.cell),
    item(
      onTop(x + 0.8, y + 0.8, z + 3.8 + n * 2, line(`M${(w - 1.6) / 3} .4v${d - 2.4}M${((w - 1.6) * 2) / 3} .4v${d - 2.4}M.4 ${(d - 1.6) / 2}h${w - 2.4}`, "#8FB3DF", 0.5)) +
        line(`${straight([[x + w * 0.3, y + d - 0.6, z + 2.4], [x + w * 0.3, y + d - 0.6, z + 3.9 + n * 2], [x + w * 0.3, y + 0.8, z + 3.9 + n * 2]])}${straight([[x + w * 0.72, y + d - 0.6, z + 2.4], [x + w * 0.72, y + d - 0.6, z + 3.9 + n * 2], [x + w * 0.72, y + 0.8, z + 3.9 + n * 2]])}`, "#F0803C", 1),
      [x, y, z + 2.4, x + w, y + d, z + 4 + n * 2]
    )
  );
/** Wall-mounted inverter on a wall that looks to the lower right. */
export const inverter = (x, y, z, { on = true } = {}) =>
  group(
    box(x, y, z, 6, 15, 19, "#F8FAFC"),
    item(onRight(x + 6, y + 15, z + 19, rect(1.6, 2, 11.8, 5.4, "#17243D", 0.8) + line("M3 6l2-1.6 2 .8 2.4-2.4 2 1", on ? "#4ADE80" : "#8FA1BC", 0.8) + rect(1.6, 15.4, 11.8, 1.6, on ? K.green : "#9FB0C8", 0.8) + Array.from({ length: 3 }, (_, i) => rect(3, 9.2 + i * 1.8, 9, 0.8, "#C3CEDD", 0.4)).join("")), [x, y, z, x + 6.1, y + 15, z + 19])
  );
/** Table with a plan lying on it. */
export const planTable = (x, y, { w = 30, d = 20, h = 16 } = {}) =>
  group(
    ...[[1.5, 1.5], [w - 4, 1.5], [1.5, d - 4], [w - 4, d - 4]].map(([a, b]) => box(x + a, y + b, 0, 2.5, 2.5, h, "#8192AC")),
    box(x, y, h, w, d, 2, "#F8FAFC", { r: 1 }),
    item(onTop(x + 3, y + 3, h + 2, rect(0, 0, w - 6, d - 6, K.blue, 0.6) + `<path d="M3 3h${w - 16}v${d - 12}h-${w - 16}zM3 ${(d - 6) / 2}h${w - 16}M${(w - 10) / 2} 3v${d - 12}M${w - 11} 3h3M${w - 11} 5.6h3M${w - 11} 8.2h3" fill="none" stroke="#D9E8FA" stroke-width=".7"/>`), [x, y, h + 2, x + w, y + d, h + 2.1])
  );
/** Workshop or warehouse with a flat roof and a low parapet. */
export const factory = (x, y, w, d, h, { front = "", side = "", color = K.wall, band = K.blue, rim = 4 } = {}) =>
  group(
    box(x, y, 0, w, d, h, color, { top: "#D9E2EE" }),
    item(
      onLeft(x, y + d, h, rect(0, 0, w, 5, band) + front) + onRight(x + w, y + d, h, rect(0, 0, d, 5, band) + side),
      [x, y, 0, x + w, y + d, h]
    )
  );
/** Parapet pieces: the back pair goes under the roof contents, the front pair over them. */
export const parapet = (x, y, w, d, h, { rim = 2.6, up = 4, color = "#F8FAFC" } = {}) => ({
  back: [box(x, y, h, w, rim, up, color), box(x, y + rim, h, rim, d - rim, up, color)],
  front: [box(x + w - rim, y + rim, h, rim, d - rim, up, color), box(x + rim, y + d - rim, h, w - 2 * rim, rim, up, color)],
});
export { bolt, cable, check, dot, line, rect };

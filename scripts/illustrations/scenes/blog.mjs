// Covers of the blog articles, 16:10 with room to be cut to 16:8.
import { Scene, alongX, alongY, bolt, box, cable, check, circle, cylinder, dot, group, item, line, loft, mix, onLeft, onRight, onTop, project, rect, round, scaled, shadow, straight } from "../iso.mjs";
import { CLIENT, HALO, K, LEAD, POSE, TEAM, base, car, card, carShadow, dashed, factory, inverter, kiosk, panelRow, parapet, people, person, pole, post, sun, toolbox, transformer, tree, wallbox, windowArt, wires } from "../parts.mjs";

const SIZE = { width: 1600, height: 1000 };
const cover = (s, [cx, cy, width], from, to, { glow = 1, defs = "" } = {}) => {
  const height = width / 1.6;
  const view = [cx - width / 2, cy - height / 2, width, height];
  const ring = (r, opacity) => `<circle cx="${cx}" cy="${cy}" r="${round(r)}" fill="#FFFFFF" opacity="${opacity}"/>`;
  return s.render({
    view,
    ...SIZE,
    defs: `${HALO}<linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>${defs}`,
    background: `<rect x="${round(view[0])}" y="${round(view[1])}" width="${width}" height="${height}" fill="url(#sky)"/>${ring(width * 0.43, 0.3 * glow)}${ring(width * 0.31, 0.4 * glow)}`,
  });
};
const smallCar = (s, x, y, dir, color, size) => {
  const [px, py] = project([x, y, 0]);
  s.ground(`<g transform="translate(${round(px)} ${round(py)}) scale(${size})">${carShadow(0, 0, dir)}</g>`);
  s.add(scaled(() => car(0, 0, dir, color), [x, y, 0], size));
};
const pin = ([x, y, z], color, size = 1) => {
  const [px, py] = project([x, y, z]);
  return (
    `<ellipse cx="${round(px)}" cy="${round(py)}" rx="${5 * size}" ry="${2.6 * size}" fill="#1B2B4B" opacity=".25"/>` +
    `<g transform="translate(${round(px)} ${round(py)}) scale(${size})"><path d="M0 0C-3.4-8-12-12.5-12-22a12 12 0 0 1 24 0C12-12.5 3.4-8 0 0z" fill="${color}" stroke="#FFFFFF" stroke-width="1.6"/>${dot(0, -22, 7.8, "#FFFFFF")}${bolt(0, -22, 11, color)}</g>`
  );
};
const block = (x, y, w, d, h, { color = "#F4F7FB", roof = K.blue, cols = 3, rows = 3, side = 2 } = {}) => {
  const grid = (width, n, seed) => {
    const cell = width / n;
    return Array.from({ length: rows }, (_, r) => Array.from({ length: n }, (_, c) => windowArt(c * cell + cell * 0.24, 6 + (r * (h - 12)) / rows, cell * 0.52, ((h - 12) / rows) * 0.58, { bars: 0, lit: (r * 2 + c + seed) % 5 === 0 })).join("")).join("");
  };
  return group(
    box(x, y, 0, w, d, h, color),
    item(onLeft(x, y + d, h, grid(w, cols, 1)) + onRight(x + w, y + d, h, grid(d, side, 3)), [x, y, 0, x + w, y + d, h]),
    box(x - 1, y - 1, h, w + 2, d + 2, 2.4, roof)
  );
};
/** Round dome as a stack of rings. */
const dome = (x, y, z, r, color) =>
  group(
    ...Array.from({ length: 7 }, (_, i) => {
      const ring = (k) => circle(x, y, Math.max(0.3, r * Math.cos((k / 7) * (Math.PI / 2))), 28).map(([a, b]) => [a, b, z + r * 0.9 * Math.sin((k / 7) * (Math.PI / 2))]);
      return loft(ring(i), ring(i + 1), color);
    }),
    cylinder(x, y, z + r * 0.9, 0.5, 3.4, "#D9B45B")
  );

/** Block of flats with balconies over an open ground floor. */
const flats = (x, y, w, d, h, { floors = 3, cols = 4, ground = 36 } = {}) => {
  const step = (h - ground - 6) / floors;
  const cell = w / cols;
  const face = Array.from({ length: floors }, (_, f) =>
    Array.from({ length: cols }, (_, c) => windowArt(c * cell + cell * 0.16, 9 + f * step, cell * 0.36, step * 0.6, { bars: 0, lit: (c * 3 + f * 2) % 5 === 0 }) + windowArt(c * cell + cell * 0.6, 9 + f * step, cell * 0.24, step * 0.6, { bars: 0 })).join("")
  ).join("");
  const side = Array.from({ length: floors }, (_, f) => [0.16, 0.6].map((t, i) => windowArt(d * t, 9 + f * step, d * 0.24, step * 0.6, { bars: 0, lit: (f + i) % 4 === 1 })).join("")).join("");
  const balconies = [];
  for (let f = floors - 1; f >= 0; f--)
    for (let c = 0; c < cols; c++) {
      const [bx, bz] = [x + c * cell + cell * 0.1, h - 9 - f * step - step * 0.66];
      const bw = cell * 0.8;
      balconies.push(group(
        box(bx, y + d, bz, bw, 6, 1.4, "#FFFFFF"),
        item(
          onLeft(bx, y + d + 6, bz + 7.6, rect(0, 0, bw, 6.2, "#C5DBF1", 0, 'opacity=".75"') + rect(0, -0.5, bw, 1, "#FFFFFF")) +
          onRight(bx + bw, y + d + 6, bz + 7.6, rect(0, 0, 6, 6.2, "#AFC9E4", 0, 'opacity=".75"') + rect(0, -0.5, 6, 1, "#FFFFFF")),
          [bx, y + d, bz + 1.4, bx + bw, y + d + 6, bz + 8.2]
        )
      ));
    }
  return [
    group(
      box(x, y, 0, w, d, h, "#F6F8FC", { top: "#DCE5F0" }),
      item(
        onLeft(x, y + d, h, rect(0, 0, w, 3.6, K.blue) + face + rect(0, h - ground, w, ground, "#E6EDF6") + rect(0, h - ground - 1, w, 1.8, "#C4D1E2")) +
        onRight(x + w, y + d, h, rect(0, 0, d, 3.6, K.blue) + side + rect(0, h - ground - 1, d, 1.8, "#B3C2D6")),
        [x, y, 0, x + w, y + d, h]
      )
    ),
    ...Object.values(parapet(x, y, w, d, h, { rim: 2, up: 3 })).flat(),
    ...balconies,
  ];
};
/** Two electricity meters in one cabinet, on a wall that looks to the lower left. */
const meters = (x, y, z) => {
  const meter = (at, color) => rect(at, 3.4, 9, 13, "#FFFFFF", 1.2, 'stroke="#B0BFD3" stroke-width=".5"') + rect(at + 1.3, 5, 6.4, 3.4, "#17243D", 0.5) + line(`M${at + 2.2} 6.8h1.2m.8 0h1.2m.8 0h1`, "#4ADE80", 1) + dot(at + 4.5, 12.2, 2.2, color);
  return group(box(x, y, z, 26, 5, 20, "#E6ECF4"), item(onLeft(x, y + 5, z + 20, meter(3, K.blue) + meter(14, K.bordo)), [x, y, z, x + 26, y + 5.1, z + 20]));
};
const tractor = (x, y) => {
  const tyre = (cx, r, side) => {
    const [y0, y1] = side ? [y + 19, y + 26] : [y, y + 7];
    return group(
      alongY(circle(x + cx, r, r, 28), y0, y1, "#26334D"),
      item(side ? onLeft(x + cx, y1, r, dot(0, 0, r, "#1C2740") + dot(0, 0, r * 0.58, "#F4C542") + dot(0, 0, r * 0.2, "#9A7411")) : "", [x + cx - r, y1, 0, x + cx + r, y1 + 0.1, 2 * r])
    );
  };
  return group(
    tyre(13, 11, 0), tyre(43, 6.5, 0),
    box(x + 8, y + 7, 8, 42, 12, 5, "#2B3B59"),
    box(x + 24, y + 7, 13, 28, 12, 9, K.bordo, { r: 1.4 }),
    box(x + 6, y + 5, 13, 19, 16, 7, K.bordo),
    box(x + 8, y + 6, 20, 15, 14, 14, "#A9CBEC"),
    item(
      onLeft(x + 8, y + 20, 34, rect(0, 0, 1.4, 14, "#33435F") + rect(13.6, 0, 1.4, 14, "#33435F")) + onRight(x + 23, y + 20, 34, rect(0, 0, 1.4, 14, "#33435F") + rect(12.6, 0, 1.4, 14, "#33435F")) +
      onRight(x + 52, y + 19, 22, rect(2, 2, 8, 5, "#2B3B59", 0.6) + dot(1.6, 1.8, 1, "#FEF3C7") + dot(10.4, 1.8, 1, "#FEF3C7")),
      [x + 8, y + 6, 13, x + 52.1, y + 20.1, 34]
    ),
    box(x + 6.6, y + 4.6, 34, 18, 17, 2, K.bordo, { r: 1.4 }),
    cylinder(x + 42, y + 10, 22, 1, 11, "#4A5D7C"),
    tyre(13, 11, 1), tyre(43, 6.5, 1)
  );
};

const covers = {
  // Charging network spreading over the city
  "blog-ev-ag": () => {
    const s = new Scene();
    const [W, D] = [214, 176];
    s.ground(base(0, 0, W, D, K.grass, { edge: "#B4CCBE" }));
    s.ground(onTop(0, 0, 0,
      rect(0, 80, W, 22, "#DCE4EE") + rect(98, 0, 22, D, "#DCE4EE") + line(`M6 91h86M126 91h82M109 6v68M109 108v62`, "#FFFFFF", 1.5, 'stroke-dasharray="7 6"') +
      rect(8, 8, 82, 64, "#EDE6D8", 4) + rect(8, 110, 82, 58, "#DCE4EE", 4) + rect(128, 110, 78, 58, "#DCE4EE", 4) + rect(128, 8, 78, 64, "#D2E7D8", 4) +
      [0, 1, 2].map((i) => rect(15 + i * 24, 128, 1.4, 36, "#FFFFFF")).join("") + rect(87, 128, 1.4, 36, "#FFFFFF") + [0, 1].map((i) => rect(146 + i * 26, 128, 1.4, 36, "#FFFFFF")).join("") + rect(198, 128, 1.4, 36, "#FFFFFF")
    ));
    // Old town: stone buildings under a turquoise fluted cone
    const stone = "#EBDFC8";
    const turquoise = "#1E9E96";
    const fluted = (r, z) => Array.from({ length: 48 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2;
      const k = r * (i % 3 === 0 ? 0.88 : 1);
      return [34 + k * Math.cos(a), 32 + k * Math.sin(a), z];
    });
    s.ground(shadow(16, 18, 66, 44, 26));
    const arches = (n, step) => Array.from({ length: n }, (_, i) => `<path d="M${5 + i * step} 16V9a3.4 3.4 0 0 1 6.8 0v7z" fill="#8A7350" opacity=".5"/>`).join("");
    s.add(
      group(box(16, 18, 0, 66, 44, 16, stone), item(onLeft(16, 62, 16, arches(6, 10.4)) + onRight(82, 62, 16, arches(4, 10.4)), [16, 18, 0, 82, 62, 16])),
      group(
        box(21, 19, 16, 26, 26, 8, stone),
        loft(fluted(11, 24), fluted(11, 46), turquoise),
        loft(circle(34, 32, 12.4, 48).map(([a, b]) => [a, b, 46]), circle(34, 32, 12.4, 48).map(([a, b]) => [a, b, 48]), mix(turquoise, "#FFFFFF", 0.2)),
        loft(fluted(11.6, 48), fluted(0.6, 74), turquoise),
        cylinder(34, 32, 74, 0.7, 6, "#D9B45B")
      ),
      dome(60, 28, 16, 8, "#8FA3BB"), dome(74, 28, 16, 6, "#8FA3BB"), dome(32, 54, 16, 6, "#8FA3BB"), dome(48, 54, 16, 6, "#8FA3BB"), dome(64, 52, 16, 7, "#8FA3BB")
    );
    s.add(
      group(
        box(80, 10, 0, 8, 8, 18, stone), cylinder(84, 14, 18, 2.9, 32, "#F3EAD9"), cylinder(84, 14, 50, 4.6, 2, stone), cylinder(84, 14, 52, 2.5, 12, "#F3EAD9"),
        loft(circle(84, 14, 3, 20).map(([a, b]) => [a, b, 64]), circle(84, 14, 0.3, 20).map(([a, b]) => [a, b, 78]), "#7C90AA")
      )
    );
    // New town
    for (const [x, y, w, d, h] of [[134, 12, 24, 22, 62], [170, 12, 28, 22, 46], [136, 46, 30, 20, 34], [176, 46, 24, 20, 26]]) s.ground(shadow(x, y, w, d, h * 0.5));
    s.add(block(134, 12, 24, 22, 62, { rows: 5, cols: 2 }), block(170, 12, 28, 22, 46, { rows: 4, roof: K.bordo }), block(136, 46, 30, 20, 34, { rows: 2, roof: "#4C86C6" }), block(176, 46, 24, 20, 26, { rows: 2, cols: 2, roof: K.bordo }));
    // Charging places
    const station = (x, y) => s.add(scaled(() => post(0, 0, { h: 46 }), [x, y, 0], 0.55));
    station(23, 118); station(47, 118); station(71, 118); station(154, 118); station(180, 118);
    smallCar(s, 18, 130, "y-", "#F8FAFC", 0.4); smallCar(s, 66, 130, "y-", K.bordo, 0.4); smallCar(s, 151, 130, "y-", K.blue, 0.4);
    smallCar(s, 52, 93, "x+", "#C9D3E0", 0.3); smallCar(s, 111, 20, "y+", "#F8FAFC", 0.3);
    s.add(tree(14, 104, 0.55), tree(92, 74, 0.55), tree(126, 74, 0.55), tree(208, 76, 0.6), tree(206, 106, 0.55), tree(128, 170, 0.6), tree(92, 170, 0.55));
    const spots = [[50, 122, 42], [168, 122, 42], [190, 56, 42]];
    const link = (a, b) => {
      const [[x0, y0], [x1, y1]] = [project(spots[a]), project(spots[b])];
      return line(`M${round(x0)} ${round(y0)}Q${round((x0 + x1) / 2)} ${round(Math.min(y0, y1) - 26)} ${round(x1)} ${round(y1)}`, "#16A34A", 1.9, 'stroke-dasharray="5 4"');
    };
    s.over(link(0, 1), link(1, 2), pin(spots[2], K.blue, 0.9), pin(spots[0], "#16A34A", 1), pin(spots[1], "#16A34A", 1));
    return cover(s, [17, 76, 522], "#E3EEFA", "#CFE0F2");
  },
  // Chargers in the car park of a shopping centre
  "blog-avm": () => {
    const s = new Scene();
    const [W, D] = [222, 172];
    const H = 54;
    s.ground(base(0, 0, W, D, "#DDE5EF"));
    const bay = (i) => 18 + i * 37;
    s.ground(onTop(0, 0, 0,
      rect(0, 72, W, 16, "#F4F7FB") + Array.from({ length: 5 }, (_, i) => rect(bay(i), 96, 37, 62, i % 2 ? "#CFDCEC" : "#D5E1F0")).join("") +
      Array.from({ length: 6 }, (_, i) => rect(bay(i) - 0.9, 96, 1.8, 62, "#FFFFFF")).join("") + `<circle cx="${bay(2) + 18.5}" cy="130" r="11" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>` + bolt(bay(2) + 18.5, 130, 15, "#FFFFFF")
    ), shadow(8, 6, 206, 66, 30, { clip: [0, 0, W - 4, D] }));
    const glass = (x, w) => rect(x, 12, w, H - 12, "#A9CDEF") + `<path d="M${x + w * 0.1} ${H}L${x + w * 0.4} 12h${w * 0.16}L${x + w * 0.26} ${H}z" fill="#FFFFFF" opacity=".35"/>` + Array.from({ length: 6 }, (_, i) => rect(x + (i * w) / 5 - 0.5, 12, 1, H - 12, "#FFFFFF")).join("") + rect(x, 31, w, 1.2, "#FFFFFF");
    const shop = (x, color) => rect(x, 33, 30, 21, "#FDF0CC", 0.6, 'stroke="#FFFFFF" stroke-width="1.2"') + Array.from({ length: 6 }, (_, i) => `<path d="M${x - 1 + i * 5.33} 30h5.33v5a2.66 2.66 0 0 1-5.33 0z" fill="${i % 2 ? "#FFFFFF" : color}"/>`).join("") + rect(x + 5, 20, 20, 5, color, 2.5);
    const edges = parapet(8, 6, 206, 66, H, { up: 5 });
    s.add(
      group(
        box(8, 6, 0, 206, 66, H, "#F6F8FC", { top: "#DCE5F0" }),
        item(
          onLeft(8, 72, H, rect(0, 0, 206, 6, K.bordo) + shop(8, K.blue) + shop(45, "#16A34A") + glass(84, 44) + shop(137, "#C9782B") + shop(171, K.bordo)) +
          onRight(214, 72, H, rect(0, 0, 66, 6, K.bordo) + [0, 1, 2].map((i) => windowArt(8 + i * 19, 17, 12, 22, { bars: 0 })).join("")),
          [8, 6, 0, 214, 72, H]
        )
      ),
      ...edges.back, ...edges.front,
      panelRow(20, 16, H, 5, { cell: 15, depth: 13, rise: 7 }), panelRow(20, 38, H, 5, { cell: 15, depth: 13, rise: 7 }),
      box(118, 18, H, 34, 30, 13, "#EEF3F9", { top: "#B9D6F2" }), box(170, 22, H, 20, 18, 11, "#DDE5EF"),
      // Entrance
      box(89, 72, 31, 50, 11, 3, K.bordo), box(91, 80, 0, 2, 2, 31, "#FFFFFF"), box(135, 80, 0, 2, 2, 31, "#FFFFFF"),
      item(onLeft(92, 72.2, 29, rect(6, 0, 15, 29, "#DDEDFC", 0.6, 'stroke="#FFFFFF" stroke-width="1.4"') + rect(22.4, 0, 15, 29, "#DDEDFC", 0.6, 'stroke="#FFFFFF" stroke-width="1.4"') + rect(18.6, 11, 1, 8, K.blue) + rect(24, 11, 1, 8, K.blue)), [92, 72, 0, 136, 72.3, 29])
    );
    const size = 0.62;
    const colors = ["#F8FAFC", K.blue, null, K.bordo, "#C9D3E0"];
    for (let i = 0; i < 5; i++) {
      const x = bay(i);
      const spot = [x + 6, 101, 0];
      s.ground(shadow(x + 22, 87, 9, 7, 18));
      s.add(scaled(() => post(0, 0, { h: 50, on: Boolean(colors[i]) }), [x + 21, 87, 0], 0.68));
      if (!colors[i]) continue;
      smallCar(s, spot[0], spot[1], "y-", colors[i], size);
      const port = [spot[0] + 38 * size, spot[1] + 22 * size, 18.5 * size];
      s.add(cable([[x + 30, 94, 15], [x + 33, 97, 5], [port[0] + 4, port[1] - 4, 3], [port[0] + 0.6, port[1], port[2]]], "#1F8A4C", 1.8, { glow: K.green }));
    }
    const small = (x, y, options) => { s.ground(shadow(x - 3, y - 3, 6, 6, 8, { r: 3 })); s.add(scaled(() => person(0, 0, options), [x, y, 0], 0.66)); };
    small(139, 91, { ...CLIENT }); small(129, 90, { vest: K.blue, shirt: "#E6EEF8", long: true, hair: "#4A3328", flip: true });
    const [bx, by] = project([141, 93, 9]);
    s.add(item(`<path d="M${round(bx)} ${round(by)}h6.4l.8 8h-8z" fill="#F0803C"/><path d="M${round(bx + 1.6)} ${round(by)}c0-3.4 3.2-3.4 3.2 0" fill="none" stroke="#B65A1C" stroke-width=".8"/>`, [140, 94, 0, 144, 95, 10]));
    s.add(tree(8, 92, 0.7), tree(214, 92, 0.7), tree(10, 164, 0.75));
    return cover(s, [22, 77, 532], "#FBEFF2", "#EBD3DC");
  },
  // The points to check on a solar plant
  "blog-ges": () => {
    const s = new Scene();
    const [W, D] = [212, 176];
    s.ground(base(0, 0, W, D, K.grass, { edge: "#B4CCBE" }));
    s.ground(onTop(0, 0, 0, rect(8, 8, 144, 124, "#B5DABF", 4) + rect(158, 6, 46, 164, "#DCE4EE", 4) + rect(8, 140, 150, 28, "#DCE4EE", 4)));
    const rows = [14, 46, 78, 110];
    rows.forEach((y) => { s.ground(shadow(14, y + 2, 132, 18, 9, { strength: 0.12 })); s.add(panelRow(14, y, 0, 6, { cell: 21.3, depth: 20, rise: 12, leg: 5, gap: 0.9 })); });
    s.ground(shadow(168, 20, 30, 22, 26, { clip: [0, 0, W, D] }));
    s.add(kiosk(166, 20), tree(206, 118, 0.9), tree(6, 172, 0.9), tree(6, 4, 0.8));
    // The marked module: one frame on the sloping surface
    const mark = (i, y, color) => {
      const left = 14 + i * 22.2;
      const [a, b, c, d] = [[left - 1, y - 0.6, 17.6], [left + 22.3, y - 0.6, 17.6], [left + 22.3, y + 20.6, 4.9], [left - 1, y + 20.6, 4.9]];
      return item(`<path d="${straight([a, b, c, d])}Z" fill="${color}" fill-opacity=".28" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`, [left, y + 20.8, 5, left + 21.3, y + 20.9, 17]);
    };
    s.add(mark(4, 78, K.sun));
    people(s, [62, 154, { ...TEAM, ...POSE.tablet, flip: true }], [172, 112, { ...LEAD, ...POSE.point, flip: true }]);
    s.add(toolbox(82, 152));
    const row = (y, art, w) => art(14, y) + rect(25, y - 4, w, 3.4, "#8FA3BF", 1.7) + rect(25, y + 1.4, w * 0.62, 2.6, "#D3DDE9", 1.3);
    const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="5.4" fill="#DCF5E4"/>` + check(x, y + 0.2, 5.6, "#16A34A", 1.6);
    const warn = (x, y) => `<path d="M${x} ${y - 6}l6.4 11h-12.8z" fill="${K.sun}" stroke="${K.sun}" stroke-width="1.6" stroke-linejoin="round"/>` + rect(x - 0.8, y - 2.6, 1.6, 4.4, "#5B3A05", 0.8) + dot(x, y + 3.6, 0.9, "#5B3A05");
    const [mx, my] = project([14 + 4.5 * 22.2, 88, 12]);
    s.over(
      line(`M${round(mx)} ${round(my)}C${round(mx + 26)} ${round(my - 42)} 92 4 122 2`, "#B7791F", 1.7, 'stroke-dasharray="4 3.6"'), dot(mx, my, 2.8, "#B7791F"),
      card(122, -46, 86, 92,
        `<path d="M0 6a6 6 0 0 1 6-6h74a6 6 0 0 1 6 6v10H0z" fill="${K.blue}"/>` + bolt(12, 8.2, 9.6, "#FFFFFF") + rect(21, 6.4, 34, 3.6, "#FFFFFF", 1.8) +
        row(29, ok, 46) + row(46, ok, 38) + row(63, warn, 48) + row(80, ok, 42)),
      sun(-162, -18, 15)
    );
    return cover(s, [14, 76, 512], "#E2F1FB", "#FDF1D2");
  },
  // A transformer and the load it has to carry
  "blog-trafo": () => {
    const s = new Scene();
    const [W, D] = [166, 138];
    s.ground(base(0, 0, W, D, "#DDE5EF"));
    s.ground(onTop(0, 0, 0, rect(6, 6, W - 12, D - 12, "#CBD5E2", 5) + Array.from({ length: 130 }, (_, i) => dot(10 + ((i * 47) % (W - 20)), 10 + ((i * 71) % (D - 20)), 0.9 + (i % 3) * 0.3, i % 2 ? "#B7C4D5" : "#DCE4EE")).join("") + rect(26, 22, 104, 70, "#EEF2F7", 3)), shadow(36, 32, 76, 42, 46));
    s.add(box(28, 24, 0, 100, 66, 3, "#E3E9F1"), transformer(36, 32, 1.3, { z: 3 }));
    const p = [pole(10, 14, 112), pole(150, 14, 112)];
    s.add(p[0].svg, p[1].svg, ...wires(p[0].tips, p[1].tips, 8));
    const bush = [12, 28, 44].map((x) => [36 + x * 1.3, 32 + 22 * 1.3, 3 + 72 * 1.3]);
    s.add(...bush.map((b, i) => {
      const t = [0.24, 0.42, 0.6][i];
      const top = [0, 1, 2].map((k) => p[0].tips[i][k] + (p[1].tips[i][k] - p[0].tips[i][k]) * t - (k === 2 ? 32 * t * (1 - t) : 0));
      return item(line(straight([top, b]), "#5C6F8D", 1) + dot(...project(top), 1.2, "#5C6F8D"), [b[0] - 1, b[1] - 1, b[2] - 2, b[0] + 1, b[1] + 1, 104]);
    }));
    people(s, [44, 118, { ...LEAD, ...POSE.tablet, flip: true }], [140, 100, { ...TEAM, ...POSE.point }]);
    s.add(toolbox(64, 116));
    const bars = [16, 20, 27, 34, 30, 38, 24];
    s.over(
      card(100, -72, 104, 82,
        rect(10, 10, 36, 4, K.blue, 2) + rect(10, 17.4, 24, 2.8, "#C6D2E2", 1.4) +
        bars.map((v, i) => rect(12 + i * 11.8, 70 - v, 7.4, v, v === 38 ? K.green : "#9DB8D9", 1.4)).join("") + line("M10 70.6h84", "#C6D2E2", 1.1) + line("M10 27h84", K.bordo, 1.7, 'stroke-dasharray="4 3.2"') +
        `<circle cx="90" cy="13" r="6.6" fill="#16A34A"/>` + check(90, 13.2, 6.4, "#FFFFFF", 1.7)),
      `<g transform="rotate(-3 -130 -20)">${card(-182, -44, 74, 62,
        rect(7, 7, 60, 48, "#E6ECF4", 2, 'stroke="#B0BFD3" stroke-width=".8"') + [[9.6, 9.6], [64.4, 9.6], [9.6, 52.4], [64.4, 52.4]].map(([x, y]) => dot(x, y, 1.1, "#8FA1BC")).join("") +
        bolt(18, 19, 11, K.bordo) + rect(27, 14.6, 30, 3.4, "#5B7096", 1.7) + rect(27, 20.6, 20, 2.6, "#A9B7CB", 1.3) + [30, 37, 44].map((y, i) => rect(14, y, 18, 2.6, "#A9B7CB", 1.3) + rect(38, y, [20, 14, 18][i], 2.6, "#5B7096", 1.3)).join(""))}</g>`
    );
    return cover(s, [12, 40, 490], "#E9EEF6", "#CAD7E8");
  },
  // Permission, neighbours and the meter in a block of flats
  "blog-apartman-sarj": () => {
    const s = new Scene();
    const [W, D] = [204, 168];
    s.ground(base(0, 0, W, D, "#DDE5EF"));
    const bay = (i) => 46 + i * 37;
    s.ground(onTop(0, 0, 0,
      rect(0, 54, 168, 12, "#F4F7FB") + Array.from({ length: 3 }, (_, i) => rect(bay(i), 72, 37, 64, i % 2 ? "#CFDCEC" : "#D5E1F0")).join("") +
      Array.from({ length: 4 }, (_, i) => rect(bay(i) - 0.9, 72, 1.8, 64, "#FFFFFF")).join("") + rect(170, 6, 28, 132, K.grass, 4)
    ), shadow(8, 8, 156, 46, 40, { clip: [0, 0, W - 4, D] }));
    s.add(flats(8, 8, 156, 46, 92), box(70, 20, 92, 18, 16, 9, "#E3EAF3"));
    s.add(meters(12, 54, 10), box(23, 54, 30, 3, 3, 4, "#B7C4D6"), box(23, 54, 33, 121, 3, 2.6, "#B7C4D6"));
    const colors = [K.bordo, null, "#F8FAFC"];
    for (let i = 0; i < 3; i++) {
      const x = bay(i);
      s.add(box(x + 23.6, 54, 29, 2.6, 2.6, 4, "#B7C4D6"), scaled(() => wallbox(0, 0, 0, { on: Boolean(colors[i]), w: 20, h: 30, d: 7 }), [x + 18, 54, 9], 0.68));
      if (!colors[i]) continue;
      smallCar(s, x + 6, 78, "y-", colors[i], 0.62);
      const port = [x + 6 + 38 * 0.62, 78 + 22 * 0.62, 18.5 * 0.62];
      s.add(cable([[x + 25, 57, 7], [x + 28, 62, 2], [port[0] + 4, port[1] - 7, 2], [port[0] + 0.6, port[1], port[2]]], "#1F8A4C", 1.9, { glow: K.green }));
    }
    const [bx, by] = [bay(1) + 18.5, 106];
    s.ground(onTop(0, 0, 0, `<circle cx="${bx}" cy="${by}" r="11" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>` + bolt(bx, by, 15, "#FFFFFF")));
    // Neighbours deciding together
    const neighbours = [[22, 122, { ...LEAD, ...POSE.tablet, flip: true, helmet: null, hair: "#4A3328", vest: K.blue, shirt: "#E6EEF8", long: true }], [14, 142, { vest: "#1E9E96", shirt: "#D8F0EE", long: true, hair: "#8C8F98" }], [34, 146, { ...CLIENT, flip: true }]];
    neighbours.forEach(([x, y, options]) => { s.ground(shadow(x - 4, y - 4, 8, 8, 8, { r: 4 })); s.add(scaled(() => person(0, 0, options), [x, y, 0], 0.86)); });
    s.add(tree(184, 22, 0.9), tree(188, 72, 0.8), tree(186, 120, 0.95));
    const face = (x, color, hair) => dot(x, 31, 8.6, color) + dot(x, 29.6, 3.4, K.skin) + `<path d="M${x - 3.5} 29a3.5 3.5 0 0 1 7 0q-3.5-2-7 0z" fill="${hair}"/><path d="M${x - 5.6} 37.4a5.6 5 0 0 1 11.2 0a8.6 8.6 0 0 1-11.2 0z" fill="#FFFFFF" opacity=".85"/>` + dot(x + 6.4, 37.4, 4, "#FFFFFF") + dot(x + 6.4, 37.4, 3.3, "#16A34A") + check(x + 6.4, 37.5, 3.4, "#FFFFFF", 1);
    const [hx, hy] = project([24, 136, 40]);
    s.over(
      line(`M${round(hx)} ${round(hy)}C${round(hx - 8)} ${round(hy - 20)} -128 20 -128 6`, "#7C90BD", 1.7, 'stroke-dasharray="4 3.6"'),
      card(-186, -76, 92, 82,
        rect(10, 9, 38, 4, K.bordo, 2) + face(17, "#CFE0F5", "#4A3328") + face(43, "#CDEBE8", "#8C8F98") + face(69, "#F0D3DC", "#2A211E") +
        rect(10, 50, 54, 2.8, "#C6D2E2", 1.4) + rect(10, 56, 40, 2.8, "#D9E2ED", 1.4) + line("M11 73c3-7 5.6-7 5.6-1s3.4 3.4 5.6-1 3.4-3.4 4.4 0 4.4 1 7.6-1", K.blue, 1.4) + line("M10 76.4h28", "#C6D2E2", 0.9) +
        `<circle cx="75" cy="66" r="9.6" fill="none" stroke="#16A34A" stroke-width="1.7"/><circle cx="75" cy="66" r="7.2" fill="#DCF5E4"/>` + check(75, 66.3, 7.6, "#16A34A", 1.8))
    );
    return cover(s, [0, 54, 562], "#ECEFFB", "#D2DAF1");
  },
  // Production and consumption compared hour by hour
  "blog-mahsuplasma": () => {
    const s = new Scene();
    const [W, D] = [196, 152];
    const H = 42;
    s.ground(base(0, 0, W, D, K.grass, { edge: "#BFD0C6" }));
    s.ground(onTop(0, 0, 0, rect(4, 106, 188, 40, "#DCE4EE", 5) + rect(144, 4, 48, 138, "#DCE4EE", 5) + line("M14 127h172", "#FFFFFF", 1.8, 'stroke-dasharray="9 7"')), shadow(10, 10, 126, 88, H, { clip: [0, 0, W, D], strength: 0.12 }), shadow(156, 66, 30, 22, 26, { clip: [0, 0, W, D] }));
    const shutter = (x) => rect(x, 14, 28, 28, "#9DB2CF", 1) + Array.from({ length: 6 }, (_, i) => rect(x + 1, 16.4 + i * 4.2, 26, 2.6, "#B9CADF", 0.4)).join("");
    const front = shutter(10) + shutter(44) + windowArt(81, 14, 12, 11) + windowArt(98, 14, 12, 11) + rect(112.4, 19, 11, 23, "#FFFFFF", 0.8) + rect(113.6, 20.4, 8.6, 21.6, K.blue, 0.6) + dot(120.4, 32, 0.8, "#FFFFFF");
    const edges = parapet(10, 10, 126, 88, H);
    s.add(factory(10, 10, 126, 88, H, { front, side: windowArt(8, 15, 14, 11) }), ...edges.back, ...edges.front);
    for (const y of [17, 36, 55, 74]) s.add(panelRow(17, y, H, 6, { cell: 17.4, depth: 15, rise: 8, gap: 1 }));
    s.add(inverter(136, 24, 14), inverter(136, 44, 14), kiosk(154, 66));
    s.add(cable([[139, 51, 14], [139, 52, 3], [143, 58, 1], [149, 72, 1], [153.5, 78, 2]], "#1F8A4C", 2.4, { glow: K.green }));
    const p = [pole(150, 10, 60), pole(188, 10, 60)];
    s.add(p[0].svg, p[1].svg, ...wires(p[0].tips, p[1].tips, 3), cable([[150, 11, 50], [152, 18, 40], [160, 44, 30], [166, 70, 27]], "#5C6F8D", 1.3));
    people(s, [60, 122, { ...LEAD, ...POSE.tablet, flip: true }]);
    smallCar(s, 84, 110, "x+", "#F8FAFC", 0.6);
    s.add(tree(8, 110, 0.9), tree(190, 128, 0.9));
    const made = [3, 9, 18, 28, 37, 42, 43, 38, 29, 18, 9, 3];
    const limit = 24;
    const chart = made.map((v, i) => {
      const x = 11 + i * 8.5;
      const own = Math.min(v, limit);
      return rect(x, 74 - own, 6, own, K.blue, 1) + (v > limit ? rect(x, 74 - v, 6, v - limit - 0.8, K.green, 1) : "");
    }).join("");
    const hand = (angle, length, width) => line(`M0 0L${round(Math.sin(angle) * length)} ${round(-Math.cos(angle) * length)}`, "#1B2B4B", width);
    s.over(
      card(92, -74, 122, 88, rect(10, 10, 40, 4, K.blue, 2) + rect(10, 17.4, 26, 2.8, "#C6D2E2", 1.4) + rect(90, 10, 7, 7, K.green, 1.6) + rect(103, 10, 7, 7, K.blue, 1.6) + chart + line("M8 74.6h106", "#C6D2E2", 1.1) + line(`M8 ${74 - limit - 0.4}h106`, K.bordo, 1.5, 'stroke-dasharray="3.6 2.8"')),
      `<g transform="translate(-140 -36)">${dot(1.5, 3.5, 30, "#1B2B4B", 'opacity=".12"')}${dot(0, 0, 30, "#FFFFFF", 'stroke="#D5DFEC" stroke-width=".8"')}${dot(0, 0, 24.5, "#F3F7FC")}` +
        `<path d="M0 0V-22A22 22 0 0 1 11 -19.05z" fill="${K.green}" opacity=".3"/>` +
        Array.from({ length: 12 }, (_, i) => `<path d="M0 -22.6v${i % 3 ? 2.6 : 4.6}" stroke="#6D7F9B" stroke-width="${i % 3 ? 1 : 1.8}" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join("") +
        hand(0, 17, 2.2) + hand(Math.PI / 6, 12.5, 2.8) + dot(0, 0, 2.6, K.bordo) + "</g>",
      line("M-112 -24C-98 -18 -88 -8 -82 2", "#B98A2C", 1.7, 'stroke-dasharray="4 3.6"')
    );
    return cover(s, [16, 54, 524], "#FFF8E6", "#F9E4BD");
  },
  // One plot among farmed fields
  "blog-tarla-ges": () => {
    const s = new Scene();
    const [W, D] = [224, 178];
    s.ground(base(0, 0, W, D, "#CBB48B", { thick: 12, r: 0, edge: "#B99B6E" }));
    const field = (x, y, w, d, soil) => rect(x, y, w, d, soil, 2);
    s.ground(onTop(0, 0, 0, field(4, 4, 58, 112, "#B58F5E") + field(168, 4, 52, 112, "#D9B868") + field(68, 4, 94, 112, "#E3D3AF") + field(4, 138, 120, 36, "#B58F5E") + field(130, 138, 90, 36, "#C9A26C") + rect(0, 119, W, 16, "#DCCBA6") + line(`M4 124.4h216M4 129.6h216`, "#C4AF85", 1.6)));
    const crop = (x, y, w, color, h = 3.4) => box(x, y, 0, w, 3, h, color, { r: 1.2 });
    for (let y = 8; y < 112; y += 7.4) s.add(crop(7, y, 52, "#4FB477"));
    for (let y = 8; y < 112; y += 5.6) s.add(box(171, y, 0, 46, 3.6, 6, "#E9C25B"));
    for (let y = 142; y < 170; y += 7.4) s.add(crop(7, y, 114, "#7FC48A", 2.6));
    for (let y = 142; y < 170; y += 7.4) s.add(crop(133, y, 84, "#3E9E66", 4.4));
    // The plot with its boundary
    const fence = [[70, 6], [160, 6], [160, 114], [70, 114]];
    s.ground(`<path d="${straight(fence.map(([x, y]) => [x, y, 0]))}Z" fill="${K.bordo}" fill-opacity=".07" stroke="${K.bordo}" stroke-width="2.4" stroke-dasharray="7 5"/>`);
    for (const y of [14, 40, 66]) { s.ground(shadow(77, y + 2, 76, 18, 9, { strength: 0.12 })); s.add(panelRow(77, y, 0, 4, { cell: 18.4, depth: 17, rise: 11, leg: 5, gap: 0.9 })); }
    people(s, [92, 103, { ...LEAD, ...POSE.tablet, flip: true }], [110, 105, { ...POSE.point, vest: "#1E9E96", shirt: "#D8F0EE", long: true, hair: "#C9A25A" }]);
    // Well and pump for irrigation
    s.ground(shadow(136, 94, 16, 13, 14));
    s.add(box(135, 93, 0, 17, 14, 15, "#F4F7FB"), item(onLeft(135, 107, 15, rect(4, 4, 9, 11, K.blue, 0.6)), [135, 93, 0, 152, 107.1, 15]), box(133.6, 91.6, 15, 20, 17, 2, K.bordo));
    s.add(cable([[152, 101, 5], [158, 102, 4.4], [163, 101, 2], [164.5, 92, 1.6], [164.5, 50, 1.6], [164.5, 8, 1.6]], "#4C86C6", 2.8));
    s.ground(shadow(28, 118, 50, 22, 14));
    s.add(tractor(28, 114));
    s.add(tree(214, 126, 0.95), tree(6, 128, 0.85));
    const plots = [["M8 24h26v22H8z", "#8CCB9B"], ["M37 24h30v22H37z", "#E3D3AF"], ["M70 24h24v34H70z", "#EBC963"], ["M8 49h26v27H8z", "#C9A26C"], ["M37 49h30v27H37z", "#6DBB82"], ["M70 61h24v15H70z", "#A8D8B3"]];
    const [qx, qy] = project([115, 40, 20]);
    s.over(
      pin([115, 30, 21], K.bordo, 1.05),
      line(`M${round(qx + 18)} ${round(qy - 30)}C${round(qx + 40)} ${round(qy - 52)} 94 -26 112 -24`, K.bordo, 1.7, 'stroke-dasharray="4 3.6"'),
      card(112, -60, 102, 86, rect(8, 9, 40, 4, K.blue, 2) + plots.map(([d, c]) => `<path d="${d}" fill="${c}"/>`).join("") + `<path d="M37 24h30v22H37z" fill="none" stroke="${K.bordo}" stroke-width="1.8" stroke-dasharray="4 2.6"/>` +
        dot(52, 35, 6, "#16A34A") + check(52, 35.2, 6, "#FFFFFF", 1.6) + [[21, 62.5], [82, 41]].map(([x, y]) => dot(x, y, 4.6, "#FFFFFF", 'opacity=".9"') + line(`M${x - 1.8} ${y - 1.8}l3.6 3.6m0-3.6l-3.6 3.6`, K.red, 1.3)).join("")),
      sun(-158, -26, 15)
    );
    return cover(s, [18, 76, 562], "#EAF7F0", "#D3EBCF");
  },
  // Charging at home at night
  "blog-evde-sarj": () => {
    const s = new Scene();
    const [W, D] = [184, 160];
    s.ground(base(0, 0, W, D, K.grass, { edge: "#A9C4B6" }));
    s.ground(onTop(0, 0, 0, rect(86, 68, 50, 88, "#D5DEEA", 3) + rect(38, 68, 16, 88, "#E3E9F1", 3) + line("M38 90h16M38 112h16M38 134h16M86 98h50M86 127h50", "#C3CEDD", 0.9)), shadow(14, 16, 128, 52, 46, { clip: [0, 0, W, D] }));
    const [x, y, w, d, h] = [14, 16, 128, 52, 44];
    const ridge = y + d / 2;
    const rise = 25;
    const slope = rise / (d / 2);
    const lit = (wx, wy, ww, wh) => windowArt(wx, wy, ww, wh, { lit: true }) + rect(wx, wy + wh / 2 - 0.5, ww, 1, "#FFFFFF");
    const front = lit(6, 12, 15, 16) + rect(25, 11.4, 13.4, 32.6, "#FFFFFF", 0.8) + rect(26.4, 12.8, 10.6, 31.2, K.blue, 0.5) + rect(28.6, 16, 6.2, 9, "#FDE9B4", 0.5) + dot(35.2, 30, 0.9, "#FFFFFF") + lit(45, 12, 19, 16);
    const roofHalf = (sign) => {
      const out = d / 2 + 6;
      const outline = [[ridge, h + rise], [ridge + sign * out, h + rise - slope * out], [ridge + sign * out, h + rise - slope * out + 3.6], [ridge, h + rise + 3.6]];
      return alongX(sign > 0 ? outline : outline.reverse(), x - 5, x + w + 5, K.bordo);
    };
    s.add(group(
      box(x, y, 0, w, d, h, "#F6F8FC"),
      alongX([[y, h], [y + d, h], [ridge, h + rise]], x, x + w, "#F6F8FC"),
      item(onLeft(x, y + d, h, front + rect(0, h - 4, w, 4, "#C9D5E4")) + onRight(x + w, y + d, h, lit(10, 12, 13, 16) + windowArt(31, 12, 13, 16) + rect(0, h - 4, d, 4, "#B9C7DA") + dot(d / 2, -8, 4.6, "#FFFFFF") + dot(d / 2, -8, 3.4, "#FDE9B4")), [x, y, 0, x + w, y + d, h]),
      roofHalf(-1),
      box(x + 24, y + 8, h + 8, 9, 9, 24, "#E6DCD2"), box(x + 23, y + 7, h + 32, 11, 11, 2.4, "#8C5A66"),
      roofHalf(1)
    ));
    const size = 0.78;
    const spot = [95, 82];
    s.add(box(119.6, 68, 31, 2.6, 2.4, 13, "#B7C4D6"), scaled(() => wallbox(0, 0, 0, { on: true, w: 20, h: 30, d: 7 }), [113, 68, 11], 0.78));
    smallCar(s, spot[0], spot[1], "y-", "#F8FAFC", size);
    const port = [spot[0] + 38 * size, spot[1] + 22 * size, 18.5 * size];
    const lead = [[121, 72, 9], [125, 76, 3], [port[0] + 6, port[1] - 9, 2], [port[0] + 5, port[1] - 1, 8], [port[0] + 0.8, port[1], port[2]]];
    s.add(cable(lead, "#1F8A4C", 2.4, { glow: K.green }));
    for (const [hx, hy, hw, hd] of [[6, 150, 28, 6], [58, 150, 24, 6], [140, 150, 38, 6], [172, 14, 6, 132]]) s.add(box(hx, hy, 0, hw, hd, 9, "#4FB477", { r: 2 }));
    s.add(tree(158, 40, 1), tree(20, 100, 0.95), tree(70, 128, 0.7));
    // Night falls over everything drawn so far; lights are put back on top.
    const halo = (at, r, color, opacity) => { const [px, py] = project(at); return `<circle cx="${round(px)}" cy="${round(py)}" r="${r}" fill="url(#${color})" opacity="${opacity}"/>`; };
    const stars = [[-196, -40, 1.3], [-150, -66, 1], [-120, 2, 1.1], [-172, 30, 1], [-90, -72, 1.2], [60, -74, 1.1], [90, -46, 1], [-206, 96, 1], [-52, -66, 0.9], [206, 128, 1.2], [176, 164, 1], [-186, 150, 1.1], [214, 60, 1]];
    s.over(
      '<rect x="-400" y="-300" width="900" height="800" fill="#0B1B58" opacity=".34"/>',
      stars.map(([a, b, r]) => dot(a, b, r, "#FFFFFF", 'opacity=".85"')).join(""),
      onLeft(x, y + d, h, lit(6, 12, 15, 16) + rect(28.6, 16, 6.2, 9, "#FDE9B4", 0.5) + lit(45, 12, 19, 16)),
      halo([x + 13, y + d, h - 24], 21, "warm", 0.5), halo([x + 54, y + d, h - 24], 23, "warm", 0.5),
      onRight(x + w, y + d, h, lit(10, 12, 13, 16)), halo([x + w, y + d - 16, h - 20], 24, "warm", 0.5),
      halo([121, 74, 22], 34, "cool", 0.75),
      scaled(() => wallbox(0, 0, 0, { on: true, w: 20, h: 30, d: 7 }), [113, 68, 11], 0.78),
      cable(lead, "#22C55E", 2.4, { glow: "#4ADE80" }), halo(port, 15, "cool", 0.8),
      `<path d="M-150 -44a19 19 0 1 0 17 27a15 15 0 1 1-17-27z" fill="#FDE9A9"/>`,
      `<g>${card(130, -58, 98, 92, [0, 1, 2].map((i) => {
        const top = 9 + i * 26;
        const on = i === 1;
        return rect(8, top, 82, 22, on ? "#E7F8ED" : "#F3F6FB", 5, on ? 'stroke="#16A34A" stroke-width="1.6"' : "") +
          Array.from({ length: i + 1 }, (_, n) => bolt(17 + n * 7.6, top + 11, 10.5, on ? "#16A34A" : K.blue)).join("") +
          rect(43, top + 9.4, 28, 3.4, "#D3DDE9", 1.7) + rect(43, top + 9.4, [28, 18, 9][i], 3.4, on ? "#16A34A" : "#8FA3BF", 1.7) +
          (on ? dot(81, top + 11, 5, "#16A34A") + check(81, top + 11.2, 5, "#FFFFFF", 1.5) : `<circle cx="81" cy="${top + 11}" r="4.4" fill="none" stroke="#B9C7DA" stroke-width="1.3"/>`);
      }).join(""))}</g>`
    );
    return cover(s, [16, 54, 504], "#2D4C90", "#172A5A", {
      glow: 0.16,
      defs: `<radialGradient id="warm"><stop stop-color="#FFD978" stop-opacity=".75"/><stop offset="1" stop-color="#FFD978" stop-opacity="0"/></radialGradient><radialGradient id="cool"><stop stop-color="#4ADE80" stop-opacity=".6"/><stop offset="1" stop-color="#4ADE80" stop-opacity="0"/></radialGradient>`,
    });
  },
};
export default Object.entries(covers).map(([name, svg]) => ({ file: `blog/${name}.svg`, svg }));

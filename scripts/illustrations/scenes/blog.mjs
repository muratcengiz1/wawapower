// Covers of the four older blog articles, 16:10 with room to be cut to 16:8.
import { Scene, bolt, box, cable, check, circle, cylinder, dot, group, item, line, loft, mix, onLeft, onRight, onTop, project, rect, round, scaled, shadow, straight } from "../iso.mjs";
import { CLIENT, HALO, K, LEAD, POSE, TEAM, base, car, carShadow, card, kiosk, panelRow, parapet, people, person, pole, post, sun, toolbox, transformer, tree, windowArt, wires } from "../parts.mjs";

const SIZE = { width: 1600, height: 1000 };
const cover = (s, [cx, cy, width], from, to, extra = "") => {
  const height = width / 1.6;
  const view = [cx - width / 2, cy - height / 2, width, height];
  const ring = (r, opacity) => `<circle cx="${cx}" cy="${cy}" r="${round(r)}" fill="#FFFFFF" opacity="${opacity}"/>`;
  return s.render({
    view,
    ...SIZE,
    defs: `${HALO}<linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`,
    background: `<rect x="${round(view[0])}" y="${round(view[1])}" width="${width}" height="${height}" fill="url(#sky)"/>${ring(width * 0.43, 0.3)}${ring(width * 0.31, 0.4)}${extra}`,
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
};
export default Object.entries(covers).map(([name, svg]) => ({ file: `blog/${name}.svg`, svg }));

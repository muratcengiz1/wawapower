// Six steps of a rooftop solar project, all drawn on the same workshop.
import { Scene, beam, box, item, line, onLeft, onTop, project, rect, round, shadow, straight } from "../iso.mjs";
import { CLIENT, HALO, K, LEAD, POSE, TEAM, badge, base, bolt, cable, card, check, dot, factory, inverter, kiosk, pallet, panelRow, parapet, people, person, planTable, pole, sun, toolbox, tree, truck, windowArt, wires } from "../parts.mjs";

const VIEW = [-154, -106, 312, 273];
const SIZE = { width: 720, height: 630 };
const HALL = { x: 6, y: 6, w: 108, d: 82, h: 42 };
const ROOF = { x: 13, z: HALL.h, rows: [12, 30, 48, 66], count: 5, cell: 17.4, depth: 14, rise: 8 };
const KIOSK = [136, 60];

const row = (i, options = {}) =>
  panelRow(ROOF.x, ROOF.rows[i], ROOF.z, options.count ?? ROOF.count, { cell: ROOF.cell, depth: ROOF.depth, rise: ROOF.rise, gap: 1, ...options });

const site = ({ green = true } = {}) => {
  const s = new Scene();
  s.ground(base(-4, -4, 168, 146, K.grass, { edge: "#BFD0C6" }));
  s.ground(
    onTop(0, 0, 0,
      rect(0, 94, 164, 44, "#DCE4EE", 5) + rect(118, 4, 46, 128, "#DCE4EE", 5) +
      `<path d="M10 116h140" stroke="#FFFFFF" stroke-width="1.8" stroke-dasharray="9 7"/>`
    ),
    shadow(HALL.x, HALL.y, HALL.w, HALL.d, HALL.h, { clip: [-4, -4, 166, 146], strength: 0.12 }),
    shadow(KIOSK[0], KIOSK[1], 30, 22, 26)
  );
  const gate =
    rect(12, 14, 30, 28, "#9DB2CF", 1) + Array.from({ length: 6 }, (_, i) => rect(13, 16.4 + i * 4.2, 28, 2.6, "#B9CADF", 0.4)).join("") +
    windowArt(52, 14, 14, 11) + windowArt(72, 14, 14, 11) + rect(90.4, 19, 12, 23, "#FFFFFF", 0.8) + rect(91.6, 20.4, 9.6, 21.6, K.blue, 0.6) + dot(99, 32, 0.8, "#FFFFFF");
  const edges = parapet(HALL.x, HALL.y, HALL.w, HALL.d, HALL.h);
  s.add(factory(HALL.x, HALL.y, HALL.w, HALL.d, HALL.h, { front: gate, side: windowArt(8, 15, 14, 11) }), ...edges.back, ...edges.front);
  const poles = [pole(124, 4, 84), pole(160, 4, 84)];
  s.add(poles[0].svg, poles[1].svg, ...wires(poles[0].tips, poles[1].tips, 3));
  s.add(kiosk(...KIOSK));
  s.add(cable([[124, 5, 74], [127, 10, 52], [138, 36, 32], [146, 64, 27]], "#5C6F8D", 1.3));
  s.add(tree(8, 104, 1.05), green && tree(158, 116, 0.9));
  return s;
};
const roofTeam = (x, y, options) => person(x, y, { ...TEAM, z: HALL.h, ...options });

const scenes = {
  // 1. Sun, roof and consumption are measured.
  "1-fizibilite": () => {
    const s = site();
    const z = HALL.h + 0.3;
    const [x0, y0, x1, y1] = [15, 15, 106, 80];
    s.add(item(
      `<path d="${straight([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]])}Z" fill="${K.blue}" fill-opacity=".13" stroke="${K.blue}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
      [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([a, b]) => dot(...project([a, b, z]), 2.5, K.blue)).join(""),
      [x0, y0, z - 0.2, x1, y1, z]
    ));
    s.add(roofTeam(62, 46, { ...POSE.tablet }));
    people(s, [30, 126, { ...LEAD, ...POSE.point, flip: true }]);
    s.over(
      line("M-118 4C-96 -74 -20 -104 44 -80", "#F3B63A", 1.8, 'stroke-dasharray="1 5"'),
      sun(-70, -62, 13),
      card(54, -98, 92, 64,
        rect(9, 9, 34, 4, K.blue, 2) + rect(9, 16, 22, 2.6, "#C6D2E2", 1.3) +
        [13, 17, 21, 24, 20, 15].map((v, i) => rect(10 + i * 12.4, 52 - v, 7.6, v, i === 3 ? K.green : "#9DB8D9", 1.4)).join("") +
        line("M8 52.6h76", "#C6D2E2", 1) + line("M10 44C26 38 34 27 47 27S70 36 84 42", K.sun, 1.9))
    );
    return s;
  },
  // 2. The distribution company is asked for a connection.
  "2-basvuru": () => {
    const s = site();
    people(s, [22, 126, { ...LEAD, ...POSE.shake, flip: true }], [42, 126, { ...CLIENT, ...POSE.shake }]);
    const [kx, ky] = project([KIOSK[0] + 15, KIOSK[1] + 11, 18]);
    s.over(
      `<ellipse cx="${round(kx)}" cy="${round(ky + 2)}" rx="35" ry="30" fill="none" stroke="${K.bordo}" stroke-width="1.9" stroke-dasharray="5 4.2"/>`,
      line(`M10 -18C34 -34 66 -26 ${round(kx - 12)} ${round(ky - 27)}`, K.bordo, 1.7, 'stroke-dasharray="4.4 4"'),
      `<g transform="rotate(-4 -36 -20)">${card(-76, -70, 78, 98,
        rect(9, 10, 12, 12, "#E4EEF9", 3) + bolt(15, 16, 8.6, K.blue) + rect(26, 11, 36, 4, K.blue, 2) + rect(26, 18, 24, 2.8, "#C6D2E2", 1.4) +
        [33, 41, 49, 57].map((y, i) => rect(9, y, [60, 52, 60, 38][i], 2.8, "#D3DDE9", 1.4)).join("") +
        rect(9, 68, 26, 2.8, "#C6D2E2", 1.4) + line("M10 86c3-7 5.6-7 5.6-1s3.4 3.4 5.6-1 3.4-3.4 4.4 0 4.4 1 7.6-1", K.blue, 1.4) +
        `<circle cx="56" cy="79" r="11.4" fill="none" stroke="#16A34A" stroke-width="1.8"/><circle cx="56" cy="79" r="8.6" fill="#DCF5E4"/>` + check(56, 79.3, 9, "#16A34A", 2))}</g>`
    );
    return s;
  },
  // 3. The layout is engineered before anything is bought.
  "3-proje": () => {
    const s = site();
    for (let i = 0; i < 4; i++) s.add(row(i, { ghost: true }));
    s.ground(shadow(58, 110, 34, 22, 16));
    s.add(planTable(58, 110, { w: 34, d: 22 }));
    people(s, [47, 116, { ...LEAD, ...POSE.point, flip: true }], [102, 118, { ...TEAM, ...POSE.tablet }]);
    const rows = [22, 33, 44].map((y) => Array.from({ length: 5 }, (_, i) => rect(13 + i * 9.6, y, 8.4, 7.6, "none", 0.6, 'stroke="#D9E8FA" stroke-width=".9"')).join("")).join("");
    s.over(
      `<g transform="rotate(3 96 -54)">${card(54, -98, 94, 74,
        rect(0, 0, 94, 74, K.blue, 6) +
        Array.from({ length: 8 }, (_, i) => `<path d="M${10.5 * (i + 1)} 3v68" stroke="#FFFFFF" stroke-opacity=".09" stroke-width=".7"/>`).join("") +
        Array.from({ length: 6 }, (_, i) => `<path d="M3 ${10.5 * (i + 1)}h88" stroke="#FFFFFF" stroke-opacity=".09" stroke-width=".7"/>`).join("") +
        rect(9, 17, 54, 40, "none", 1, 'stroke="#FFFFFF" stroke-width="1.5"') + rows +
        line("M9 63.5h54M9 61.4v4.2M63 61.4v4.2", "#FFFFFF", 1) + rect(9, 7, 30, 3.4, "#FFFFFF", 1.7) +
        line("M63 37h8v-9", "#86EFAC", 1.4) + rect(66, 17, 10.4, 11, "none", 1.6, 'stroke="#86EFAC" stroke-width="1.4"') + line("M76.4 22.6h8", "#86EFAC", 1.4) +
        `<circle cx="78" cy="56" r="7" fill="none" stroke="#FFFFFF" stroke-width="1"/><path d="M78 50.6l2.4 6.2h-4.8z" fill="#FFFFFF"/>`)}</g>`
    );
    return s;
  },
  // 4. Modules, inverters and frames arrive.
  "4-ekipman": () => {
    const s = site({ green: false });
    s.ground(shadow(22, 100, 94, 26, 26), shadow(128, 94, 28, 20, 15));
    s.add(truck(22, 99, { load: [pallet(26, 102.5, 16, { w: 29, d: 20, n: 6 }), pallet(59, 102.5, 16, { w: 29, d: 20, n: 6 })] }));
    s.add(pallet(126, 92, 0, { w: 28, d: 20, n: 5 }));
    s.add(box(106, 130, 0, 15, 12, 17, K.wood), item(onLeft(106, 142, 17, rect(6.2, 0, 2.6, 6, "#F3E3C8") + rect(2, 9.4, 5.4, 4.4, "#F8FAFC", 0.5)) + onTop(106, 130, 17, rect(6.2, 0, 2.6, 12, "#F3E3C8")), [106, 130, 0, 121, 142, 17]));
    s.ground(shadow(106, 130, 15, 12, 15));
    people(s, [134, 130, { ...TEAM, ...POSE.point }], [16, 134, { ...LEAD, ...POSE.tablet, flip: true }]);
    return s;
  },
  // 5. The crane lifts, the team fixes.
  "5-kurulum": () => {
    const s = site();
    s.add(row(0), row(1), row(2, { count: 3 }));
    s.add(
      item(line(`${straight([[15, 70, HALL.h + 1], [104, 70, HALL.h + 1]])}${straight([[15, 76, HALL.h + 1], [104, 76, HALL.h + 1]])}`, "#8192AC", 1.8), [14, 69, HALL.h, 105, 77, HALL.h + 1]),
      roofTeam(88, 76, { ...POSE.high }), roofTeam(40, 72, { ...POSE.tablet, vest: K.blue })
    );
    s.ground(shadow(44, 100, 94, 26, 22));
    const [cx, cy] = [66, 112.5];
    s.add(truck(44, 99, {
      color: K.bordo,
      load: [box(50, 102, 16, 34, 21, 7, "#C9A23A"), box(56, 105, 23, 20, 15, 9, K.sun), box(92, 104, 16, 16, 17, 10, "#C9A23A")],
    }));
    const tip = [84, 58, 140];
    const root = [cx, cy, 34];
    const mid = root.map((v, i) => v + (tip[i] - v) * 0.55);
    const load = project([tip[0], tip[1], 92]);
    const top = project(tip);
    s.over(
      beam(root, mid, 7, K.sun), beam(mid, tip, 4.6, "#FCD34D"),
      line(straight([[cx + 2, cy, 30], root.map((v, i) => v + (tip[i] - v) * 0.3)]), "#8192AC", 2.6),
      line(`M${round(top[0])} ${round(top[1])}V${round(load[1] - 14)}`, "#33435F", 1.1),
      dot(top[0], top[1], 2.4, "#33435F"), dot(load[0], load[1] - 14, 2, "#33435F"),
      line(`M${round(load[0])} ${round(load[1] - 14)}L${round(load[0] - 17)} ${round(load[1] - 1)}M${round(load[0])} ${round(load[1] - 14)}L${round(load[0] + 19)} ${round(load[1] + 1)}`, "#33435F", 0.9)
    );
    const [lx, ly, lz] = [tip[0] - 11, tip[1] - 9, 86];
    s.over(box(lx, ly, lz, 24, 17, 1.4, "#D5DFEC"), box(lx, ly, lz + 1.4, 24, 17, 1.4, "#5E7FAE"), box(lx, ly, lz + 2.8, 24, 17, 1.4, K.cell),
      onTop(lx, ly, lz + 4.2, line("M8 .4v16.2M16 .4v16.2M.4 8.5h23.2", "#8FB3DF", 0.5)));
    people(s, [22, 128, { ...LEAD, ...POSE.point, flip: true }]);
    return s;
  },
  // 6. The plant runs and is watched.
  "6-isletme": () => {
    const s = site();
    for (let i = 0; i < 4; i++) s.add(row(i));
    const wall = HALL.x + HALL.w;
    s.add(inverter(wall, 22, 14), inverter(wall, 42, 14));
    s.add(cable([[wall + 3, 49, 14], [wall + 3, 50, 3], [wall + 7, 55, 1], [wall + 14, 66, 1], [KIOSK[0] - 0.5, 72, 2]], "#1F8A4C", 2.6, { glow: K.green }));
    people(s, [84, 124, { ...TEAM, ...POSE.tablet, flip: true }]);
    s.add(toolbox(98, 124));
    s.over(
      sun(-92, -58, 13),
      card(54, -98, 92, 66,
        rect(9, 9, 34, 4, K.blue, 2) + rect(9, 16, 22, 2.6, "#C6D2E2", 1.3) + `<circle cx="79" cy="13.6" r="6.2" fill="#16A34A"/>` + check(79, 13.8, 6, "#FFFFFF", 1.6) +
        `<path d="M9 55C22 55 26 28 46 28S70 55 83 55z" fill="${K.green}" opacity=".22"/>` + line("M9 55C22 55 26 28 46 28S70 55 83 55", "#16A34A", 1.9) + line("M8 55.6h76", "#C6D2E2", 1) + dot(46, 28, 2.6, "#16A34A") + dot(46, 28, 1.1, "#FFFFFF"))
    );
    s.over(badge([KIOSK[0] + 15, KIOSK[1] + 11, 36], { r: 9, color: "#16A34A", art: (x, y) => bolt(x, y, 13, "#FFFFFF") }));
    return s;
  },
};

export default Object.entries(scenes).map(([name, draw]) => ({
  file: `ges/${name}.svg`,
  svg: () => draw().render({ view: VIEW, ...SIZE, defs: HALO }),
}));

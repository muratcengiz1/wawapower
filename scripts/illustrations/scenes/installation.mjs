// Six steps of a charger installation, all drawn on the same parking place.
import { Scene, bolt, box, cable, check, cylinder, dot, group, item, line, onLeft, onRight, onTop, project, rect, round, shadow, straight } from "../iso.mjs";
import { CLIENT, HALO, K, LEAD, POSE, TEAM, badge, base, board, car, card, carShadow, carton, dashed, people, person, personShadow, plant, plug, portOf, toolbox, tray, wallbox, windowArt } from "../parts.mjs";

const VIEW = [-144, -99, 296, 259];
const SIZE = { width: 720, height: 630 };
const [X, Y, H] = [150, 134, 82];
const BOARD = [0, 36, 20];
const BOARD_SIZE = { w: 38, h: 48 };
const CHARGER = [118, 0, 25];
const BOX = { w: 22, h: 33, d: 8 };
const CAR = [57, 30, "y-"];
const ROUTE_Z = 74;

const place = () => {
  const s = new Scene();
  s.ground(base(-9, -9, X, Y, K.floor));
  // Parking bay
  s.ground(
    onTop(0, 0, 0,
      rect(48, 20, 2.4, 104, "#FFFFFF") + rect(102, 20, 2.4, 104, "#FFFFFF") + rect(48, 20, 56.4, 2.4, "#FFFFFF") +
      rect(50.4, 22.4, 51.6, 101.6, "#D5E1F1") +
      `<circle cx="76.2" cy="80" r="17" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>` +
      bolt(76.2, 80, 24, "#FFFFFF")
    )
  );
  const wall = { top: "#FFFFFF" };
  s.add(
    group(
      box(-9, -9, 0, 9, Y + 9, H, K.wall, wall),
      item(onRight(0, Y, H, rect(0, H - 6, Y, 6, "#D5DEEB") + windowArt(7, 20, 17, 32, { bars: 0 })), [-9, -9, 0, 0, Y, H])
    ),
    group(
      box(0, -9, 0, X, 9, H, K.wall, wall),
      item(onLeft(0, 0, H, rect(0, H - 6, X, 6, "#CFDAE8") + windowArt(32, 20, 34, 32)), [0, -9, 0, X, 0, H])
    ),
    plant(14, 14)
  );
  return s;
};

const ROUTE = [
  [2.5, BOARD[1] + 19, BOARD[2] + 48],
  [2.5, BOARD[1] + 19, ROUTE_Z],
  [2.5, 2.5, ROUTE_Z],
  [CHARGER[0] + 11, 2.5, ROUTE_Z],
  [CHARGER[0] + 11, 2.5, CHARGER[2] + 33],
];
const wiring = (s) =>
  s.add(
    tray(ROUTE[0], ROUTE[1], 5), tray(ROUTE[1], [2.5, 0, ROUTE_Z], 5),
    tray([0, 2.5, ROUTE_Z], ROUTE[3], 5), tray(ROUTE[3], ROUTE[4], 5)
  );
const powered = (s) => {
  const [x, y] = [ROUTE[3][0], ROUTE[0][1]];
  const path = [[5.1, y, ROUTE[0][2]], [5.1, y, ROUTE_Z], [5.1, 5.1, ROUTE_Z], [x, 5.1, ROUTE_Z], [x, 5.1, ROUTE[4][2]]];
  s.add(item(line(straight(path), K.green, 1.8), [5.05, 5.05, ROUTE[4][2], x + 1, y + 1, ROUTE_Z + 2.6]));
};
const ghost = () =>
  item(
    onLeft(CHARGER[0], 0.2, CHARGER[2] + BOX.h,
      rect(0, 0, BOX.w, BOX.h, "#DCEBFB", 4, `stroke="${K.blue}" stroke-width="1.5" stroke-dasharray="3.8 2.8"`) + bolt(BOX.w / 2, BOX.h / 2, 15, K.blue)),
    [CHARGER[0], 0, CHARGER[2], CHARGER[0] + BOX.w, 0.4, CHARGER[2] + BOX.h]
  );

const scenes = {
  // 1. Site visit: where is the board, where will the charger go, how far apart are they?
  "1-kesif": () => {
    const s = place();
    s.add(board(...BOARD, BOARD_SIZE), ghost());
    people(s, [30, 104, { ...LEAD, ...POSE.tablet, flip: true }], [126, 36, { ...TEAM, ...POSE.point, flip: true }]);
    const z = ROUTE_Z - 2;
    const ends = [[7.6, ROUTE[0][1], z], [ROUTE[3][0], 0.4, z]];
    s.over(
      dashed([ends[0], [0.4, 0.4, z], ends[1]], K.bordo, 2),
      ends.map((p) => dot(...project(p), 3.6, K.bordo) + dot(...project(p), 1.5, "#FFFFFF")).join("")
    );
    return s;
  },
  // 2. The board is opened and measured.
  "2-analiz": () => {
    const s = place();
    s.add(board(...BOARD, { ...BOARD_SIZE, open: true }));
    people(s, [24, 46, { ...TEAM, ...POSE.work }]);
    s.add(toolbox(30, 100));
    const [bx, by] = project([8, 38, 62]);
    const bar = (i, level, color) => rect(13 + i * 14, 46 - level, 9.4, level, color, 1.6);
    s.over(
      line(`M${round(bx)} ${round(by)}C${round(bx + 14)} ${round(by - 20)} 10 -36 27 -34`, "#7C97BD", 1.5, 'stroke-dasharray="3.4 3.2"'),
      dot(bx, by, 2.6, "#7C97BD"),
      card(28, -68, 90, 66,
        rect(9, 9, 32, 4, K.blue, 2) + rect(9, 16, 21, 2.6, "#C6D2E2", 1.3) +
        bar(0, 11, "#9DB8D9") + bar(1, 17, "#9DB8D9") + bar(2, 13, "#9DB8D9") + bar(3, 19, K.green) +
        line("M9 46.6h60", "#C6D2E2", 1) + line("M9 24h60", K.bordo, 1.5, 'stroke-dasharray="3.2 2.6"') +
        `<circle cx="77" cy="14" r="6.4" fill="#16A34A"/>` + check(77, 14.2, 6.2, "#FFFFFF", 1.6) +
        rect(9, 53, 44, 2.8, "#DDE5EF", 1.4))
    );
    return s;
  },
  // 3. The offer shows the planned route and charger.
  "3-teklif": () => {
    const s = place();
    s.add(board(...BOARD, BOARD_SIZE), ghost());
    s.over(dashed(ROUTE.map(([a, b, c]) => [a, b, c]), K.blue, 2));
    people(s, [14, 100, { ...LEAD, ...POSE.shake, flip: true }], [34, 98, { ...CLIENT, ...POSE.shake }]);
    s.over(
      `<g transform="rotate(4 30 44)">${card(-10, -8, 78, 100,
        `<path d="M0 6a6 6 0 0 1 6-6h66a6 6 0 0 1 6 6v11H0z" fill="${K.bordo}"/>` + bolt(11, 8.6, 10, "#FFFFFF") + rect(19, 6.6, 30, 4, "#FFFFFF", 2) +
        [29, 42, 55].map((y) => `<circle cx="12.5" cy="${y}" r="4.6" fill="#DCF5E4"/>` + check(12.5, y + 0.2, 4.8, "#16A34A", 1.4) + rect(22, y - 3, 30, 3, "#8FA3BF", 1.5) + rect(22, y + 1.6, 19, 2.2, "#D3DDE9", 1.1) + rect(59, y - 1.8, 10, 3.2, "#B9C7DA", 1.6)).join("") +
        line("M8 66.5h62", "#D3DDE9", 1) + rect(9, 72, 22, 3.8, K.blue, 1.9) + rect(49, 71.2, 20, 5.2, K.blue, 2.4) +
        line("M10 90c3-7 5.6-7 5.6-1s3.4 3.4 5.6-1 3.4-3.4 4.4 0 4.4 1 7.6-1", K.blue, 1.4) + line("M9 94h28", "#C6D2E2", 0.9))}</g>`
    );
    return s;
  },
  // 4. Cable tray, cable and protection go in.
  "4-altyapi": () => {
    const s = place();
    s.add(board(...BOARD, { ...BOARD_SIZE, open: true }));
    s.add(tray(ROUTE[0], ROUTE[1], 5), tray(ROUTE[1], [2.5, 0, ROUTE_Z], 5), tray([0, 2.5, ROUTE_Z], [104, 2.5, ROUTE_Z], 5));
    s.add(cable([[104, 2.6, ROUTE_Z], [112, 4, ROUTE_Z - 4], [117, 8, 50], [118, 16, 24], [122, 30, 5], [127, 46, 4]], "#E07A2F", 3));
    // Ladder with a technician on it
    const at = (t) => [26 - 21 * t, 68 * t];
    const rail = (x) => line(straight([[x, ...at(0)], [x, ...at(1)]]), "#8192AC", 2.6);
    const rungs = [0.1, 0.24, 0.38, 0.52, 0.66, 0.8, 0.93].map((t) => line(straight([[84, ...at(t)], [99, ...at(t)]]), "#A9B7CB", 2)).join("");
    s.ground(personShadow(93, 30));
    s.add(
      item(rail(84) + rail(99) + rungs, [83, 5, 0, 100, 26, 68]),
      item(person(92, 19, { ...TEAM, ...POSE.high, z: 22, flip: true }).svg, [86, 26.1, 22, 98, 30, 66])
    );
    // Cable drum
    const [dx, dy] = [128, 62];
    const ring = (r, z, h, color) => cylinder(dx, dy, z, r, h, color);
    const turns = [5.4, 8.2, 11, 13.8].map((z) =>
      line(straight(Array.from({ length: 13 }, (_, i) => {
        const a = -Math.PI / 4 + (i / 12) * Math.PI;
        return [dx + 12.6 * Math.cos(a), dy + 12.6 * Math.sin(a), z];
      })), "#B65A1C", 0.8)).join("");
    s.ground(shadow(dx - 15, dy - 15, 30, 30, 18, { r: 15 }));
    s.add(group(
      ring(17, 0, 3, K.wood), ring(12.5, 3, 13, "#E07A2F"), item(turns, [dx - 13, dy - 13, 3, dx + 13, dy + 13, 16]), ring(17, 16, 3, K.wood),
      item(onTop(dx, dy, 19, dot(0, 0, 4, "#7C5A33") + `<circle r="11" fill="none" stroke="#B9935F" stroke-width=".9"/>`), [dx - 17, dy - 17, 19, dx + 17, dy + 17, 19.1])
    ));
    people(s, [30, 94, { ...LEAD, ...POSE.tablet, flip: true }]);
    s.add(toolbox(66, 104));
    return s;
  },
  // 5. The charger goes up on the wall.
  "5-montaj": () => {
    const s = place();
    s.add(board(...BOARD, BOARD_SIZE), wallbox(...CHARGER, BOX));
    wiring(s);
    people(s, [120, 27, { ...TEAM, ...POSE.work, flip: true }], [40, 112, { ...LEAD, ...POSE.tablet, flip: true }]);
    s.ground(shadow(14, 84, 26, 20, 19));
    s.add(carton(14, 84, 26, 20, 19), toolbox(118, 62));
    const centre = [CHARGER[0] + BOX.w / 2, BOX.d + 0.1, CHARGER[2] + BOX.h / 2];
    const [cx, cy] = project(centre);
    s.add(item(`<circle cx="${round(cx)}" cy="${round(cy)}" r="28" fill="none" stroke="${K.bordo}" stroke-width="1.8" stroke-dasharray="4.8 4.2"/>`, [CHARGER[0], 8.1, CHARGER[2], CHARGER[0] + 22, 8.2, CHARGER[2] + 33]));
    return s;
  },
  // 6. First charge and handover.
  "6-devreye-alma": () => {
    const s = place();
    s.add(board(...BOARD, BOARD_SIZE), wallbox(...CHARGER, { ...BOX, on: true }));
    wiring(s);
    powered(s);
    s.ground(carShadow(...CAR));
    const port = portOf(...CAR);
    const [cx] = [CHARGER[0] + BOX.w / 2];
    s.add(
      car(...CAR, K.blue),
      plug(port),
      cable([[cx, 4, CHARGER[2] - 5], [cx - 1, 9, 9], [cx - 8, 24, 2], [port[0] + 15, port[1] - 2, 2.4], [port[0] + 9, port[1] + 1, 12], [port[0] + 1.4, port[1], port[2]]], "#1F8A4C", 3, { glow: K.green })
    );
    people(s, [14, 104, { ...LEAD, ...POSE.shake, flip: true }], [33, 104, { ...CLIENT, ...POSE.shake }]);
    s.over(badge([cx, BOX.d, CHARGER[2] + BOX.h + 19], { r: 11 }));
    return s;
  },
};

export default Object.entries(scenes).map(([name, draw]) => ({
  file: `kurulum/${name}.svg`,
  svg: () => draw().render({ view: VIEW, ...SIZE, defs: HALO }),
}));

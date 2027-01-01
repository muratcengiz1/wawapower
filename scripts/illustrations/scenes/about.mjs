// The six fields of work in one landscape, with the field team in the middle.
import { Scene, box, cable, dot, group, item, line, onLeft, onRight, onTop, project, rect, shadow, straight } from "../iso.mjs";
import { HALO, K, LEAD, POSE, TEAM, base, car, carShadow, panelRow, people, planTable, plug, portOf, post, pylon, transformer, tree, wires } from "../parts.mjs";

const VIEW = [-202, -98, 404, 372];
const SIZE = { width: 1212, height: 1116 };
const S = 212;
const THICK = 30;

const draw = () => {
  const s = new Scene();
  s.ground(base(-4, -4, S, S, K.grass, { thick: THICK, r: 0, edge: "#C9AE86" }));
  // Underground cables, seen in the cut front edges
  const bed = (w) => rect(0, 0, w, 3.4, "#9CCBA8") + rect(0, 3.4, w, 3, "#A98B62");
  const pipe = (y, color, w) => rect(0, y, w, 4.2, "#3A2F25") + rect(0, y + 0.6, w, 3, color) + rect(0, y + 1, w, 0.8, "#FFFFFF", 0, 'opacity=".35"');
  const stones = (list) => list.map(([x, y, r]) => dot(x, y, r, "#B39870")).join("");
  const W = S + 4;
  s.ground(
    onLeft(-4, S, 0,
      bed(W) + stones([[12, 24, 1.6], [150, 25, 1.9], [190, 10, 1.4], [176, 24, 1.3], [134, 11, 1.5], [206, 22, 1.7]]) +
      rect(20, 8, 104, 19, "#EAD9B4", 2) + Array.from({ length: 13 }, (_, i) => rect(20 + i * 8, 8.6, 4, 1.7, K.red)).join("") +
      `<g transform="translate(20 0)">${pipe(13, K.red, 104) + pipe(18, K.sun, 104) + pipe(23, K.blue, 104).replace(/height="4.2"/, 'height="4"')}</g>`) +
    onRight(S, S, 0, bed(W) + stones([[30, 22, 1.8], [64, 12, 1.5], [92, 24, 1.6], [130, 14, 1.9], [160, 23, 1.4], [196, 12, 1.6]]))
  );
  s.ground(
    onTop(0, 0, 0,
      `<path d="M96 -4h22v216H96zM118 96h94v20h-94z" fill="#DCE4EE"/><path d="M107 4v204M122 106h86" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="8 7"/>` +
      rect(8, 118, 82, 88, "#B5DABF", 4) + rect(112, 132, 96, 76, "#DCE4EE", 5) + rect(150, 42, 52, 42, "#E3E8EF", 3) + rect(14, 56, 62, 40, "#DCE4EE", 4) +
      rect(118, 148, 84, 2, "#FFFFFF") + rect(118, 194, 84, 2, "#FFFFFF")
    )
  );
  // Power line
  const towers = [pylon(30, 20, { h: 108 }), pylon(150, 20, { h: 108 })];
  s.add(towers[0].svg, towers[1].svg, ...wires(towers[0].tips, towers[1].tips, 7));
  // Substation
  s.ground(shadow(158, 50, 36, 22, 30));
  s.add(transformer(158, 50, 0.6));
  const bush = [[165.2, 63.2, 40], [174.8, 63.2, 40], [184.4, 63.2, 40]];
  s.add(...wires([towers[1].tips[0], towers[1].tips[1], towers[1].tips[3]], bush, 3));
  const posts = [[148, 90], [162, 90], [176, 90], [190, 90], [204, 90]];
  s.add(item(
    posts.map((p) => line(straight([[...p, 0], [...p, 13]]), "#8A9BB4", 1.3)).join("") +
      [4, 8, 12].map((z) => line(straight([[148, 90, z], [204, 90, z]]), "#A9B7CB", 0.8)).join(""),
    [148, 89.6, 0, 204, 90.4, 13]
  ));
  // SCADA room
  s.ground(shadow(20, 60, 50, 26, 30));
  const mimic =
    rect(5, 7, 30, 19, "#17243D", 1.4) + line("M9 12h8v9h8v-5h6M17 12h8", "#4ADE80", 1.1) + [[9, 12], [17, 21], [25, 12], [31, 16]].map(([x, y]) => dot(x, y, 1.6, "#FFFFFF")).join("") +
    rect(38.6, 9, 9, 21, "#FFFFFF", 0.6) + rect(39.6, 10, 7, 20, K.blue, 0.4) + dot(45.2, 21, 0.7, "#FFFFFF");
  s.add(
    group(
      box(20, 60, 0, 50, 26, 30, "#F4F7FB"),
      item(onLeft(20, 86, 30, mimic) + onRight(70, 86, 30, rect(5, 8, 16, 9, "#B9D6F2", 0.6, 'stroke="#FFFFFF" stroke-width="1.2"')), [20, 60, 0, 70, 86, 30]),
      box(18, 58, 30, 54, 30, 3, K.bordo)
    ),
    item(
      line(straight([[28, 66, 33], [28, 66, 56]]), "#7F92AE", 1.5) + line(`${straight([[28, 62, 50], [28, 70, 50]])}${straight([[28, 63.4, 54], [28, 68.6, 54]])}`, "#7F92AE", 1.1) +
      (() => { const [x, y] = project([28, 66, 58]); return line(`M${x - 6} ${y - 4}a8 8 0 0 1 12 0M${x - 3.4} ${y - 1.4}a4.6 4.6 0 0 1 6.8 0`, K.blue, 1.5); })(),
      [26, 62, 33, 30, 70, 62]
    )
  );
  // Solar field
  for (let i = 0; i < 4; i++) {
    s.ground(shadow(13, 124 + i * 20, 73, 15, 7, { strength: 0.12 }));
    s.add(panelRow(13, 122 + i * 20, 0, 4, { cell: 17.5, depth: 15, rise: 9, leg: 3.5, gap: 0.9 }));
  }
  // Charging point
  const spot = [119, 154, "x+"];
  s.ground(carShadow(...spot, 0.22), shadow(161, 199, 14, 9, 40, { clip: [-4, -4, S, S] }));
  const port = portOf(...spot);
  s.add(car(...spot, "#F8FAFC"), post(161, 199, { h: 40, w: 14, d: 9 }));
    s.add(plug(port, "left"), cable([[175, 205, 22], [179, 206, 9], [184, 202, 2.4], [port[0] + 2, port[1] + 5, 8], [port[0], port[1] + 1, port[2]]], "#1F8A4C", 2.6, { glow: K.green }));
  // Team around the plan
  s.ground(shadow(98, 112, 34, 22, 15));
  s.add(planTable(98, 112, { w: 34, d: 22 }));
  people(s,
    [115, 102, { ...LEAD, ...POSE.rest }],
    [88, 120, { ...TEAM, ...POSE.point, flip: true }],
    [142, 126, { ...TEAM, ...POSE.tablet, skin: "#C98A66" }]
  );
  s.add(tree(204, 16, 1), tree(84, 40, 0.85), tree(4, 108, 0.8), tree(204, 124, 0.9));
  return s;
};

const percent = ([x, y]) => [((x - VIEW[0]) / VIEW[2]) * 100, ((y - VIEW[1]) / VIEW[3]) * 100].map((n) => Math.round(n * 10) / 10);
export const pins = {
  about: {
    ...SIZE,
    pins: [
      percent(project([150, 208, 44])),
      percent(project([14, 158, 22])),
      percent(project([20, 86, 44])),
      percent(project([208, 50, 48])),
      percent(project([70, S, -19])),
      percent(project([90, 20, 96])),
    ],
  },
};
export default [{ file: "hakkimizda-saha.svg", svg: () => draw().render({ view: VIEW, ...SIZE, defs: HALO }) }];

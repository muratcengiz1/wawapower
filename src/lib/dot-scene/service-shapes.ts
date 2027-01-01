import { BOLT } from "./energy-shapes";
import {
  arc,
  curve,
  DOMAIN,
  fill,
  stroke,
  type Point,
  type ShapeDefinition,
} from "./geometry";

const move = (points: readonly Point[], x: number, y: number, scale = 1): Point[] =>
  points.map(([px, py]) => [px * scale + x, py * scale + y] as const);

const circle = (x: number, y: number, radius: number) => move(arc(radius, 0, 360), x, y);

/* ---------- SCADA: control screen wired to three field units ---------- */

const TREND: Point[] = [
  ...curve([-0.8, -0.02], [-0.62, -0.04], [-0.6, -0.5], [-0.42, -0.46], 16),
  ...curve([-0.42, -0.46], [-0.28, -0.42], [-0.26, -0.12], [-0.12, -0.2], 16).slice(1),
  ...curve([-0.12, -0.2], [0.02, -0.28], [0, -0.68], [0.18, -0.7], 16).slice(1),
];
const UNITS = [-0.74, 0, 0.74];
const UNIT_LINKS: Point[][] = [
  // Readings travel up to the screen, a command travels down.
  [[-0.74, 0.58], [-0.74, 0.44], [-0.16, 0.44], [-0.16, 0.3]],
  [[0, 0.3], [0, 0.58]],
  [[0.74, 0.58], [0.74, 0.44], [0.16, 0.44], [0.16, 0.3]],
];
const GAUGE: Point = [0.62, -0.5];

export const scada: ShapeDefinition = {
  parts: [{ pivot: [0, 0.9], lean: 0.4 }],
  layers: [
    {
      tone: "main",
      weight: 0.4,
      draw: (c) => {
        c.lineWidth = 0.05;
        c.beginPath();
        c.roundRect(-0.98, -0.92, 1.96, 1.2, 0.1);
        c.stroke();
      },
    },
    {
      tone: "main",
      weight: 0.13,
      draw: (c) => {
        stroke(c, [[-0.82, -0.74], [-0.82, 0.1], [0.24, 0.1]], 0.024);
        [-0.18, -0.46].forEach((y) => stroke(c, [[-0.78, y], [0.24, y]], 0.01));
      },
    },
    {
      tone: "main",
      weight: 0.13,
      draw: (c) => {
        stroke(c, move(arc(0.22, 150, 390), ...GAUGE), 0.034);
        stroke(c, [GAUGE, [GAUGE[0] + 0.1, GAUGE[1] - 0.12]], 0.03);
      },
    },
    {
      tone: "main",
      weight: 0.34,
      draw: (c) => {
        c.lineWidth = 0.036;
        UNITS.forEach((x) => {
          c.beginPath();
          c.roundRect(x - 0.22, 0.58, 0.44, 0.38, 0.06);
          c.stroke();
        });
        // Solar, switch and transformer symbols.
        fill(c, circle(-0.74, 0.77, 0.055));
        for (let ray = 0; ray < 8; ray++) {
          const [dx, dy] = [Math.cos((ray * Math.PI) / 4), Math.sin((ray * Math.PI) / 4)];
          stroke(
            c,
            [
              [-0.74 + dx * 0.085, 0.77 + dy * 0.085],
              [-0.74 + dx * 0.12, 0.77 + dy * 0.12],
            ],
            0.02
          );
        }
        fill(c, move(BOLT, 0, 0.77, 0.13));
        stroke(c, circle(0.69, 0.77, 0.075), 0.022);
        stroke(c, circle(0.79, 0.77, 0.075), 0.022);
      },
    },
    { tone: "green", weight: 0.56, draw: (c) => stroke(c, TREND, 0.034) },
    {
      tone: "green",
      weight: 0.44,
      draw: (c) => UNIT_LINKS.forEach((points) => stroke(c, points, 0.026)),
    },
    {
      tone: "bordo",
      weight: 1,
      draw: (c) =>
        [0.2, 0.3, 0.14].forEach((height, index) =>
          c.fillRect(0.42 + index * 0.15, 0.12 - height, 0.1, height)
        ),
    },
  ],
  flows: [TREND, ...UNIT_LINKS].map((points) => ({ points, part: 0 })),
};

/* ---------- Distribution: pole-mounted transformer feeding a plant ---------- */

const POLE_X = -0.52;
const INSULATORS: Point[] = [[-0.84, -0.74], [POLE_X, -0.96], [-0.2, -0.74]];
const BUSHINGS: Point[] = [[-0.7, -0.22], [POLE_X, -0.22], [-0.34, -0.22]];
const FEEDERS = INSULATORS.map(([x, y], index) => [
  ...curve(
    [-DOMAIN, y - 0.16],
    [-DOMAIN + (x + DOMAIN) * 0.4, y - 0.03],
    [-DOMAIN + (x + DOMAIN) * 0.7, y - 0.04],
    [x, y - 0.1],
    18
  ),
  BUSHINGS[index],
]);
const SERVICE_LINES = [0, 0.11].map((drop) =>
  curve([-0.2, 0.06 + drop], [-0.04, 0.26 + drop], [0.12, 0.3 + drop], [0.3, 0.24 + drop], 20)
);
const PLANT: Point[] = [
  [0.3, 0.94], [0.3, -0.06], [0.54, 0.14], [0.54, -0.06],
  [0.78, 0.14], [0.78, -0.06], [1.02, 0.14], [1.02, 0.94],
];
const PLANT_WINDOWS = [0.4, 0.6, 0.8].flatMap((x) => [0.26, 0.48].map((y) => [x, y] as const));

export const distribution: ShapeDefinition = {
  parts: [{ pivot: [0, 0.94], lean: 0.3 }],
  layers: [
    {
      tone: "main",
      weight: 0.3,
      draw: (c) => {
        fill(c, [
          [POLE_X - 0.055, 0.94], [POLE_X + 0.055, 0.94],
          [POLE_X + 0.03, -0.9], [POLE_X - 0.03, -0.9],
        ]);
        stroke(c, [[-0.92, -0.68], [-0.12, -0.68]], 0.04);
        stroke(c, [[-0.78, -0.68], [POLE_X, -0.46], [-0.26, -0.68]], 0.022);
        stroke(c, [[-0.94, 0.34], [-0.1, 0.34]], 0.04);
      },
    },
    {
      tone: "main",
      weight: 0.26,
      draw: (c) => {
        c.lineWidth = 0.036;
        c.beginPath();
        c.roundRect(-0.84, -0.12, 0.64, 0.42, 0.05);
        c.stroke();
        for (let fin = 0; fin < 5; fin++) {
          stroke(c, [[-0.74 + fin * 0.11, -0.03], [-0.74 + fin * 0.11, 0.22]], 0.02);
        }
      },
    },
    {
      tone: "main",
      weight: 0.44,
      draw: (c) => {
        stroke(c, PLANT, 0.036, true);
        c.lineWidth = 0.026;
        c.strokeRect(0.58, 0.68, 0.18, 0.26);
      },
    },
    {
      tone: "green",
      weight: 0.66,
      draw: (c) => [...FEEDERS, ...SERVICE_LINES].forEach((points) => stroke(c, points, 0.018)),
    },
    {
      tone: "green",
      weight: 0.34,
      draw: (c) => PLANT_WINDOWS.forEach(([x, y]) => c.fillRect(x, y, 0.13, 0.13)),
    },
    {
      tone: "bordo",
      weight: 1,
      draw: (c) => {
        INSULATORS.forEach(([x, y]) => c.fillRect(x - 0.03, y - 0.1, 0.06, 0.15));
        BUSHINGS.forEach(([x, y]) => c.fillRect(x - 0.028, y, 0.056, 0.1));
        [-0.685, -0.465].forEach((x) => c.fillRect(x - 0.03, 0, 0.06, 0.2));
      },
    },
  ],
  flows: [...FEEDERS, ...SERVICE_LINES].map((points) => ({ points, part: 0 })),
};

/* ---------- Underground cable: ground section with a magnified cable core ---------- */

const GROUND = -0.26;
const CABLE_CENTER: Point = [0, 0.4];
const CABLE_RADIUS = 0.5;
const TRENCH_CABLES = [-0.1, 0, 0.1];
const CABLES_IN = TRENCH_CABLES.map((offset) => {
  const y = CABLE_CENTER[1] - offset;

  return [
    [-0.74 + offset, GROUND] as const,
    ...curve([-0.74 + offset, y - 0.3], [-0.74 + offset, y], [-0.74 + offset, y], [-0.5, y], 12),
  ];
});
const CABLES_OUT = CABLES_IN.map((points) => points.map(([x, y]) => [-x, y] as const).reverse());
const CORES = [-90, 30, 150].map((angle) => {
  const radians = (angle * Math.PI) / 180;

  return [
    CABLE_CENTER[0] + Math.cos(radians) * 0.215,
    CABLE_CENTER[1] + Math.sin(radians) * 0.215,
  ] as const;
});

export const underground: ShapeDefinition = {
  parts: [
    { pivot: [0, GROUND], lean: 0.22 },
    { pivot: CABLE_CENTER, lean: 1, pulse: 0.018 },
  ],
  layers: [
    {
      tone: "main",
      weight: 0.3,
      part: 1,
      draw: (c) => {
        stroke(c, circle(...CABLE_CENTER, CABLE_RADIUS), 0.06);
        stroke(c, circle(...CABLE_CENTER, CABLE_RADIUS - 0.085), 0.016);
      },
    },
    {
      tone: "main",
      weight: 0.18,
      part: 1,
      draw: (c) => CORES.forEach(([x, y]) => stroke(c, circle(x, y, 0.165), 0.032)),
    },
    {
      tone: "main",
      weight: 0.16,
      draw: (c) => {
        stroke(c, [[-1.12, GROUND], [1.12, GROUND]], 0.032);
        [-1, -0.5, -0.36, 0.36, 0.5, 1].forEach((x) =>
          stroke(c, [[x, GROUND + 0.05], [x - 0.07, GROUND + 0.14]], 0.016)
        );
      },
    },
    {
      tone: "main",
      weight: 0.36,
      draw: (c) => {
        // Substation kiosk.
        c.lineWidth = 0.036;
        c.strokeRect(-1, -0.82, 0.54, 0.56);
        stroke(c, [[-1.06, -0.86], [-0.4, -0.86]], 0.05);
        stroke(c, [[-0.73, -0.8], [-0.73, -0.28]], 0.018);
        // Building with windows.
        c.strokeRect(0.48, -1, 0.5, 0.74);
        for (let row = 0; row < 3; row++) {
          for (let column = 0; column < 3; column++) {
            c.fillRect(0.555 + column * 0.14, -0.92 + row * 0.19, 0.075, 0.1);
          }
        }
      },
    },
    {
      tone: "green",
      weight: 0.86,
      draw: (c) => [...CABLES_IN, ...CABLES_OUT].forEach((points) => stroke(c, points, 0.026)),
    },
    {
      tone: "green",
      weight: 0.14,
      draw: (c) => fill(c, move(BOLT, -0.6, -0.54, 0.14)),
    },
    {
      tone: "bordo",
      weight: 1,
      part: 1,
      draw: (c) => CORES.forEach(([x, y]) => fill(c, circle(x, y, 0.115))),
    },
  ],
  flows: [...CABLES_IN, ...CABLES_OUT].map((points) => ({ points, part: 0 })),
};

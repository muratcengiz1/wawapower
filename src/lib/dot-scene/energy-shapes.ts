import {
  arc,
  curve,
  DOMAIN,
  fill,
  mirror,
  stroke,
  type Point,
  type ShapeDefinition,
} from "./geometry";

/* ---------- Lightning bolt ---------- */

export const BOLT: Point[] = [
  [-0.06, -1], [0.42, -1], [0.15, -0.25], [0.58, -0.25],
  [-0.3, 1], [-0.03, 0.15], [-0.52, 0.15],
];
const BOLT_ARCS = [arc(0.98, -52, 62), arc(0.98, 128, 242)];

export const bolt: ShapeDefinition = {
  parts: [
    { pivot: [0, 0], lean: 1 },
    { pivot: [0, 0], lean: 0.75, pulse: 0.02 },
  ],
  layers: [
    { tone: "main", weight: 0.55, draw: (c) => fill(c, BOLT) },
    { tone: "main", weight: 0.45, draw: (c) => stroke(c, BOLT, 0.045, true) },
    {
      tone: "green",
      weight: 1,
      part: 1,
      draw: (c) => BOLT_ARCS.forEach((points) => stroke(c, points, 0.028)),
    },
    {
      // A drop shadow: the bolt shifted aside, minus the bolt itself.
      tone: "bordo",
      weight: 1,
      draw: (c) => {
        c.save();
        c.translate(0.1, 0.05);
        fill(c, BOLT);
        c.restore();
        c.globalCompositeOperation = "destination-out";
        fill(c, BOLT);
      },
    },
  ],
  flows: BOLT_ARCS.map((points) => ({ points, part: 1 })),
};

/* ---------- Charging station with cable and connector ---------- */

const CABLE: Point[] = [
  ...curve([-0.08, 0.06], [0.24, 0.06], [0.06, 0.84], [0.36, 0.84]),
  ...curve([0.36, 0.84], [0.72, 0.84], [0.66, 0.4], [0.66, 0.02]).slice(1),
];
const CONNECTOR: Point = [0.66, -0.48];
/** Offset from the connector centre, and radius. */
const CONNECTOR_PINS = [
  [-0.07, -0.1, 0.022], [0.07, -0.1, 0.022],
  [-0.13, 0.01, 0.034], [0, 0.01, 0.034], [0.13, 0.01, 0.034],
  [-0.07, 0.12, 0.034], [0.07, 0.12, 0.034],
] as const;
const SMALL_BOLT: Point[] = BOLT.map(([x, y]) => [x * 0.23 - 0.44, y * 0.23 + 0.2] as const);

export const charger: ShapeDefinition = {
  parts: [{ pivot: [-0.2, 0.92], lean: 0.45 }],
  layers: [
    {
      tone: "main",
      weight: 0.48,
      draw: (c) => {
        c.lineWidth = 0.05;
        c.beginPath();
        c.roundRect(-0.8, -0.94, 0.72, 1.76, 0.12);
        c.stroke();
      },
    },
    {
      tone: "main",
      weight: 0.2,
      draw: (c) => {
        c.lineWidth = 0.03;
        c.beginPath();
        c.roundRect(-0.67, -0.79, 0.46, 0.4, 0.05);
        c.stroke();
        stroke(c, [[-0.6, 0.6], [-0.28, 0.6]], 0.03);
        stroke(c, [[-0.6, 0.68], [-0.28, 0.68]], 0.03);
      },
    },
    {
      // Type 2 connector seen from the front: flat-topped face, seven pins, handle.
      tone: "main",
      weight: 0.32,
      draw: (c) => {
        const [x, y] = CONNECTOR;
        c.lineWidth = 0.045;
        c.beginPath();
        c.arc(x, y, 0.26, -Math.PI * 0.26, Math.PI * 1.26);
        c.closePath();
        c.stroke();
        CONNECTOR_PINS.forEach(([dx, dy, radius]) => {
          c.beginPath();
          c.arc(x + dx, y + dy, radius, 0, Math.PI * 2);
          c.fill();
        });
        fill(c, [
          [x - 0.13, y + 0.27], [x + 0.13, y + 0.27],
          [x + 0.07, y + 0.5], [x - 0.07, y + 0.5],
        ]);
      },
    },
    { tone: "green", weight: 0.72, draw: (c) => stroke(c, CABLE, 0.04) },
    { tone: "green", weight: 0.28, draw: (c) => fill(c, SMALL_BOLT) },
    {
      tone: "bordo",
      weight: 0.6,
      draw: (c) => c.fillRect(-0.92, 0.86, 0.96, 0.1),
    },
    {
      tone: "bordo",
      weight: 0.4,
      draw: (c) => c.fillRect(-0.63, -0.75, 0.38, 0.32),
    },
  ],
  flows: [{ points: CABLE, part: 0 }],
};

/* ---------- Transmission pylon ---------- */

const PYLON_LEG: Point[] = [[0.44, 0.94], [0.13, -0.06], [0.08, -0.84], [0, -1.02]];
const ARMS = [
  { y: -0.7, reach: 0.42 },
  { y: -0.4, reach: 0.6 },
  { y: -0.1, reach: 0.48 },
];
const LINES_RIGHT = ARMS.map(({ y, reach }) =>
  curve(
    [reach, y + 0.13],
    [reach + 0.24, y + 0.3],
    [DOMAIN - 0.3, y + 0.34],
    [DOMAIN, y + 0.28]
  )
);

function legAt(y: number) {
  for (let index = 1; index < PYLON_LEG.length; index++) {
    const [x0, y0] = PYLON_LEG[index - 1];
    const [x1, y1] = PYLON_LEG[index];
    if (y <= y0 && y >= y1) {
      return x0 + ((x1 - x0) * (y0 - y)) / (y0 - y1);
    }
  }

  return 0;
}

export const pylon: ShapeDefinition = {
  parts: [{ pivot: [0, 0.94], lean: 0.35 }],
  layers: [
    {
      tone: "main",
      weight: 0.42,
      draw: (c) => {
        stroke(c, PYLON_LEG, 0.036);
        stroke(c, mirror(PYLON_LEG), 0.036);
      },
    },
    {
      tone: "main",
      weight: 0.3,
      draw: (c) => {
        const levels = [0.94, 0.58, 0.28, 0.04, -0.16, -0.36, -0.56, -0.76];
        levels.slice(1).forEach((top, index) => {
          const low = levels[index];
          stroke(c, [[-legAt(low), low], [legAt(top), top]], 0.018);
          stroke(c, [[legAt(low), low], [-legAt(top), top]], 0.018);
          stroke(c, [[-legAt(top), top], [legAt(top), top]], 0.018);
        });
      },
    },
    {
      tone: "main",
      weight: 0.28,
      draw: (c) =>
        ARMS.forEach(({ y, reach }) => {
          stroke(c, [[-reach, y], [reach, y]], 0.03);
          stroke(c, [[-reach, y], [0, y - 0.13], [reach, y]], 0.022);
        }),
    },
    {
      tone: "green",
      weight: 1,
      draw: (c) =>
        LINES_RIGHT.forEach((points) => {
          stroke(c, points, 0.016);
          stroke(c, mirror(points), 0.016);
        }),
    },
    {
      tone: "bordo",
      weight: 0.55,
      draw: (c) =>
        ARMS.forEach(({ y, reach }) => {
          c.fillRect(reach - 0.025, y + 0.01, 0.05, 0.12);
          c.fillRect(-reach - 0.025, y + 0.01, 0.05, 0.12);
        }),
    },
    {
      tone: "bordo",
      weight: 0.45,
      draw: (c) => {
        c.fillRect(0.34, 0.94, 0.2, 0.07);
        c.fillRect(-0.54, 0.94, 0.2, 0.07);
      },
    },
  ],
  flows: [
    ...LINES_RIGHT.map((points) => ({ points: mirror(points).reverse(), part: 0 })),
    ...LINES_RIGHT.map((points) => ({ points, part: 0 })),
  ],
};

/* ---------- Solar panel ---------- */

const PANEL = { left: -0.96, top: -0.38, width: 1.3, height: 0.8, skew: 0.34 };
const SUN: Point = [0.74, -0.74];
const PANEL_PIVOT: Point = [-0.14, 0.42];
const PANEL_CABLE: Point[] = [
  [-0.06, 0.46], [-0.06, 0.76],
  ...curve([-0.06, 0.76], [-0.06, 0.88], [-0.04, 0.9], [0.08, 0.9], 10),
  [0.6, 0.9],
];

/** Maps panel-local coordinates (0..1) onto the slanted panel. */
const onPanel = (u: number, v: number): Point => [
  PANEL.left + PANEL.width * u + PANEL.skew * (1 - v),
  PANEL.top + PANEL.height * v,
];
const PANEL_FRAME = [onPanel(0, 0), onPanel(1, 0), onPanel(1, 1), onPanel(0, 1)];

export const panel: ShapeDefinition = {
  parts: [
    { pivot: [0, 0.9], lean: 0 },
    { pivot: PANEL_PIVOT, lean: 0.8 },
    { pivot: SUN, lean: 0, pulse: 0.05 },
  ],
  layers: [
    {
      tone: "main",
      weight: 0.36,
      part: 1,
      draw: (c) => stroke(c, PANEL_FRAME, 0.045, true),
    },
    {
      tone: "main",
      weight: 0.26,
      part: 1,
      draw: (c) => {
        for (let column = 1; column < 5; column++) {
          stroke(c, [onPanel(column / 5, 0), onPanel(column / 5, 1)], 0.02);
        }
        for (let row = 1; row < 3; row++) {
          stroke(c, [onPanel(0, row / 3), onPanel(1, row / 3)], 0.02);
        }
      },
    },
    {
      tone: "main",
      weight: 0.22,
      part: 2,
      draw: (c) => {
        c.beginPath();
        c.arc(SUN[0], SUN[1], 0.15, 0, Math.PI * 2);
        c.fill();
        for (let ray = 0; ray < 10; ray++) {
          const angle = (ray / 10) * Math.PI * 2;
          const [dx, dy] = [Math.cos(angle), Math.sin(angle)];
          stroke(
            c,
            [
              [SUN[0] + dx * 0.21, SUN[1] + dy * 0.21],
              [SUN[0] + dx * 0.29, SUN[1] + dy * 0.29],
            ],
            0.03
          );
        }
      },
    },
    {
      tone: "main",
      weight: 0.16,
      draw: (c) => {
        stroke(c, [PANEL_PIVOT, [-0.14, 0.94]], 0.05);
        c.fillRect(-0.42, 0.93, 0.56, 0.05);
        c.lineWidth = 0.035;
        c.beginPath();
        c.roundRect(0.6, 0.62, 0.34, 0.36, 0.05);
        c.stroke();
      },
    },
    { tone: "green", weight: 0.42, draw: (c) => stroke(c, PANEL_CABLE, 0.032) },
    {
      tone: "green",
      weight: 0.16,
      draw: (c) =>
        fill(c, BOLT.map(([x, y]) => [x * 0.12 + 0.77, y * 0.12 + 0.8] as const)),
    },
    {
      tone: "green",
      weight: 0.42,
      part: 1,
      draw: (c) => fillCells(c, (column, row) => (column + row) % 3 === 0),
    },
    {
      tone: "bordo",
      weight: 1,
      part: 1,
      draw: (c) => fillCells(c, (column, row) => (column + row) % 3 !== 0),
    },
  ],
  flows: [{ points: PANEL_CABLE, part: 0 }],
};

function fillCells(
  context: CanvasRenderingContext2D,
  include: (column: number, row: number) => boolean
) {
  for (let column = 0; column < 5; column++) {
    for (let row = 0; row < 3; row++) {
      if (include(column, row)) {
        const [u0, u1] = [(column + 0.14) / 5, (column + 0.86) / 5];
        const [v0, v1] = [(row + 0.16) / 3, (row + 0.84) / 3];
        fill(context, [onPanel(u0, v0), onPanel(u1, v0), onPanel(u1, v1), onPanel(u0, v1)]);
      }
    }
  }
}

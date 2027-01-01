import { bolt, charger, panel, pylon } from "./energy-shapes";
import { DOMAIN, type FlowPath, type Layer, type Part, type Point, type ShapeDefinition, type Tone } from "./geometry";
import { pin, turkey } from "./place-shapes";
import { distribution, scada, underground } from "./service-shapes";

const SHAPES = {
  bolt,
  charger,
  pylon,
  panel,
  scada,
  distribution,
  underground,
  turkey,
  pin,
} satisfies Record<string, ShapeDefinition>;

export type ShapeName = keyof typeof SHAPES;

export type PreparedFlow = {
  points: Point[];
  /** Distance from the start to each point. */
  distances: number[];
  length: number;
  part: number;
};

export type PreparedShape = {
  parts: Part[];
  reach: Point;
  flows: PreparedFlow[];
  x: Float32Array;
  y: Float32Array;
  part: Uint8Array;
};

/** Sixteen draw groups: each one maps to a single fill colour and opacity. */
export const GROUP_COUNT = 16;
const GROUP_TONES: Tone[] = [
  "main", "green", "main", "main", "bordo", "main", "green", "main",
  "main", "green", "main", "main", "bordo", "main", "green", "main",
];

export const toneOfGroup = (group: number) => GROUP_TONES[group];

const RASTER_SIZE = 440;

/** Draws a layer off-screen and returns `count` positions spread evenly over its ink. */
function sampleLayer(
  layer: Layer,
  count: number,
  context: CanvasRenderingContext2D
): { x: number; y: number; part: number }[] {
  const scale = RASTER_SIZE / 2 / DOMAIN;
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.globalCompositeOperation = "source-over";
  context.clearRect(0, 0, RASTER_SIZE, RASTER_SIZE);
  context.setTransform(scale, 0, 0, scale, RASTER_SIZE / 2, RASTER_SIZE / 2);
  context.lineCap = "round";
  context.lineJoin = "round";
  layer.draw(context);

  const { data } = context.getImageData(0, 0, RASTER_SIZE, RASTER_SIZE);
  const ink: number[] = [];
  for (let index = 3; index < data.length; index += 4) {
    if (data[index] > 120) {
      ink.push(index >> 2);
    }
  }

  return Array.from({ length: count }, (_, index) => {
    const pixel = ink[Math.floor(((index + Math.random()) / count) * ink.length)] ?? 0;

    return {
      x: ((pixel % RASTER_SIZE) + Math.random() - RASTER_SIZE / 2) / scale,
      y: (Math.floor(pixel / RASTER_SIZE) + Math.random() - RASTER_SIZE / 2) / scale,
      part: layer.part ?? 0,
    };
  });
}

function shuffle<T>(items: T[]) {
  for (let index = items.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [items[index], items[other]] = [items[other], items[index]];
  }

  return items;
}

function prepareFlow({ points, part }: FlowPath): PreparedFlow {
  const distances = [0];
  for (let index = 1; index < points.length; index++) {
    distances.push(
      distances[index - 1] +
        Math.hypot(
          points[index][0] - points[index - 1][0],
          points[index][1] - points[index - 1][1]
        )
    );
  }

  return { points, part, distances, length: distances[distances.length - 1] };
}

/** Turns a shape definition into dot targets. Any prefix of the dots still covers the shape. */
export function prepareShape(name: ShapeName, count: number): PreparedShape {
  const definition: ShapeDefinition = SHAPES[name];
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = RASTER_SIZE;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const shape: PreparedShape = {
    parts: definition.parts,
    reach: definition.reach ?? [1, 1],
    flows: definition.flows.map(prepareFlow),
    x: new Float32Array(count),
    y: new Float32Array(count),
    part: new Uint8Array(count),
  };

  if (!context) {
    return shape;
  }

  (["main", "green", "bordo"] as const).forEach((tone) => {
    const slots: number[] = [];
    for (let index = 0; index < count; index++) {
      if (GROUP_TONES[index % GROUP_COUNT] === tone) {
        slots.push(index);
      }
    }

    const layers = definition.layers.filter((layer) => layer.tone === tone);
    let used = 0;
    const dots = layers.flatMap((layer, index) => {
      const share =
        index === layers.length - 1
          ? slots.length - used
          : Math.round(slots.length * layer.weight);
      used += share;

      return sampleLayer(layer, share, context);
    });

    shuffle(dots).forEach((dot, index) => {
      shape.x[slots[index]] = dot.x;
      shape.y[slots[index]] = dot.y;
      shape.part[slots[index]] = dot.part;
    });
  });

  return shape;
}

/**
 * Building blocks shared by the dot scene's shapes.
 *
 * Unit space: a shape sits roughly within -1..1 on both axes (y grows downwards).
 * Overhead lines may run out to ±DOMAIN so they fade at the canvas edge.
 */
export const DOMAIN = 1.3;

/**
 * Every dot keeps one tone for life, so a shape change never recolours dots.
 * "main" is the surface's leading colour: near-white on dark, blue on light.
 */
export type Tone = "main" | "green" | "bordo";

export type Point = readonly [number, number];

export type Layer = {
  tone: Tone;
  /** Share of the tone's dots that this layer receives. */
  weight: number;
  part?: number;
  draw: (context: CanvasRenderingContext2D) => void;
};

/** A rigid group of dots that leans around its own pivot. */
export type Part = {
  pivot: Point;
  /** Multiplier for the scene's lean angle. 0 keeps the part upright. */
  lean: number;
  /** Amplitude of a slow breathing scale. */
  pulse?: number;
  /** Delays the breathing, in radians, so parts can follow one another. */
  pulseDelay?: number;
  /** Height of a repeated hop. */
  hop?: number;
};

export type FlowPath = { points: Point[]; part: number };

export type ShapeDefinition = {
  /** At most four parts. */
  parts: Part[];
  layers: Layer[];
  /** Lines that carry moving current, in travel direction. */
  flows: FlowPath[];
  /** Half width and half height to fit into the canvas. Defaults to 1 by 1. */
  reach?: Point;
};

export function curve(from: Point, a: Point, b: Point, to: Point, steps = 36): Point[] {
  return Array.from({ length: steps + 1 }, (_, index) => {
    const t = index / steps;
    const s = 1 - t;
    const mix = (axis: 0 | 1) =>
      s * s * s * from[axis] +
      3 * s * s * t * a[axis] +
      3 * s * t * t * b[axis] +
      t * t * t * to[axis];

    return [mix(0), mix(1)] as const;
  });
}

export function arc(radius: number, from: number, to: number, steps = 40): Point[] {
  return Array.from({ length: steps + 1 }, (_, index) => {
    const angle = ((from + ((to - from) * index) / steps) * Math.PI) / 180;

    return [Math.cos(angle) * radius, Math.sin(angle) * radius] as const;
  });
}

export function stroke(
  context: CanvasRenderingContext2D,
  points: readonly Point[],
  width: number,
  close = false
) {
  context.lineWidth = width;
  context.beginPath();
  points.forEach(([x, y], index) =>
    index ? context.lineTo(x, y) : context.moveTo(x, y)
  );
  if (close) {
    context.closePath();
  }
  context.stroke();
}

export function fill(context: CanvasRenderingContext2D, points: readonly Point[]) {
  context.beginPath();
  points.forEach(([x, y], index) =>
    index ? context.lineTo(x, y) : context.moveTo(x, y)
  );
  context.closePath();
  context.fill();
}

export const mirror = (points: readonly Point[]): Point[] =>
  points.map(([x, y]) => [-x, y] as const);

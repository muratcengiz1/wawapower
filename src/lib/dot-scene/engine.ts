import type { Tone } from "./geometry";
import {
  GROUP_COUNT,
  prepareShape,
  toneOfGroup,
  type PreparedFlow,
  type PreparedShape,
  type ShapeName,
} from "./shapes";
import { readTilt } from "./shared-state";

/** The kind of background the scene is drawn on. */
export type Surface = "dark" | "light";

const PALETTES: Record<Surface, Record<Tone | "pulse", string>> = {
  dark: { main: "#F8FAFC", green: "#22C55E", bordo: "#5A0E27", pulse: "#F8FAFC" },
  light: { main: "#2D65A9", green: "#22C55E", bordo: "#5A0E27", pulse: "#5A0E27" },
};

/** Physics runs in fixed steps, so speed does not depend on the display's refresh rate. */
const STEPS_PER_SECOND = 120;
const MAX_LEAN = 0.3;
const MAX_PARTS = 4;
/** In a scroll-driven scene the next shape starts when the canvas centre rises past this line. */
const SCROLL_LINE = 0.72;

const FLOW = { speed: 0.5, spacing: 0.46, tail: 10, tailGap: 0.022, fade: 0.14 };

export type DotSceneOptions = {
  shapes: readonly ShapeName[];
  surface?: Surface;
  /**
   * "time" cycles through the shapes. "scroll" shows the first shape while the canvas enters
   * the screen and turns it into the last one as the visitor scrolls on.
   */
  advance?: "time" | "scroll";
  secondsPerShape?: number;
};

export type DotScene = {
  setPaused: (paused: boolean) => void;
  destroy: () => void;
};

type Dots = {
  count: number;
  x: Float32Array;
  y: Float32Array;
  velocityX: Float32Array;
  velocityY: Float32Array;
  depth: Float32Array;
  stiffness: Float32Array;
  size: Float32Array;
};

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

const smooth = (value: number) => {
  const t = clamp(value, 0, 1);

  return t * t * (3 - 2 * t);
};

/** Dots follow the drawn size, so a small scene is not packed solid. */
function dotBudget(unit: number) {
  const most = window.innerWidth < 640 ? 1700 : window.innerWidth < 1024 ? 2600 : 4200;
  const full = Math.round(clamp(unit * 17, 900, most));
  const cores = navigator.hardwareConcurrency || 8;

  return cores <= 2 ? Math.round(full * 0.6) : full;
}

/**
 * Runs a dot animation on a canvas: dots form a shape, morph into the next one,
 * avoid the pointer and lean with the phone. Everything is released by `destroy`.
 */
export function createDotScene(
  canvas: HTMLCanvasElement,
  {
    shapes: shapeNames,
    surface = "dark",
    advance = "time",
    secondsPerShape = 6,
  }: DotSceneOptions
): DotScene | null {
  const context = canvas.getContext("2d");
  if (!context) {
    return null;
  }

  const colors = PALETTES[surface];
  // Dark dots on a light background read thinner, so they are drawn stronger and larger.
  const faintest = surface === "light" ? 0.7 : 0.5;
  const dotSize = surface === "light" ? 1.25 : 1;
  const byScroll = advance === "scroll";
  const cycles = !byScroll && shapeNames.length > 1;
  /** The shape shown when nothing moves. */
  const restingShape = byScroll ? shapeNames.length - 1 : 0;
  const listeners = new AbortController();
  const { signal } = listeners;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let budget = 0;
  let shapes: Partial<Record<ShapeName, PreparedShape>> = {};
  let dots: Dots | null = null;
  let lowPower = false;

  let width = 0;
  let height = 0;
  let ratio = 1;
  let unit = 1;
  let centerX = 0;
  let centerY = 0;

  let shapeIndex = 0;
  let shapeAge = 0;
  let clock = 0;
  let lean = 0;
  let leanSpeed = 0;

  let paused = false;
  let visible = false;
  let frameId = 0;
  let lastFrame = 0;
  let stepDebt = 0;

  const pointer = { x: 0, y: 0, active: false };
  const matrix = new Float64Array(MAX_PARTS * 6);

  const shapeAt = (index: number) => {
    const name = shapeNames[index % shapeNames.length];

    return (shapes[name] ??= prepareShape(name, budget));
  };

  function measure() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    ratio = Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : width < 640 ? 2 : 1.75);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    centerX = width / 2;
    centerY = height / 2;

    // Small size changes keep the dots; only a clearly different size deals them again.
    const fitting = dotBudget(Math.min(width * 0.42, height * 0.45));
    if (!budget || (!lowPower && Math.abs(fitting - budget) > budget * 0.2)) {
      budget = fitting;
      shapes = {};
      dots = null;
    }
  }

  /** Pixels per shape unit: wide shapes may use the full width of a low canvas. */
  const unitFor = ({ reach }: PreparedShape) =>
    Math.min((width * 0.42) / reach[0], (height * 0.45) / reach[1]);

  /** x' = m0*x + m1*y + m2, y' = m3*x + m4*y + m5, computed once per part and frame. */
  function updateMatrix(shape: PreparedShape) {
    shape.parts.forEach(({ pivot, lean: factor, pulse = 0, pulseDelay = 0, hop = 0 }, index) => {
      const angle = lean * factor;
      const scale = unit * (1 + Math.sin(clock * 2 - pulseDelay) * pulse);
      const lift = unit * hop * Math.abs(Math.sin(clock * 1.1));
      const cos = Math.cos(angle) * scale;
      const sin = Math.sin(angle) * scale;
      const offset = index * 6;
      matrix[offset] = cos;
      matrix[offset + 1] = -sin;
      matrix[offset + 2] = centerX + unit * pivot[0] - cos * pivot[0] + sin * pivot[1];
      matrix[offset + 3] = sin;
      matrix[offset + 4] = cos;
      matrix[offset + 5] = centerY + unit * pivot[1] - sin * pivot[0] - cos * pivot[1] - lift;
    });
  }

  function createDots(shape: PreparedShape): Dots {
    const created: Dots = {
      count: lowPower ? Math.round(budget * 0.55) : budget,
      x: new Float32Array(budget),
      y: new Float32Array(budget),
      velocityX: new Float32Array(budget),
      velocityY: new Float32Array(budget),
      depth: new Float32Array(budget),
      stiffness: new Float32Array(budget),
      size: new Float32Array(budget),
    };
    for (let index = 0; index < budget; index++) {
      created.x[index] = centerX + shape.x[index] * unit + (Math.random() - 0.5) * unit;
      created.y[index] = centerY + shape.y[index] * unit + (Math.random() - 0.5) * unit;
      created.depth[index] = Math.random() - 0.5;
      created.stiffness[index] = 0.0035 + Math.random() * 0.006;
      created.size[index] = 1.3 + Math.random() * 1.3;
    }

    return created;
  }

  function stepLean(steps: number, pointerX: number, inside: boolean) {
    const idle = Math.sin(clock * 0.7);
    const tilt = readTilt();
    const target = inside
      ? clamp((pointerX - centerX) / (unit * 1.5), -1, 1) * MAX_LEAN
      : tilt === null
        ? idle * 0.07
        : tilt * MAX_LEAN + idle * 0.015;
    for (let step = 0; step < steps; step++) {
      leanSpeed = (leanSpeed + (target - lean) * 0.005) * 0.964;
      lean += leanSpeed;
    }
  }

  function drawFlow(flow: PreparedFlow, scale: number, opacity: number) {
    const pulses = Math.max(1, Math.round(flow.length / FLOW.spacing));
    const offset = flow.part * 6;
    context!.fillStyle = colors.pulse;
    for (let pulse = 0; pulse < pulses; pulse++) {
      const head = ((pulse / pulses) * flow.length + clock * FLOW.speed) % flow.length;
      let segment = flow.points.length - 1;
      for (let link = 0; link < FLOW.tail; link++) {
        const distance = head - link * FLOW.tailGap;
        if (distance < 0) {
          break;
        }
        while (segment > 1 && flow.distances[segment - 1] > distance) {
          segment--;
        }
        const from = flow.points[segment - 1];
        const to = flow.points[segment];
        const span = flow.distances[segment] - flow.distances[segment - 1] || 1;
        const t = (distance - flow.distances[segment - 1]) / span;
        const unitX = from[0] + (to[0] - from[0]) * t;
        const unitY = from[1] + (to[1] - from[1]) * t;
        const x = matrix[offset] * unitX + matrix[offset + 1] * unitY + matrix[offset + 2];
        const y = matrix[offset + 3] * unitX + matrix[offset + 4] * unitY + matrix[offset + 5];
        const ends = Math.min(1, distance / FLOW.fade, (flow.length - distance) / FLOW.fade);
        const strength = (1 - link / FLOW.tail) * ends * opacity;

        if (link === 0) {
          context!.globalAlpha = strength * (surface === "light" ? 0.1 : 0.18);
          context!.beginPath();
          context!.arc(x, y, 8 * scale, 0, Math.PI * 2);
          context!.fill();
        }
        context!.globalAlpha = strength;
        context!.beginPath();
        context!.arc(x, y, (3.2 - link * 0.2) * scale, 0, Math.PI * 2);
        context!.fill();
      }
    }
  }

  /** Advances the physics by `steps` and draws. `settled` places every dot on its target. */
  function render(steps: number, settled = false) {
    if (!width || !height) {
      return;
    }

    const shape = shapeAt(shapeIndex);
    unit = unitFor(shape);
    dots ??= createDots(shape);

    const bounds = canvas.getBoundingClientRect();
    const pointerX = pointer.x - bounds.left;
    const pointerY = pointer.y - bounds.top;
    const inside =
      !settled && pointer.active && pointerY > -10 && pointerY < height + 10;
    if (!settled) {
      stepLean(steps, pointerX, inside);
    }
    updateMatrix(shape);

    const radius = width < 640 ? 55 : 95;
    const shiftX = inside ? clamp(pointerX - centerX, -width, width) * 0.04 : 0;
    const shiftY = inside ? (pointerY - centerY) * 0.04 : 0;
    const sceneScale = clamp(unit / 190, 0.72, 1);
    const dotScale = sceneScale * dotSize;
    const { count, x, y, velocityX, velocityY, depth, stiffness, size } = dots;

    context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    context!.clearRect(0, 0, width, height);

    for (let group = 0; group < GROUP_COUNT; group++) {
      const tone = toneOfGroup(group);
      context!.fillStyle = colors[tone];
      context!.globalAlpha = tone === "main" ? faintest + (group % 4) * ((0.98 - faintest) / 3) : 0.9;

      for (let index = group; index < count; index += GROUP_COUNT) {
        const offset = shape.part[index] * 6;
        const unitX = shape.x[index];
        const unitY = shape.y[index];
        const targetX =
          matrix[offset] * unitX + matrix[offset + 1] * unitY + matrix[offset + 2] +
          shiftX * depth[index];
        const targetY =
          matrix[offset + 3] * unitX + matrix[offset + 4] * unitY + matrix[offset + 5] +
          shiftY * depth[index];
        let dotX = x[index];
        let dotY = y[index];
        let speedX = velocityX[index];
        let speedY = velocityY[index];

        if (settled) {
          dotX = targetX;
          dotY = targetY;
          speedX = speedY = 0;
        } else {
          for (let step = 0; step < steps; step++) {
            speedX += (targetX - dotX) * stiffness[index];
            speedY += (targetY - dotY) * stiffness[index];
            if (inside) {
              const awayX = dotX - pointerX;
              const awayY = dotY - pointerY;
              const squared = awayX * awayX + awayY * awayY;
              if (squared < radius * radius && squared > 0.01) {
                const distance = Math.sqrt(squared);
                const force = ((1 - distance / radius) * 0.55) / distance;
                speedX += awayX * force;
                speedY += awayY * force;
              }
            }
            speedX *= 0.927;
            speedY *= 0.927;
            dotX += speedX;
            dotY += speedY;
          }
        }

        x[index] = dotX;
        y[index] = dotY;
        velocityX[index] = speedX;
        velocityY[index] = speedY;
        const side = size[index] * dotScale;
        context!.fillRect(dotX, dotY, side, side);
      }
    }

    const flowOpacity = settled
      ? 1
      : Math.min(
          smooth((shapeAge - 0.5) / 0.6),
          cycles ? smooth((secondsPerShape - shapeAge) / 0.4) : 1
        );
    if (flowOpacity > 0) {
      shape.flows.forEach((flow) => drawFlow(flow, sceneScale, flowOpacity));
    }
    context!.globalAlpha = 1;
  }

  /* A device that cannot keep up gets fewer dots, once. 30 fps power-saving mode is not affected. */
  const load = { warmup: 0, frames: 0, gap: 0, work: 0, slowRounds: 0 };
  function watchLoad(gap: number, work: number) {
    if (lowPower || gap > 0.5) {
      return;
    }
    load.warmup += gap;
    if (load.warmup < 1.5) {
      return;
    }
    load.frames++;
    load.gap += gap;
    load.work += work;
    if (load.frames < 30 && load.gap < 1) {
      return;
    }
    const slow = load.gap / load.frames > 0.045 || load.work / load.frames > 9;
    load.slowRounds = slow ? load.slowRounds + 1 : 0;
    load.frames = load.gap = load.work = 0;
    if (load.slowRounds === 2) {
      lowPower = true;
      if (dots) {
        dots.count = Math.round(budget * 0.55);
      }
      measure();
    }
  }

  /** Picks the shape from where the canvas is on the screen. Scrolling back reverses it. */
  function followScroll() {
    const { top } = canvas.getBoundingClientRect();
    const passed = top + height / 2 < window.innerHeight * SCROLL_LINE;
    const next = passed ? shapeNames.length - 1 : 0;
    if (next !== shapeIndex) {
      shapeIndex = next;
      shapeAge = 0;
    }
  }

  /** Draws the finished shape once, without motion. */
  function rest() {
    shapeIndex = restingShape;
    lean = leanSpeed = 0;
    render(0, true);
  }

  function tick(now: number) {
    const gap = (now - lastFrame) / 1000;
    const elapsed = clamp(gap, 0, 0.05);
    lastFrame = now;
    clock += elapsed;
    shapeAge += elapsed;

    if (byScroll) {
      followScroll();
    } else if (cycles) {
      if (shapeAge >= secondsPerShape) {
        shapeIndex = (shapeIndex + 1) % shapeNames.length;
        shapeAge = 0;
      } else if (shapeAge > secondsPerShape / 2) {
        // Prepared ahead of time so the change itself does not stutter.
        shapeAt(shapeIndex + 1);
      }
    }

    stepDebt += elapsed * STEPS_PER_SECOND;
    const steps = Math.floor(stepDebt);
    stepDebt -= steps;
    if (steps) {
      const started = performance.now();
      render(steps);
      watchLoad(gap, performance.now() - started);
    }
    frameId = requestAnimationFrame(tick);
  }

  /** Starts or stops the loop to match visibility, the pause button and the motion setting. */
  function sync() {
    const shouldRun = visible && !paused && !reducedMotion.matches;
    if (shouldRun && !frameId) {
      lastFrame = performance.now();
      frameId = requestAnimationFrame(tick);
    } else if (!shouldRun && frameId) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
    if (reducedMotion.matches && visible) {
      rest();
    }
  }

  const resizeObserver = new ResizeObserver(() => {
    if (canvas.clientWidth === width && canvas.clientHeight === height) {
      return;
    }
    measure();
    if (visible || dots) {
      render(0, !frameId);
    }
  });
  const visibilityObserver = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    // A scene that scrolls into view while paused still shows its own shape.
    if (visible && paused && (byScroll || !dots)) {
      rest();
    }
    sync();
  });

  /* Mouse moves the scene directly. On touch, a sideways drag or a short tap does; vertical
     scrolling never does. */
  let touchStart: { x: number; y: number } | null = null;
  let releaseTimer = 0;
  const point = (event: PointerEvent) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  };
  window.addEventListener(
    "pointerdown",
    (event) => {
      if (event.pointerType !== "mouse") {
        touchStart = { x: event.clientX, y: event.clientY };
        pointer.active = false;
      }
    },
    { passive: true, signal }
  );
  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "mouse") {
        point(event);
      } else if (touchStart) {
        const movedX = Math.abs(event.clientX - touchStart.x);
        const movedY = Math.abs(event.clientY - touchStart.y);
        if (pointer.active || (movedX > 10 && movedX > movedY)) {
          point(event);
        }
      }
    },
    { passive: true, signal }
  );
  window.addEventListener(
    "pointerup",
    (event) => {
      if (event.pointerType === "mouse") {
        return;
      }
      if (touchStart && !pointer.active) {
        point(event);
      }
      touchStart = null;
      window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(() => {
        pointer.active = false;
      }, 700);
    },
    { signal }
  );
  window.addEventListener(
    "pointercancel",
    () => {
      touchStart = null;
      pointer.active = false;
    },
    { signal }
  );
  document.documentElement.addEventListener(
    "pointerleave",
    () => {
      pointer.active = false;
    },
    { signal }
  );
  reducedMotion.addEventListener("change", sync, { signal });

  measure();
  resizeObserver.observe(canvas);
  visibilityObserver.observe(canvas);

  return {
    setPaused(next) {
      paused = next;
      sync();
    },
    destroy() {
      cancelAnimationFrame(frameId);
      frameId = 0;
      window.clearTimeout(releaseTimer);
      listeners.abort();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    },
  };
}

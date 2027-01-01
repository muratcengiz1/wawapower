import type { Entrance, MapPoint as Point } from "@/data/office-access";
import { readTilt } from "@/lib/dot-scene/shared-state";

/** Metres around the office building, x to the east and y to the south. */
export type StreetData = {
  target: readonly Point[];
  /** The office's part of its storey, outer wall first. */
  office: readonly Point[];
  entrances: (Pick<Entrance, "kind" | "label" | "path"> & { head: readonly Point[] })[];
  /** Attached halls are drawn flat, so the office and the way in behind them stay in view. */
  buildings: { points: readonly Point[]; attached: boolean }[];
  roads: { points: readonly Point[]; width: number; main: boolean }[];
  /** Carriageways with moving lights. */
  lanes: { points: readonly Point[]; distances: number[] }[];
  street: string;
  storeys: number;
  /** 0 is the ground floor. */
  officeStorey: number;
  title: string;
  subtitle: string;
};

export type StreetScene = {
  setPaused: (paused: boolean) => void;
  replay: () => void;
  destroy: () => void;
};

const RADIANS = Math.PI / 180;
/** Storeys are drawn taller than they are, so the lit one stays readable on a phone. */
const STOREY = 6.5;
const NEIGHBOUR_HEIGHT = 5;
/** The camera turns this far, so the office's side and one end of the building stay in view. */
const TURN = 24 * RADIANS;
const DESCENT = 48 * RADIANS;
const LIGHTS_ON = 3.4;
const SECONDS_PER_STOREY = 0.45;
const DOOR_WIDTH = 8;
/** From here the street is not hidden behind the building. */
const STREET_NAME_NEAR: Point = [-56, -21];
/** Long enough for every step to be over. */
const FINISHED = 99;

const COLORS = {
  road: "#3A70B0",
  mainRoad: "#6A97CC",
  street: "#FFFFFF",
  light: "#DCFCE7",
  neighbourRoof: "#4279BA",
  neighbourEdge: "#7BA5D6",
  roof: "#5A0E27",
  edge: "#F8FAFC",
  darkWindow: "#3B091A",
  litWindow: "#F8FAFC",
  glow: "#22C55E",
  hall: "#37669F",
  parking: "#F8FAFC",
  labelEdge: "#2A5688",
  parkingText: "#2D65A9",
};

const ease = (value: number) => {
  const t = Math.max(0, Math.min(1, value));

  return t * t * t * (t * (t * 6 - 15) + 10);
};

/** Puts the corners in one direction, so the outward side of each wall is known. */
function prepareBuilding(points: readonly Point[], height: number, isTarget: boolean) {
  const area = points.reduce((sum, [x, y], index) => {
    const [nextX, nextY] = points[(index + 1) % points.length];

    return sum + x * nextY - nextX * y;
  }, 0);

  return {
    points: area < 0 ? [...points].reverse() : points,
    middle: middleOf(points),
    height,
    isTarget,
  };
}

const middleOf = (points: readonly Point[]): Point => [
  points.reduce((sum, point) => sum + point[0], 0) / points.length,
  points.reduce((sum, point) => sum + point[1], 0) / points.length,
];

/** Finds where a way in meets the building, and which way that wall faces. */
function findDoor(path: readonly Point[], target: readonly Point[]) {
  const [fromX, fromY] = path[path.length - 2];
  const [toX, toY] = path[path.length - 1];
  const [stepX, stepY] = [toX - fromX, toY - fromY];
  for (let index = 0; index < target.length; index++) {
    const [x, y] = target[index];
    const next = target[(index + 1) % target.length];
    const [wallX, wallY] = [next[0] - x, next[1] - y];
    const cross = stepX * wallY - stepY * wallX;
    const onPath = ((x - fromX) * wallY - (y - fromY) * wallX) / cross;
    const onWall = ((x - fromX) * stepY - (y - fromY) * stepX) / cross;
    if (onPath >= 0 && onPath <= 1 && onWall >= 0 && onWall <= 1) {
      const length = Math.hypot(wallX, wallY);
      const along = [wallX / length, wallY / length];
      const side = Math.sign(along[1] * stepX - along[0] * stepY) * -1;

      return {
        at: [fromX + stepX * onPath, fromY + stepY * onPath] as Point,
        along,
        outward: [along[1] * side, -along[0] * side],
      };
    }
  }

  return null;
}

/** Finds the stretch of street for its name: beside the end of the building that is in view. */
function findLabelSpot({ lanes }: StreetData) {
  let best = { x: 0, y: 0, angle: 0, away: Infinity };
  for (const { points } of lanes) {
    for (let index = 1; index < points.length; index++) {
      const [x0, y0] = points[index - 1];
      const [x1, y1] = points[index];
      for (let part = 0; part <= 1; part += 0.05) {
        const x = x0 + (x1 - x0) * part;
        const y = y0 + (y1 - y0) * part;
        const away = Math.hypot(x - STREET_NAME_NEAR[0], y - STREET_NAME_NEAR[1]);
        if (away < best.away) {
          best = { x, y, away, angle: Math.atan2(y1 - y0, x1 - x0) };
        }
      }
    }
  }
  // Read from left to right once the camera has turned.
  if (Math.cos(best.angle + TURN) < 0) {
    best.angle += Math.PI;
  }

  return best;
}

/**
 * Draws the way from the map down to the office building: the camera descends, the buildings
 * rise, the storeys light up one by one and the office's storey stays lit.
 */
export function createStreetScene(
  canvas: HTMLCanvasElement,
  data: StreetData
): StreetScene | null {
  const context = canvas.getContext("2d");
  if (!context) {
    return null;
  }

  const c = context;
  const listeners = new AbortController();
  const { signal } = listeners;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fontFamily = getComputedStyle(canvas).fontFamily;
  const buildings = [
    ...data.buildings
      .filter(({ attached }) => !attached)
      .map(({ points }) => prepareBuilding(points, NEIGHBOUR_HEIGHT, false)),
    prepareBuilding(data.target, data.storeys * STOREY + 0.8, true),
  ];
  const target = buildings[buildings.length - 1];
  const label = findLabelSpot(data);
  const halls = data.buildings.filter(({ attached }) => attached);
  const entrances = data.entrances.map((entrance) => ({
    ...entrance,
    door: findDoor(entrance.path, data.target),
  }));

  let width = 0;
  let height = 0;
  let ratio = 1;
  let time = 0;
  let sway = 0;
  let drag: number | null = null;
  let paused = false;
  let visible = false;
  let frameId = 0;
  let lastFrame = 0;

  /** How far a step after the office's storey is reached has come, from 0 to 1. */
  const stepAfterLights = (delay: number, duration: number) =>
    ease((time - LIGHTS_ON - data.officeStorey * SECONDS_PER_STOREY - delay) / duration);
  const officeLight = () => stepAfterLights(0.1, 0.6);

  /** How brightly a storey is lit, from 0 to 1. */
  function storeyLight(storey: number) {
    const climbed = (time - LIGHTS_ON) / SECONDS_PER_STOREY;
    if (climbed < 0) {
      return 0;
    }
    if (climbed >= data.officeStorey) {
      // The rest of the storey dims, so the office stands out.
      return storey === data.officeStorey ? 1 - 0.65 * officeLight() : 0;
    }

    return Math.max(0, 1 - Math.abs(storey - climbed));
  }

  function draw() {
    if (!width || !height) {
      return;
    }

    const descent = ease((time - 0.7) / 2.7);
    const rise = ease((time - 1.5) / 2);
    const turn = TURN * descent + sway * descent;
    const pitch = Math.PI / 2 - DESCENT * descent;
    const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
    const [pitchSin, pitchCos] = [Math.sin(pitch), Math.cos(pitch)];

    // The final zoom fits the whole building, whatever the canvas size.
    const [restCos, restSin] = [Math.cos(TURN), Math.sin(TURN)];
    const across = data.target.map(([x, y]) => x * restCos - y * restSin);
    const along = data.target.map(([x, y]) => x * restSin + y * restCos);
    const spanX = Math.max(...across) - Math.min(...across);
    const spanY = (Math.max(...along) - Math.min(...along)) * Math.cos(DESCENT) + target.height;
    const farScale = Math.max(width, height) / 420;
    const nearScale = Math.min((width * 0.9) / spanX, (height * 0.56) / spanY);
    const scale = farScale * (nearScale / farScale) ** descent;
    const originX = width / 2;
    const originY = height * (0.5 + 0.1 * descent);

    const screenX = ([x, y]: Point) => originX + (x * cos - y * sin) * scale;
    const screenY = ([x, y]: Point, z = 0) =>
      originY + ((x * sin + y * cos) * pitchSin - z * pitchCos) * scale;
    const toScreenSpace = () => c.setTransform(ratio, 0, 0, ratio, 0, 0);
    // The ground is drawn in metres, flattened by the camera.
    const toGround = () =>
      c.setTransform(
        ratio * cos * scale,
        ratio * sin * pitchSin * scale,
        -ratio * sin * scale,
        ratio * cos * pitchSin * scale,
        ratio * originX,
        ratio * originY
      );
    const outline = (points: readonly Point[], z = 0) => {
      c.beginPath();
      points.forEach((point, index) =>
        index ? c.lineTo(screenX(point), screenY(point, z)) : c.moveTo(screenX(point), screenY(point, z))
      );
      c.closePath();
    };
    const facesCamera = ([x, y]: readonly number[]) => x * sin + y * cos > 0.01;

    toScreenSpace();
    c.clearRect(0, 0, width, height);

    toGround();
    c.lineCap = "round";
    c.lineJoin = "round";
    data.roads.forEach((road) => {
      c.beginPath();
      road.points.forEach(([x, y], index) => (index ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.lineWidth = road.width;
      c.strokeStyle = road.main ? COLORS.mainRoad : COLORS.road;
      c.stroke();
    });
    drawLights();
    c.save();
    c.translate(label.x, label.y);
    c.rotate(label.angle);
    c.font = `700 8px ${fontFamily}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = COLORS.street;
    // It is turned for the final view, so it appears on the way down.
    c.globalAlpha = descent;
    c.fillText(data.street, 0, 0);
    c.restore();
    toScreenSpace();
    halls.forEach(({ points }) => {
      outline(points);
      c.fillStyle = COLORS.hall;
      c.fill();
      c.strokeStyle = COLORS.neighbourEdge;
      c.lineWidth = 0.7;
      c.stroke();
    });
    drawWaysIn(() => true, 1);

    buildings
      .map((building) => ({
        building,
        depth: building.middle[0] * sin + building.middle[1] * cos,
      }))
      .sort((a, b) => a.depth - b.depth)
      .forEach(({ building }) => drawBuilding(building));

    // The way in on the far side shows through the building.
    drawWaysIn(({ door }) => !!door && !facesCamera(door.outward), 0.5);
    drawEntranceLabels();
    drawOfficeLabel();

    function drawBuilding({ points, height: fullHeight, isTarget }: (typeof buildings)[number]) {
      const top = fullHeight * rise;
      points.forEach((from, index) => {
        const to = points[(index + 1) % points.length];
        const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
        const normalX = (to[1] - from[1]) / length;
        const normalY = -(to[0] - from[0]) / length;
        if (length < 0.2 || top < 0.1 || normalX * sin + normalY * cos <= 0.01) {
          return;
        }

        const [fromX, fromY, toX, toY] = [screenX(from), screenY(from), screenX(to), screenY(to)];
        const wall = (low: number, high: number, start = 0, end = 1) => {
          const at = (part: number, z: number): [number, number] => [
            fromX + (toX - fromX) * part,
            fromY + (toY - fromY) * part - z * pitchCos * scale,
          ];
          c.moveTo(...at(start, low));
          c.lineTo(...at(end, low));
          c.lineTo(...at(end, high));
          c.lineTo(...at(start, high));
          c.closePath();
        };
        const shade = 0.5 + 0.5 * (normalX * -0.8 + normalY * 0.35);
        const mix = (base: number, range: number) => Math.round(base + shade * range);

        c.beginPath();
        wall(0, top);
        c.fillStyle = isTarget
          ? `rgb(${mix(112, 46)},${mix(26, 30)},${mix(60, 34)})`
          : `rgb(${mix(30, 20)},${mix(76, 26)},${mix(134, 34)})`;
        c.fill();
        if (!isTarget || rise < 0.05) {
          return;
        }

        const windows = Math.max(1, Math.floor(length / 5.2));
        for (let storey = 0; storey < data.storeys; storey++) {
          const base = storey * STOREY * rise;
          const storeyTop = base + STOREY * rise;
          const lit = storeyLight(storey);
          if (lit > 0.02) {
            c.globalAlpha = lit * 0.75 * (1 - officeLight());
            c.fillStyle = COLORS.glow;
            c.beginPath();
            wall(base, storeyTop);
            c.fill();
          }
          c.globalAlpha = lit > 0.02 ? Math.max(0.35, lit) * rise : 0.55 * rise;
          c.fillStyle = lit > 0.02 ? COLORS.litWindow : COLORS.darkWindow;
          c.beginPath();
          for (let index = 0; index < windows; index++) {
            wall(
              base + STOREY * 0.28 * rise,
              base + STOREY * 0.78 * rise,
              (index + 0.2) / windows,
              (index + 0.8) / windows
            );
          }
          c.fill();
          c.globalAlpha = 1;
        }
      });

      outline(points, top);
      c.fillStyle = isTarget ? COLORS.roof : COLORS.neighbourRoof;
      c.fill();
      c.strokeStyle = isTarget ? COLORS.edge : COLORS.neighbourEdge;
      c.lineWidth = isTarget ? 1.6 : 0.7;
      c.stroke();
      if (isTarget) {
        drawOffice(top);
        drawDoors();
      }
    }

    /** Fills an upright rectangle between two points on the ground. */
    function fillUpright(from: Point, to: Point, low: number, high: number) {
      c.beginPath();
      c.moveTo(screenX(from), screenY(from, low));
      c.lineTo(screenX(to), screenY(to, low));
      c.lineTo(screenX(to), screenY(to, high));
      c.lineTo(screenX(from), screenY(from, high));
      c.closePath();
      c.fill();
    }

    /** The office's part of the storey, lit on the wall and marked on the roof above it. */
    function drawOffice(top: number) {
      const light = officeLight();
      if (!light) {
        return;
      }
      const [from, to] = data.office;
      const between = (part: number): Point => [
        from[0] + (to[0] - from[0]) * part,
        from[1] + (to[1] - from[1]) * part,
      ];
      const base = data.officeStorey * STOREY;
      c.globalAlpha = light;
      c.fillStyle = COLORS.glow;
      fillUpright(from, to, base, base + STOREY);
      c.fillStyle = COLORS.litWindow;
      for (let index = 0; index < 3; index++) {
        fillUpright(
          between((index + 0.16) / 3),
          between((index + 0.84) / 3),
          base + STOREY * 0.22,
          base + STOREY * 0.82
        );
      }
      outline(data.office, top);
      c.fillStyle = COLORS.glow;
      c.fill();
      c.strokeStyle = COLORS.edge;
      c.lineWidth = 1.6;
      c.stroke();
      c.globalAlpha = 1;
    }

    function drawDoors() {
      c.globalAlpha = stepAfterLights(0.9, 0.6);
      entrances.forEach(({ door, kind }) => {
        if (!door || !facesCamera(door.outward) || !c.globalAlpha) {
          return;
        }
        const { at, along } = door;
        const beside = (distance: number): Point => [
          at[0] + along[0] * distance,
          at[1] + along[1] * distance,
        ];
        c.fillStyle = kind === "parking" ? COLORS.parking : COLORS.glow;
        fillUpright(beside(-DOOR_WIDTH / 2), beside(DOOR_WIDTH / 2), 0, STOREY * 0.86);
        c.fillStyle = COLORS.darkWindow;
        fillUpright(beside(-DOOR_WIDTH * 0.34), beside(DOOR_WIDTH * 0.34), 0, STOREY * 0.66);
      });
      c.globalAlpha = 1;
    }

    /** Arrows on the ground that lead to the doors. */
    function drawWaysIn(
      isShown: (entrance: (typeof entrances)[number]) => boolean,
      strength: number
    ) {
      c.globalAlpha = stepAfterLights(0.9, 0.6) * strength;
      if (!c.globalAlpha) {
        c.globalAlpha = 1;
        return;
      }
      toGround();
      entrances.filter(isShown).forEach(({ path, head, kind }) => {
        c.strokeStyle = c.fillStyle = kind === "parking" ? COLORS.parking : COLORS.glow;
        c.lineWidth = 2.6;
        c.beginPath();
        path.forEach(([x, y], index) => (index ? c.lineTo(x, y) : c.moveTo(x, y)));
        c.stroke();
        c.beginPath();
        head.forEach(([x, y], index) => (index ? c.lineTo(x, y) : c.moveTo(x, y)));
        c.fill();
      });
      toScreenSpace();
      c.globalAlpha = 1;
    }

    /** White text with a blue edge, readable over the street and the roofs. */
    function writeText(text: string, x: number, y: number) {
      c.lineJoin = "round";
      c.lineWidth = 4;
      c.strokeStyle = COLORS.labelEdge;
      c.strokeText(text, x, y);
      c.fillStyle = COLORS.edge;
      c.fillText(text, x, y);
    }

    function drawEntranceLabels() {
      const shown = stepAfterLights(0.9, 0.6);
      if (!shown) {
        return;
      }
      c.globalAlpha = shown;
      c.textAlign = "center";
      c.textBaseline = "middle";
      entrances.forEach(({ door, kind, label: name, path }) => {
        if (!door) {
          return;
        }
        const hidden = !facesCamera(door.outward);
        const from = hidden ? door.at : path[path.length - 2];
        let x = screenX(from);
        let y = screenY(from, hidden ? target.height : 0);
        c.strokeStyle = c.fillStyle = COLORS.edge;
        if (hidden) {
          c.lineWidth = 1.6;
          c.beginPath();
          c.moveTo(x, y);
          c.lineTo(x, y - 16);
          c.stroke();
          y -= 26;
        } else if (kind === "parking") {
          c.beginPath();
          c.roundRect(x - 11, y - 11, 22, 22, 6);
          c.fill();
          c.font = `700 15px ${fontFamily}`;
          c.fillStyle = COLORS.parkingText;
          c.fillText("P", x, y + 1);
          y += 24;
        } else {
          x = (x + screenX(path[0])) / 2;
          y += 26;
        }
        c.font = `600 14px ${fontFamily}`;
        const half = c.measureText(name).width / 2 + 10;
        x = Math.max(half, Math.min(width - half, x));
        writeText(name, x, y);
      });
      c.globalAlpha = 1;
    }

    /** Lights on the street, one direction per carriageway. */
    function drawLights() {
      if (reducedMotion.matches) {
        return;
      }
      c.strokeStyle = COLORS.light;
      c.lineWidth = 1.5;
      c.beginPath();
      data.lanes.forEach(({ points, distances }) => {
        const length = distances[distances.length - 1];
        const count = Math.max(3, Math.round(length / 45));
        for (let index = 0; index < count; index++) {
          const at = ((time * 16) / length + index / count) % 1;
          const distance = at * length;
          const next = Math.max(1, distances.findIndex((value) => value >= distance));
          const [x0, y0] = points[next - 1];
          const [x1, y1] = points[next];
          const span = distances[next] - distances[next - 1] || 1;
          const part = (distance - distances[next - 1]) / span;
          const [x, y] = [x0 + (x1 - x0) * part, y0 + (y1 - y0) * part];
          const [stepX, stepY] = [((x1 - x0) / span) * 2, ((y1 - y0) / span) * 2];
          // Kept to the side, so the lights do not run through the street name.
          const [sideX, sideY] = [(-stepY / 2) * 3.8, (stepX / 2) * 3.8];
          c.moveTo(x - stepX + sideX, y - stepY + sideY);
          c.lineTo(x + stepX + sideX, y + stepY + sideY);
        }
      });
      c.stroke();
    }

    /** A line rises from the office's part of the roof to the text. */
    function drawOfficeLabel() {
      const shown = stepAfterLights(0.4, 0.7);
      if (!shown) {
        return;
      }
      const roof = middleOf(data.office);
      const x = screenX(roof);
      const y = screenY(roof, target.height);
      const titleSize = width < 480 ? 20 : 26;
      const lineTop = Math.max(
        titleSize + 42,
        Math.min(...target.points.map((point) => screenY(point, target.height))) - 18
      );

      c.globalAlpha = shown;
      c.strokeStyle = c.fillStyle = COLORS.edge;
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x, y + (lineTop - y) * shown);
      c.stroke();
      c.beginPath();
      c.arc(x, y, 4.5, 0, Math.PI * 2);
      c.fill();
      c.textAlign = "center";
      c.textBaseline = "alphabetic";
      const titleFont = `700 ${titleSize}px ${fontFamily}`;
      const subtitleFont = `500 15px ${fontFamily}`;
      c.font = titleFont;
      const titleWidth = c.measureText(data.title).width;
      c.font = subtitleFont;
      const half = Math.max(titleWidth, c.measureText(data.subtitle).width) / 2 + 12;
      const textX = Math.max(half, Math.min(width - half, x));
      writeText(data.subtitle, textX, lineTop - 12);
      c.font = titleFont;
      writeText(data.title, textX, lineTop - 36);
      c.globalAlpha = 1;
    }
  }

  function tick(now: number) {
    const elapsed = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    time += elapsed;
    const tilt = readTilt();
    const goal = drag ?? (tilt === null ? Math.sin(time * 0.35) * 0.07 : tilt * 0.3);
    sway += (goal - sway) * (1 - Math.exp(-4 * elapsed));
    draw();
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
    // A stopped scene shows the finished view instead of a moment on the way down.
    if (!shouldRun && (paused || reducedMotion.matches)) {
      if (time < LIGHTS_ON + 4) {
        time = FINISHED;
      }
      draw();
    }
  }

  const resizeObserver = new ResizeObserver(() => {
    if (canvas.clientWidth === width && canvas.clientHeight === height) {
      return;
    }
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    draw();
  });
  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      sync();
    },
    { threshold: 0.35 }
  );

  let pressed = false;
  const follow = (event: PointerEvent) => {
    const { left } = canvas.getBoundingClientRect();
    drag = -((event.clientX - left) / width - 0.5) * 0.6;
  };
  canvas.addEventListener(
    "pointerdown",
    (event) => {
      pressed = true;
      follow(event);
    },
    { signal }
  );
  canvas.addEventListener(
    "pointermove",
    (event) => {
      if (pressed || event.pointerType === "mouse") {
        follow(event);
      }
    },
    { passive: true, signal }
  );
  (["pointerup", "pointercancel", "pointerleave"] as const).forEach((type) =>
    canvas.addEventListener(
      type,
      (event) => {
        pressed = false;
        if (type !== "pointerup" || event.pointerType !== "mouse") {
          drag = null;
        }
      },
      { signal }
    )
  );
  reducedMotion.addEventListener("change", sync, { signal });
  resizeObserver.observe(canvas);
  visibilityObserver.observe(canvas);

  return {
    setPaused(next) {
      paused = next;
      sync();
    },
    replay() {
      paused = false;
      time = 0;
      sync();
    },
    destroy() {
      cancelAnimationFrame(frameId);
      frameId = 0;
      listeners.abort();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    },
  };
}

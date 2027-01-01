"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";

import baseMap from "@/data/konya-map.json";
import {
  boxAround,
  clusterStations,
  type MapBox,
  type PlacedStation,
  type StationCluster,
} from "@/lib/station-map";

type View = { x: number; y: number; scale: number };

/** Where the map should move. A new object moves it again, even to the same place. */
export type MapTarget = { box: MapBox };

const COLORS = {
  outside: "#E9F0F8",
  land: "#F8FBFE",
  selected: "#E3EDF8",
  border: "#BACBE1",
  lake: "#CDE0F4",
  mainRoad: "#A9BEDA",
  road: "#C9D7E9",
  smallRoad: "#DCE6F1",
  text: "#3F5573",
  dc: "#5A0E27",
  ac: "#2D65A9",
};

const MAX_SCALE = 2.2;
const CLUSTER_RADIUS = 38;
/** Secondary streets appear between these scales. */
const STREETS_FROM = 0.09;
const STREETS_FULL = 0.2;
const LANDMARKS_FROM = 0.22;
const TAP_RADIUS = 22;
/** Below this map width the station card covers the lower part of the map. */
const NARROW_MAP = 640;

const districtBoxes = baseMap.districts.map(({ box }) => box as MapBox);
export const PROVINCE_BOX: MapBox = [
  Math.min(...districtBoxes.map((box) => box[0])),
  Math.min(...districtBoxes.map((box) => box[1])),
  Math.max(...districtBoxes.map((box) => box[2])),
  Math.max(...districtBoxes.map((box) => box[3])),
];

const radiusOf = ({ stations: { length } }: StationCluster) =>
  length > 1 ? 13 + Math.min(11, Math.sqrt(length) * 1.1) : 8;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Draws the charging stations on our own map of Konya, made from OpenStreetMap data.
 * It is hidden from assistive technology, because the station list next to it holds the same data.
 */
export function StationMap({
  stations,
  selected,
  district,
  target,
  onSelect,
}: {
  stations: PlacedStation[];
  selected: PlacedStation[];
  district: string;
  target: MapTarget;
  onSelect: (stations: PlacedStation[]) => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controls = useRef<{ zoom: (factor: number) => void } | null>(null);
  const draw = useRef<() => void>(() => undefined);
  const moveTo = useRef<(box: MapBox) => void>(() => undefined);
  const state = useRef({ stations, selected, district, onSelect });
  const [showTouchHint, setShowTouchHint] = useState(false);

  const start = useCallback((frame: HTMLDivElement, canvas: HTMLCanvasElement) => {
    const context = canvas.getContext("2d");
    if (!context) {
      return () => undefined;
    }

    const fontFamily = getComputedStyle(frame).fontFamily;
    const paths = {
      districts: baseMap.districts.map(({ name, path }) => ({ name, path: new Path2D(path) })),
      lakes: new Path2D(baseMap.lakes),
      trunk: new Path2D(baseMap.roads.trunk),
      primary: new Path2D(baseMap.roads.primary),
      secondary: new Path2D(baseMap.roads.secondary),
      tertiary: new Path2D(baseMap.roads.tertiary),
    };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const abort = new AbortController();
    const { signal } = abort;

    let width = 0;
    let height = 0;
    let view: View | null = null;
    let waitingBox: MapBox | null = null;
    let frameId = 0;
    let moveId = 0;
    let clusters: StationCluster[] = [];
    let clusterKey: { stations: PlacedStation[]; step: number } | null = null;
    let hovered: StationCluster | null = null;

    const fitScale = ([left, top, right, bottom]: MapBox, padding: number) =>
      Math.min(
        (width - padding * 2) / Math.max(right - left, 1),
        (height - padding * 2) / Math.max(bottom - top, 1)
      );
    const limit = (next: View): View => ({
      x: clamp(next.x, PROVINCE_BOX[0], PROVINCE_BOX[2]),
      y: clamp(next.y, PROVINCE_BOX[1], PROVINCE_BOX[3]),
      scale: clamp(next.scale, fitScale(PROVINCE_BOX, 16) * 0.9, MAX_SCALE),
    });
    const toScreen = (x: number, y: number, current: View) => ({
      x: (x - current.x) * current.scale + width / 2,
      y: (y - current.y) * current.scale + height / 2,
    });

    const updateClusters = (current: View) => {
      // Scales are rounded, so groups stay the same while the map moves a little.
      const step = Math.round(Math.log2(current.scale) * 3);
      if (clusterKey?.stations !== state.current.stations || clusterKey.step !== step) {
        clusterKey = { stations: state.current.stations, step };
        clusters = clusterStations(clusterKey.stations, CLUSTER_RADIUS / 2 ** (step / 3));
        hovered = null;
      }
    };

    const drawLabels = (current: View) => {
      const taken: MapBox[] = clusters.map((cluster) => {
        const { x, y } = toScreen(cluster.x, cluster.y, current);
        const radius = radiusOf(cluster) + 2;
        return [x - radius, y - radius, x + radius, y + radius];
      });
      /** Writes a name at the first place around the point that covers no marker or other name. */
      const label = (text: string, x: number, y: number, font: string) => {
        if (x < -80 || x > width + 80 || y < -20 || y > height + 20) {
          return;
        }
        context.font = font;
        const half = context.measureText(text).width / 2 + 4;
        for (const [shiftX, shiftY] of [
          [0, 0], [0, -24], [0, 24], [half + 18, 0], [-half - 18, 0], [0, -36], [0, 36],
        ]) {
          const [left, top] = [x + shiftX - half, y + shiftY - 8];
          const [right, bottom] = [left + half * 2, top + 16];
          const isFree = taken.every(
            (other) =>
              right < other[0] || left > other[2] || bottom < other[1] || top > other[3]
          );
          if (isFree) {
            taken.push([left, top, right, bottom]);
            context.strokeText(text, x + shiftX, y + shiftY);
            context.fillText(text, x + shiftX, y + shiftY);
            return;
          }
        }
      };

      context.textAlign = "center";
      context.textBaseline = "middle";
      context.lineJoin = "round";
      context.lineWidth = 4;
      context.strokeStyle = "rgba(255,255,255,0.92)";
      context.fillStyle = COLORS.text;

      if (current.scale >= LANDMARKS_FROM) {
        for (const [name, x, y] of baseMap.landmarks as [string, number, number][]) {
          const point = toScreen(x, y, current);
          label(name, point.x, point.y, `500 12px ${fontFamily}`);
        }
      }
      (baseMap.towns as [string, number, number][]).forEach(([name, x, y], index) => {
        if (index === 0 && current.scale >= LANDMARKS_FROM) {
          return;
        }
        const point = toScreen(x, y, current);
        label(name, point.x, point.y, `${index === 0 ? "700 14px" : "600 12px"} ${fontFamily}`);
      });
    };

    const drawMarkers = (current: View) => {
      const selectedIds = new Set(state.current.selected.map(({ id }) => id));
      context.textAlign = "center";
      context.textBaseline = "middle";

      const ordered = [...clusters].sort(
        (a, b) =>
          Number(a.stations.some(({ id }) => selectedIds.has(id))) -
          Number(b.stations.some(({ id }) => selectedIds.has(id)))
      );
      for (const cluster of ordered) {
        const { x, y } = toScreen(cluster.x, cluster.y, current);
        if (x < -40 || x > width + 40 || y < -40 || y > height + 40) {
          continue;
        }
        const count = cluster.stations.length;
        const isSelected = cluster.stations.some(({ id }) => selectedIds.has(id));
        const hasDc = cluster.stations.some((station) => station.hasDc);
        const radius = radiusOf(cluster) + (cluster === hovered ? 2 : 0);

        if (isSelected) {
          context.beginPath();
          context.arc(x, y, radius + 7, 0, Math.PI * 2);
          context.fillStyle = "rgba(34,197,94,0.45)";
          context.fill();
        }
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fillStyle = hasDc ? COLORS.dc : COLORS.ac;
        context.fill();
        context.lineWidth = 2.5;
        context.strokeStyle = "#FFFFFF";
        context.stroke();
        if (count > 1) {
          context.fillStyle = "#FFFFFF";
          context.font = `700 ${count > 99 ? 13 : 12}px ${fontFamily}`;
          context.fillText(String(count), x, y + 0.5);
        }
      }

      if (hovered?.stations.length === 1) {
        const { x, y } = toScreen(hovered.x, hovered.y, current);
        const text = hovered.stations[0].name;
        context.font = `600 12px ${fontFamily}`;
        const half = Math.min(width / 2 - 8, context.measureText(text).width / 2 + 10);
        const centre = clamp(x, half + 4, width - half - 4);
        const top = y > 48 ? y - 42 : y + 16;
        context.beginPath();
        context.roundRect(centre - half, top, half * 2, 26, 13);
        context.fillStyle = "#1E293B";
        context.fill();
        context.fillStyle = "#FFFFFF";
        context.fillText(text, centre, top + 13.5, half * 2 - 16);
      }
    };

    const paint = () => {
      frameId = 0;
      if (!view || !width) {
        return;
      }
      const current = view;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const { scale } = current;
      updateClusters(current);

      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.fillStyle = COLORS.outside;
      context.fillRect(0, 0, width, height);

      context.setTransform(
        ratio * scale,
        0,
        0,
        ratio * scale,
        ratio * (width / 2 - current.x * scale),
        ratio * (height / 2 - current.y * scale)
      );
      context.lineJoin = "round";
      context.lineCap = "round";
      for (const { name, path } of paths.districts) {
        context.fillStyle = name === state.current.district && scale < STREETS_FROM ? COLORS.selected : COLORS.land;
        context.fill(path);
      }
      context.fillStyle = COLORS.lake;
      context.fill(paths.lakes);
      context.strokeStyle = COLORS.border;
      context.lineWidth = 1 / scale;
      for (const { path } of paths.districts) {
        context.stroke(path);
      }

      const streets = clamp((scale - STREETS_FROM) / (STREETS_FULL - STREETS_FROM), 0, 1);
      const growth = clamp(Math.log2(scale / 0.02) / 6.5, 0, 1);
      if (streets > 0) {
        context.globalAlpha = streets;
        context.strokeStyle = COLORS.smallRoad;
        context.lineWidth = (0.8 + growth * 3) / scale;
        context.stroke(paths.tertiary);
        context.strokeStyle = COLORS.road;
        context.lineWidth = (0.8 + growth * 4) / scale;
        context.stroke(paths.secondary);
        context.globalAlpha = 1;
      }
      context.strokeStyle = COLORS.road;
      context.lineWidth = (0.9 + growth * 4.5) / scale;
      context.stroke(paths.primary);
      context.strokeStyle = COLORS.mainRoad;
      context.lineWidth = (1.1 + growth * 5) / scale;
      context.stroke(paths.trunk);

      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawLabels(current);
      drawMarkers(current);
    };
    const requestPaint = () => {
      frameId ||= requestAnimationFrame(paint);
    };

    const stopMoving = () => {
      cancelAnimationFrame(moveId);
      moveId = 0;
    };
    const fly = (next: View) => {
      const end = limit(next);
      const begin = view;
      stopMoving();
      if (!begin || reducedMotion.matches) {
        view = end;
        requestPaint();
        return;
      }
      const startedAt = performance.now();
      const tick = (now: number) => {
        const progress = clamp((now - startedAt) / 450, 0, 1);
        const eased = 1 - (1 - progress) ** 3;
        const scale = begin.scale * (end.scale / begin.scale) ** eased;
        // The centre follows the scale, so the map moves in a straight line to its target.
        const share =
          Math.abs(end.scale - begin.scale) < 1e-6
            ? eased
            : (1 / begin.scale - 1 / scale) / (1 / begin.scale - 1 / end.scale);
        view = {
          x: begin.x + (end.x - begin.x) * share,
          y: begin.y + (end.y - begin.y) * share,
          scale,
        };
        moveId = progress < 1 ? requestAnimationFrame(tick) : 0;
        requestPaint();
      };
      moveId = requestAnimationFrame(tick);
    };
    const showBox = (box: MapBox) => {
      if (!width) {
        waitingBox = box;
        return;
      }
      fly({
        x: (box[0] + box[2]) / 2,
        y: (box[1] + box[3]) / 2,
        scale: Math.min(fitScale(box, Math.min(48, width * 0.08)), 0.9),
      });
    };
    const zoomAt = (factor: number, screenX: number, screenY: number, base = view) => {
      if (!base) {
        return null;
      }
      const scale = limit({ ...base, scale: base.scale * factor }).scale;
      const offsetX = screenX - width / 2;
      const offsetY = screenY - height / 2;

      return limit({
        x: base.x + offsetX / base.scale - offsetX / scale,
        y: base.y + offsetY / base.scale - offsetY / scale,
        scale,
      });
    };

    const findCluster = (screenX: number, screenY: number) => {
      if (!view) {
        return null;
      }
      let nearest: StationCluster | null = null;
      let nearestDistance = TAP_RADIUS;
      for (const cluster of clusters) {
        const point = toScreen(cluster.x, cluster.y, view);
        const distance = Math.hypot(point.x - screenX, point.y - screenY);
        if (distance < nearestDistance) {
          nearest = cluster;
          nearestDistance = distance;
        }
      }
      return nearest;
    };
    const pointOf = (event: { clientX: number; clientY: number }) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    let drag: { x: number; y: number; view: View; moved: boolean; touch: boolean } | null = null;
    let wasDragged = false;
    let pinch: { distance: number; x: number; y: number; view: View } | null = null;
    canvas.addEventListener(
      "pointerdown",
      (event) => {
        if (!view || !event.isPrimary || event.button !== 0) {
          return;
        }
        drag = {
          x: event.clientX,
          y: event.clientY,
          view,
          moved: false,
          touch: event.pointerType === "touch",
        };
        wasDragged = false;
        if (!drag.touch) {
          stopMoving();
          canvas.setPointerCapture(event.pointerId);
        }
      },
      { signal }
    );
    canvas.addEventListener(
      "pointermove",
      (event) => {
        if (drag && event.isPrimary) {
          const dx = event.clientX - drag.x;
          const dy = event.clientY - drag.y;
          if (!drag.moved && Math.hypot(dx, dy) > 5) {
            drag.moved = true;
            wasDragged = true;
            // One finger scrolls the page, so moving the map sideways needs two.
            if (drag.touch && !pinch && Math.abs(dx) > Math.abs(dy)) {
              setShowTouchHint(true);
            }
          }
          if (drag.moved && !drag.touch) {
            canvas.style.cursor = "grabbing";
            view = limit({
              x: drag.view.x - dx / drag.view.scale,
              y: drag.view.y - dy / drag.view.scale,
              scale: drag.view.scale,
            });
            requestPaint();
          }
          return;
        }
        if (event.pointerType !== "touch") {
          const point = pointOf(event);
          const next = findCluster(point.x, point.y);
          if (next !== hovered) {
            hovered = next;
            canvas.style.cursor = next ? "pointer" : "grab";
            requestPaint();
          }
        }
      },
      { signal }
    );
    const endDrag = () => {
      drag = null;
      canvas.style.cursor = "grab";
    };
    canvas.addEventListener("pointerup", endDrag, { signal });
    canvas.addEventListener("pointercancel", endDrag, { signal });
    canvas.addEventListener(
      "pointerleave",
      () => {
        if (hovered) {
          hovered = null;
          requestPaint();
        }
      },
      { signal }
    );
    canvas.addEventListener(
      "click",
      (event) => {
        if (wasDragged || !view) {
          return;
        }
        const point = pointOf(event);
        const cluster = findCluster(point.x, point.y);
        if (!cluster) {
          state.current.onSelect([]);
          return;
        }
        const box = boxAround(cluster.stations);
        const spread = Math.max(box[2] - box[0], box[3] - box[1]);
        // Stations at one address never come apart, so they open together.
        if (
          cluster.stations.length === 1 ||
          spread * MAX_SCALE < CLUSTER_RADIUS ||
          view.scale >= MAX_SCALE * 0.98
        ) {
          state.current.onSelect(cluster.stations);
          if (width < NARROW_MAP) {
            fly({ ...view, x: cluster.x, y: cluster.y + (height * 0.25) / view.scale });
          }
          return;
        }
        fly({
          x: (box[0] + box[2]) / 2,
          y: (box[1] + box[3]) / 2,
          scale: Math.max(view.scale * 1.6, Math.min(fitScale(box, 56), MAX_SCALE)),
        });
      },
      { signal }
    );
    canvas.addEventListener(
      "wheel",
      (event) => {
        // The plain wheel keeps scrolling the page. A touchpad pinch arrives with ctrlKey set.
        if (!event.ctrlKey && !event.metaKey) {
          return;
        }
        event.preventDefault();
        stopMoving();
        const point = pointOf(event);
        view = zoomAt(Math.exp(-clamp(event.deltaY, -60, 60) * 0.008), point.x, point.y) ?? view;
        requestPaint();
      },
      { signal, passive: false }
    );

    const readTouches = (touches: TouchList) => {
      const first = pointOf(touches[0]);
      const second = pointOf(touches[1]);
      return {
        distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)),
        x: (first.x + second.x) / 2,
        y: (first.y + second.y) / 2,
      };
    };
    canvas.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length === 2 && view) {
          event.preventDefault();
          stopMoving();
          pinch = { ...readTouches(event.touches), view };
          wasDragged = true;
          setShowTouchHint(false);
        }
      },
      { signal, passive: false }
    );
    canvas.addEventListener(
      "touchmove",
      (event) => {
        if (!pinch || event.touches.length !== 2) {
          return;
        }
        event.preventDefault();
        const now = readTouches(event.touches);
        const zoomed = zoomAt(now.distance / pinch.distance, pinch.x, pinch.y, pinch.view);
        if (zoomed) {
          view = limit({
            x: zoomed.x - (now.x - pinch.x) / zoomed.scale,
            y: zoomed.y - (now.y - pinch.y) / zoomed.scale,
            scale: zoomed.scale,
          });
          requestPaint();
        }
      },
      { signal, passive: false }
    );
    const endPinch = (event: TouchEvent) => {
      if (event.touches.length < 2) {
        pinch = null;
      }
    };
    canvas.addEventListener("touchend", endPinch, { signal });
    canvas.addEventListener("touchcancel", endPinch, { signal });

    const resize = new ResizeObserver(([entry]) => {
      const before = { width, height };
      width = Math.round(entry.contentRect.width);
      height = Math.round(entry.contentRect.height);
      if (!width || !height || (before.width === width && before.height === height)) {
        return;
      }
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      if (waitingBox) {
        const box = waitingBox;
        waitingBox = null;
        showBox(box);
      } else if (view) {
        view = limit(view);
      }
      // Changing the size clears the canvas, so it is painted again in the same frame.
      paint();
    });
    resize.observe(frame);
    void document.fonts?.ready.then(() => !signal.aborted && requestPaint());

    draw.current = requestPaint;
    moveTo.current = showBox;
    controls.current = {
      zoom: (factor) => {
        const next = zoomAt(factor, width / 2, height / 2);
        if (next) {
          fly(next);
        }
      },
    };

    return () => {
      abort.abort();
      resize.disconnect();
      cancelAnimationFrame(frameId);
      stopMoving();
    };
  }, []);

  useEffect(() => {
    if (frameRef.current && canvasRef.current) {
      return start(frameRef.current, canvasRef.current);
    }
  }, [start]);

  useEffect(() => {
    state.current = { stations, selected, district, onSelect };
    draw.current();
  }, [stations, selected, district, onSelect]);

  useEffect(() => moveTo.current(target.box), [target]);

  useEffect(() => {
    if (!showTouchHint) {
      return;
    }
    const timer = setTimeout(() => setShowTouchHint(false), 1600);
    return () => clearTimeout(timer);
  }, [showTouchHint]);

  return (
    <div ref={frameRef} className="absolute inset-0 overflow-hidden bg-[#E9F0F8]">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 size-full cursor-grab select-none [touch-action:pan-y]"
      />
      <div className="absolute right-3 top-3 flex flex-col gap-2">
        {[
          { label: "Haritayı yakınlaştır", factor: 2, Icon: Plus },
          { label: "Haritayı uzaklaştır", factor: 0.5, Icon: Minus },
        ].map(({ label, factor, Icon }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            onClick={() => controls.current?.zoom(factor)}
            className="flex size-11 items-center justify-center rounded-full bg-white text-secondary shadow-md outline-none transition hover:bg-slate-50 focus-visible:ring-4 focus-visible:ring-secondary/40"
          >
            <Icon className="size-5" />
          </button>
        ))}
      </div>
      {showTouchHint ? (
        <p className="pointer-events-none absolute inset-x-6 top-1/2 -translate-y-1/2 rounded-2xl bg-slate-900/85 px-4 py-3 text-center text-sm font-medium text-white">
          Haritayı kaydırmak için iki parmağınızı kullanın
        </p>
      ) : null}
    </div>
  );
}

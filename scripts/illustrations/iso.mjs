// Small isometric drawing engine for the site illustrations.
// World: x runs to the lower right, y to the lower left, z up. The viewer looks from (1, 1, 1).

const COS = Math.cos(Math.PI / 6);
export const INK = "#1B2B4B";

export const round = (n) => {
  const r = Math.round(n * 10) / 10;
  return Object.is(r, -0) ? 0 : r;
};
export const project = ([x, y, z]) => [(x - y) * COS, (x + y) / 2 - z];
export const at = (point) => project(point).map(round).join(" ");

// ---------- colour ----------
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export const mix = (a, b, t) => {
  const [p, q] = [rgb(a), rgb(b)];
  const value = (c, i) =>
    Math.round(Math.min(255, Math.max(0, c + (q[i] - c) * t)))
      .toString(16)
      .padStart(2, "0");
  return `#${p.map(value).join("")}`;
};
/** Colour of a surface by its direction: tops are light, right-hand sides are darkest. */
export const tone = (color, [x, y, z]) => {
  const light = Math.max(0.36, 0.42 + 0.24 * x + 0.39 * y + 0.58 * z);
  return light <= 1
    ? mix(color, "#24406F", (1 - light) * 0.56)
    : mix(color, "#FFFFFF", Math.min(0.4, (light - 1) * 1.6));
};

// ---------- faces ----------
const normalOf = (points) => {
  let [x, y, z] = [0, 0, 0];
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    x += (a[1] - b[1]) * (a[2] + b[2]);
    y += (a[2] - b[2]) * (a[0] + b[0]);
    z += (a[0] - b[0]) * (a[1] + b[1]);
  });
  const length = Math.hypot(x, y, z) || 1;
  return [x / length, y / length, z / length];
};
export const pathOf = (points) => `M${points.map(at).join("L")}Z`;
const fillPath = (points, color) =>
  `<path d="${pathOf(points)}" fill="${color}" stroke="${color}" stroke-width=".35" stroke-linejoin="round"/>`;

const boxOf = (points) => [
  ...[0, 1, 2].map((i) => Math.min(...points.map((p) => p[i]))),
  ...[0, 1, 2].map((i) => Math.max(...points.map((p) => p[i]))),
];
export const item = (svg, box) => ({ svg, box });
export const group = (...items) => {
  const list = items.flat().filter(Boolean);
  const boxes = list.map((i) => i.box).filter(Boolean);
  return {
    svg: list.map((i) => i.svg ?? i).join(""),
    box: [0, 1, 2, 3, 4, 5].map((i) =>
      (i < 3 ? Math.min : Math.max)(...boxes.map((b) => b[i]))
    ),
  };
};

/** The same thing at another size, standing at [x, y, z]. make() draws it at the origin. */
export const scaled = (make, [x, y, z], s) => {
  const { svg, box: b } = make();
  const [px, py] = project([x, y, z]);
  const o = [x, y, z, x, y, z];
  return item(`<g transform="translate(${round(px)} ${round(py)}) scale(${s})">${svg}</g>`, b.map((v, i) => v * s + o[i]));
};

/** Solid between two outlines with the same number of points. */
export const loft = (a, b, color, { endA, endB, only } = {}) => {
  const faces = a.map((p, i) => {
    const j = (i + 1) % a.length;
    return { points: [p, a[j], b[j], b[i]], color };
  });
  faces.push({ points: [...a].reverse(), color: endA === undefined ? color : endA });
  faces.push({ points: b, color: endB === undefined ? color : endB });
  let volume = 0;
  for (const { points } of faces)
    for (let i = 1; i < points.length - 1; i++) {
      const [p, q, r] = [points[0], points[i], points[i + 1]];
      volume +=
        p[0] * (q[1] * r[2] - q[2] * r[1]) -
        p[1] * (q[0] * r[2] - q[2] * r[0]) +
        p[2] * (q[0] * r[1] - q[1] * r[0]);
    }
  const sign = volume < 0 ? -1 : 1;
  const svg = faces
    .filter((face) => face.color)
    .map((face) => ({ ...face, normal: normalOf(face.points).map((n) => n * sign) }))
    .filter(({ normal }) => normal[0] + normal[1] + normal[2] > 0.001)
    .filter(({ normal }) => !only || only(normal))
    .map(({ points, color: fill, normal }) => fillPath(points, tone(fill, normal)))
    .join("");
  return item(svg, boxOf([...a, ...b]));
};

// ---------- outlines ----------
/** Rounded rectangle as points [u, v]. */
export const roundRect = (u, v, w, h, r = 0, steps = 4) => {
  if (!r) return [[u, v], [u + w, v], [u + w, v + h], [u, v + h]];
  const corner = (cu, cv, from) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const angle = from + (i / steps) * (Math.PI / 2);
      return [cu + r * Math.cos(angle), cv + r * Math.sin(angle)];
    });
  return [
    ...corner(u + w - r, v + h - r, 0),
    ...corner(u + r, v + h - r, Math.PI / 2),
    ...corner(u + r, v + r, Math.PI),
    ...corner(u + w - r, v + r, 1.5 * Math.PI),
  ];
};
export const circle = (u, v, r, steps = 24) =>
  Array.from({ length: steps }, (_, i) => {
    const angle = (i / steps) * 2 * Math.PI;
    return [u + r * Math.cos(angle), v + r * Math.sin(angle)];
  });

// ---------- solids ----------
/** Upright solid over a floor outline. */
export const prism = (plan, z0, z1, color, options = {}) =>
  loft(
    plan.map(([x, y]) => [x, y, z0]),
    plan.map(([x, y]) => [x, y, z1]),
    color,
    { endA: null, endB: options.top, ...options }
  );
export const box = (x, y, z, w, d, h, color, { r = 0, ...options } = {}) =>
  prism(roundRect(x, y, w, d, r), z, z + h, color, options);
export const cylinder = (x, y, z, r, h, color, options = {}) =>
  prism(circle(x, y, r), z, z + h, color, options);
/** Outline in the (x, z) plane, pulled along y. */
export const alongY = (outline, y0, y1, color, options = {}) =>
  loft(
    outline.map(([x, z]) => [x, y0, z]),
    outline.map(([x, z]) => [x, y1, z]),
    color,
    options
  );
/** Outline in the (y, z) plane, pulled along x. */
export const alongX = (outline, x0, x1, color, options = {}) =>
  loft(
    outline.map(([y, z]) => [x0, y, z]),
    outline.map(([y, z]) => [x1, y, z]),
    color,
    options
  );
/** Square bar between any two points. */
export const beam = (a, b, size, color) => {
  const d = [0, 1, 2].map((i) => b[i] - a[i]);
  const length = Math.hypot(...d);
  const axis = d.map((v) => v / length);
  const help = Math.abs(axis[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1];
  const cross = (p, q) => [
    p[1] * q[2] - p[2] * q[1],
    p[2] * q[0] - p[0] * q[2],
    p[0] * q[1] - p[1] * q[0],
  ];
  const unit = (v) => v.map((n) => n / Math.hypot(...v));
  const side = unit(cross(axis, help));
  const up = cross(side, axis);
  const s = size / 2;
  const ring = (p) =>
    [[s, s], [-s, s], [-s, -s], [s, -s]].map(([m, n]) =>
      p.map((v, i) => v + side[i] * m + up[i] * n)
    );
  return loft(ring(a), ring(b), color);
};

// ---------- drawing on faces ----------
const matrix = (u, v, origin) => {
  const [ox, oy] = project(origin);
  const [ux, uy] = project(u);
  const [vx, vy] = project(v);
  return `matrix(${[ux, uy, vx, vy].map((n) => Math.round(n * 1000) / 1000).join(" ")} ${round(ox)} ${round(oy)})`;
};
const place = (u, v) => (x, y, z, art) =>
  `<g transform="${matrix(u, v, [x, y, z])}">${art}</g>`;
/** Art on a face that looks to the lower left (+y). Origin is its top left corner. */
export const onLeft = place([1, 0, 0], [0, 0, -1]);
/** Art on a face that looks to the lower right (+x). Origin is its top left corner. */
export const onRight = place([0, -1, 0], [0, 0, -1]);
/** Art on a floor or a roof. Origin is its back corner. */
export const onTop = place([1, 0, 0], [0, 1, 0]);
export const onPlane = (u, v, origin, art) =>
  `<g transform="${matrix(u, v, origin)}">${art}</g>`;

// ---------- flat art helpers ----------
export const rect = (x, y, w, h, fill, r = 0, extra = "") =>
  `<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}"${r ? ` rx="${r}"` : ""} fill="${fill}"${extra ? ` ${extra}` : ""}/>`;
export const dot = (x, y, r, fill, extra = "") =>
  `<circle cx="${round(x)}" cy="${round(y)}" r="${r}" fill="${fill}"${extra ? ` ${extra}` : ""}/>`;
export const line = (d, color, width, extra = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${extra ? ` ${extra}` : ""}/>`;
/** Lightning bolt centred on (x, y). */
export const bolt = (x, y, size, fill) => {
  const s = size / 20;
  return `<path transform="translate(${round(x - 7.5 * s)} ${round(y - 10 * s)}) scale(${Math.round(s * 1000) / 1000})" d="M9 0 0 12h6.2L4.6 20 15 7.6H8.2z" fill="${fill}"/>`;
};
export const check = (x, y, size, color, width = 1.6) =>
  line(
    `M${round(x - size * 0.5)} ${round(y)}l${round(size * 0.36)} ${round(size * 0.36)} ${round(size * 0.64)} ${round(-size * 0.72)}`,
    color,
    width
  );

/** Smooth line through world points. */
export const curve = (points) => {
  const p = points.map(project);
  let d = `M${p[0].map(round).join(" ")}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
    const c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const c2 = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += `C${[...c1, ...c2, ...c].map(round).join(" ")}`;
  }
  return d;
};
export const straight = (points) => `M${points.map(at).join("L")}`;
export const cable = (points, color, width = 2, { smooth = true, glow } = {}) => {
  const d = (smooth ? curve : straight)(points);
  const svg =
    (glow ? line(d, glow, width * 2.6, 'opacity=".25"') : "") +
    line(d, mix(color, INK, 0.35), width) +
    line(d, mix(color, "#FFFFFF", 0.12), width * 0.55);
  return item(svg, boxOf(points));
};

// ---------- shadows ----------
const hull = (points) => {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => {
    const out = [];
    for (const p of list) {
      while (out.length > 1) {
        const [a, b] = out.slice(-2);
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        out.pop();
      }
      out.push(p);
    }
    return out.slice(0, -1);
  };
  return [...half(sorted), ...half([...sorted].reverse())];
};
/** Shadow on a level surface. Light comes from the left front. */
export const shadow = (x, y, w, d, h, { z = 0, strength = 0.13, r = 0, clip } = {}) => {
  const base = roundRect(x, y, w, d, r);
  const cast = base.map(([a, b]) => [a + h * 0.34, b - h * 0.42]);
  let points = hull([...base, ...cast]);
  if (clip)
    points = points.map(([a, b]) => [
      Math.min(clip[2], Math.max(clip[0], a)),
      Math.min(clip[3], Math.max(clip[1], b)),
    ]);
  return `<path d="${pathOf(points.map(([a, b]) => [a, b, z]))}" fill="${INK}" opacity="${strength}"/>`;
};

// ---------- scene ----------
const screenBox = (b) => {
  const corners = [];
  for (const x of [b[0], b[3]])
    for (const y of [b[1], b[4]]) for (const z of [b[2], b[5]]) corners.push(project([x, y, z]));
  const [xs, ys] = [corners.map((c) => c[0]), corners.map((c) => c[1])];
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};
/** -1: a is behind b, 1: a is in front of b, 0: no order needed. */
const compare = (a, b) => {
  const [s, t] = [a.screen, b.screen];
  if (s[2] <= t[0] || t[2] <= s[0] || s[3] <= t[1] || t[3] <= s[1]) return 0;
  const signs = [];
  for (let i = 0; i < 3; i++) {
    if (a.box[i + 3] <= b.box[i] + 0.01) signs.push(-1);
    else if (b.box[i + 3] <= a.box[i] + 0.01) signs.push(1);
  }
  if (signs.length) return signs.every((v) => v === signs[0]) ? signs[0] : 0;
  const depth = (v) => v.box.reduce((sum, n) => sum + n, 0);
  return depth(a) <= depth(b) ? -1 : 1;
};

export class Scene {
  floor = [];
  items = [];
  front = [];

  ground(...svg) {
    this.floor.push(...svg.flat());
    return this;
  }
  add(...items) {
    this.items.push(...items.flat().filter(Boolean));
    return this;
  }
  over(...svg) {
    this.front.push(...svg.flat().map((s) => s.svg ?? s));
    return this;
  }

  sorted() {
    const list = this.items.map((i) => ({ ...i, screen: screenBox(i.box), after: [], need: 0 }));
    for (let i = 0; i < list.length; i++)
      for (let j = i + 1; j < list.length; j++) {
        const order = compare(list[i], list[j]);
        if (!order) continue;
        const [first, second] = order < 0 ? [list[i], list[j]] : [list[j], list[i]];
        first.after.push(second);
        second.need++;
      }
    const depth = (v) => v.box[0] + v.box[1] + v.box[2] + v.box[3] + v.box[4] + v.box[5];
    const open = new Set(list);
    const out = [];
    while (open.size) {
      const ready = [...open].filter((v) => v.need <= 0);
      // A cycle means two parts pass through each other: take the farthest one.
      const next = (ready.length ? ready : [...open]).sort((a, b) => depth(a) - depth(b))[0];
      open.delete(next);
      next.after.forEach((v) => v.need--);
      out.push(next.svg);
    }
    return out;
  }

  /** view: [left, top, width, height] in drawing units. */
  render({ view, width, height, background = "", defs = "" }) {
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${view.map(round).join(" ")}">` +
      (defs ? `<defs>${defs}</defs>` : "") +
      background +
      this.floor.join("") +
      this.sorted().join("") +
      this.front.join("") +
      "</svg>\n"
    );
  }
}

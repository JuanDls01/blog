/**
 * Small isometric kit. World units are centimetres: x runs along the desk to
 * the right, y comes towards the viewer, z goes up. Light falls from the
 * upper left, so tops are lightest, fronts (+y) mid and right sides (+x) dark.
 */
export type Point = [number, number];
type Range = [number, number];
type Vec3 = [number, number, number];
export type Material = { top: string; front: string; side: string; rim?: string };

const COS30 = Math.sqrt(3) / 2;
const round = (n: number) => Math.round(n * 100) / 100;

export function project(x: number, y: number, z: number): Point {
  return [round((x - y) * COS30), round((x + y) / 2 - z)];
}

export function path(points: Point[], closed = true) {
  return `M${points.map((p) => p.join(" ")).join("L")}${closed ? "Z" : ""}`;
}

/** SVG transforms that lay flat 2D drawings on a plane of the scene. */
export function onTopPlane(x: number, y: number, z: number) {
  const [e, f] = project(x, y, z);
  return `matrix(${round(COS30 * 1000) / 1000} .5 ${-round(COS30 * 1000) / 1000} .5 ${e} ${f})`;
}
export function onFrontPlane(x: number, y: number, z: number) {
  const [e, f] = project(x, y, z);
  return `matrix(${round(COS30 * 1000) / 1000} .5 0 1 ${e} ${f})`;
}

/** Mix of two hex colours; t = 0 gives the first one. */
export function mix(a: string, b: string, t: number) {
  const channel = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  const amount = Math.min(1, Math.max(0, t));
  return `#${[0, 1, 2]
    .map((i) =>
      Math.round(channel(a, i) + (channel(b, i) - channel(a, i)) * amount)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

function roundedRect([a0, a1]: Range, [b0, b1]: Range, radius: number): Point[] {
  if (radius <= 0) return [[a0, b0], [a1, b0], [a1, b1], [a0, b1]];
  const corners: Vec3[] = [
    [a0 + radius, b0 + radius, 180],
    [a1 - radius, b0 + radius, 270],
    [a1 - radius, b1 - radius, 0],
    [a0 + radius, b1 - radius, 90],
  ];
  return corners.flatMap(([ca, cb, start]) =>
    Array.from({ length: 10 }, (_, i): Point => {
      const angle = ((start + i * 10) * Math.PI) / 180;
      return [ca + radius * Math.cos(angle), cb + radius * Math.sin(angle)];
    }),
  );
}

export function convexHull(points: Point[]): Point[] {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (input: Point[]) => {
    const out: Point[] = [];
    for (const p of input) {
      while (out.length > 1) {
        const [a, b] = out.slice(-2);
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        out.pop();
      }
      out.push(p);
    }
    return out.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.reverse())];
}

export type BoxShape = { x: Range; y: Range; z: Range; r?: number };

/** Silhouette of an upright box. */
export function boxHull({ x, y, z, r = 0 }: BoxShape) {
  return convexHull(roundedRect(x, y, r).flatMap(([px, py]) => [project(px, py, z[0]), project(px, py, z[1])]));
}

/** Silhouette of a `Bar`. */
export function barHull({ x, y, z, r = 0 }: BoxShape) {
  return convexHull(roundedRect(y, z, r).flatMap(([py, pz]) => [project(x[0], py, pz), project(x[1], py, pz)]));
}

/** Rounded rectangle lying on a horizontal plane. */
export function flat(x: Range, y: Range, z: number, r = 0) {
  return path(roundedRect(x, y, r).map(([px, py]) => project(px, py, z)));
}

/** Upright box with rounded vertical edges and a lit front rim. */
export function Box({ x, y, z, r = 0, material, topFill }: BoxShape & { material: Material; topFill?: string }) {
  const footprint = roundedRect(x, y, r);
  const visible = footprint.flatMap((a, i) => {
    const b = footprint[(i + 1) % footprint.length];
    const nx = b[1] - a[1];
    const ny = a[0] - b[0];
    if (nx + ny <= 0.001) return [];
    return [{ a, b, turn: Math.max(0, nx) / (Math.max(0, nx) + Math.max(0, ny)) }];
  });

  return (
    <>
      {visible.map(({ a, b, turn }, i) => {
        const fill = mix(material.front, material.side, turn);
        const d = path([project(...a, z[1]), project(...b, z[1]), project(...b, z[0]), project(...a, z[0])]);
        return <path key={i} d={d} fill={fill} stroke={fill} strokeWidth={0.12} />;
      })}
      <path d={path(footprint.map(([px, py]) => project(px, py, z[1])))} fill={topFill ?? material.top} />
      {material.rim &&
        visible.map(({ a, b }, i) => (
          <path
            key={`rim-${i}`}
            d={path([project(...a, z[1]), project(...b, z[1])], false)}
            stroke={material.rim}
            strokeWidth={0.22}
            strokeLinecap="round"
          />
        ))}
    </>
  );
}

type DomeShape = BoxShape & { inset: number };

const DOME_SLICES = 18;

function domeSlices({ x, y, z, r = 0, inset }: DomeShape) {
  return Array.from({ length: DOME_SLICES + 1 }, (_, i) => {
    const t = i / DOME_SLICES;
    const shrink = inset * (1 - Math.sqrt(1 - (t * 0.98) ** 2));
    const outline = roundedRect(
      [x[0] + shrink, x[1] - shrink],
      [y[0] + shrink, y[1] - shrink],
      Math.max(0.1, r - shrink),
    );
    return { t, points: outline.map(([px, py]) => project(px, py, z[0] + (z[1] - z[0]) * t)) };
  });
}

/** Domed solid: stacked slices that shrink towards the top. */
export function Dome({ material, ...shape }: DomeShape & { material: Material }) {
  return (
    <>
      {domeSlices(shape).map(({ t, points }) => (
        <path key={t} d={path(points)} fill={mix(material.side, material.top, t ** 1.4)} />
      ))}
    </>
  );
}

/** Silhouette of a `Dome`. */
export function domeHull(shape: DomeShape) {
  return convexHull(domeSlices(shape).flatMap(({ points }) => points));
}

/** Horizontal bar with a rounded profile, running along x. */
export function Bar({ x, y, z, r = 0, material }: BoxShape & { material: Material }) {
  const profile = roundedRect(y, z, r);
  return (
    <>
      {profile.map((a, i) => {
        const b = profile[(i + 1) % profile.length];
        const ny = b[1] - a[1];
        const nz = a[0] - b[0];
        if (ny + nz <= 0.001) return null;
        const fill = mix(material.front, material.top, Math.max(0, nz) / (Math.max(0, ny) + Math.max(0, nz)));
        const d = path([project(x[0], ...a), project(x[1], ...a), project(x[1], ...b), project(x[0], ...b)]);
        return <path key={i} d={d} fill={fill} stroke={fill} strokeWidth={0.12} />;
      })}
      <path d={path(profile.map(([py, pz]) => project(x[1], py, pz)))} fill={material.side} />
    </>
  );
}

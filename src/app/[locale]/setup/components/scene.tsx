import { FaApple } from "react-icons/fa6";
import type { SetupKey } from "@/lib/setup";
import {
  Bar,
  Box,
  Dome,
  barHull,
  boxHull,
  convexHull,
  domeHull,
  flat,
  mix,
  onFrontPlane,
  onTopPlane,
  path,
  project,
  type BoxShape,
  type Material,
  type Point,
} from "./isometric";

export type Part = {
  key: SetupKey;
  art: React.ReactNode;
  /** Path around the whole part: hit area, focus outline and dimming */
  silhouette: string;
  /** Where the card opens, in scene coordinates */
  card: { at: Point; side: "top" | "right" | "bottom" | "left" };
};

export const VIEW = { x: -58, y: -92, width: 168, height: 174 };

/** Height of the desk surface */
const Z = 56;

const MAPLE: Material = { top: "#c4a37c", front: "#96764f", side: "#76593a", rim: "#dcc09c" };
const WHITE_STEEL: Material = { top: "#d6d5d0", front: "#b3b2ad", side: "#84837e", rim: "#ecebe6" };
const BLACK: Material = { top: "#3d3d3b", front: "#2a2a28", side: "#1b1b1a", rim: "#6a6a66" };
const GRAPHITE: Material = { top: "#474745", front: "#323230", side: "#222221", rim: "#7a7a75" };
const LEATHER: Material = { top: "#262625", front: "#191918", side: "#131312", rim: "#474744" };
const SILVER: Material = { top: "#d9d9d6", front: "#a9a9a6", side: "#80807d", rim: "#f4f4f1" };
const PORCELAIN: Material = { top: "#fbfbf9", front: "#cfcfcb", side: "#a3a39f" };

// Real sizes in cm, so everything keeps its proportions
const TOP: BoxShape = { x: [0, 120], y: [0, 60], z: [Z - 2.5, Z], r: 4 };
const SCREEN: BoxShape = { x: [40, 101], y: [13, 15.5], z: [Z + 9, Z + 45.5], r: 0.5 };
const CAMERA: BoxShape = { x: [64.5, 76.5], y: [12, 16.4], z: [Z + 47, Z + 51.4], r: 2 };
const MINI: BoxShape = { x: [104, 116.7], y: [4, 16.7], z: [Z + 0.4, Z + 5.2], r: 3 };
const PAD: BoxShape = { x: [28, 108], y: [17.5, 57.5], z: [Z, Z + 0.4], r: 2.5 };
const KEYBOARD: BoxShape = { x: [50, 79.6], y: [29, 42.2], z: [Z + 0.4, Z + 1.7], r: 1.5 };
const MOUSE = { x: [87, 94.4], y: [30, 41.5], z: [Z + 0.4, Z + 4.4], r: 3.6, inset: 2.9 } satisfies BoxShape & { inset: number };
const PODS = { x: [9, 15.4], y: [38, 42.8], z: [Z, Z + 2.3], r: 2.3, inset: 1.3 } satisfies BoxShape & { inset: number };

/* ---------- Desk ---------- */

const grain = Array.from({ length: 22 }, (_, i) => {
  const y = 1.8 + i * 2.65 + Math.sin(i * 5.3) * 0.8;
  const points = Array.from({ length: 13 }, (_, j) => {
    const x = j * 10;
    return project(x, y + Math.sin(j * 0.7 + i * 1.9) * 0.45, Z);
  });
  return { d: path(points, false), opacity: 0.1 + (Math.sin(i * 12.9) + 1) * 0.09 };
});

const shadow = (shape: BoxShape, dx: number, dy: number, grow = 0) =>
  flat([shape.x[0] + dx - grow, shape.x[1] + dx + grow], [shape.y[0] + dy - grow, shape.y[1] + dy + grow], Z, shape.r);

const leg = (x: number): BoxShape[] => [
  { x: [x - 3.2, x + 3.2], y: [3, 57], z: [0.8, 3.4], r: 1.4 },
  { x: [x - 3.4, x + 3.4], y: [26, 33], z: [3.4, 31], r: 0.7 },
  { x: [x - 2.6, x + 2.6], y: [26.8, 32.2], z: [31, Z - 2.5], r: 0.5 },
];
const frame: BoxShape[] = [...leg(16), { x: [19, 101], y: [27, 32], z: [Z - 7.5, Z - 2.5] }, ...leg(104)];

const desk = (
  <>
    <defs>
      <linearGradient id="setup-maple" gradientUnits="userSpaceOnUse" x1={-52} y1={-26} x2={104} y2={4}>
        <stop offset="0" stopColor="#d2b28b" />
        <stop offset="1" stopColor="#b08d65" />
      </linearGradient>
      <filter id="setup-blur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.3" />
      </filter>
      <filter id="setup-blur-wide" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
      <clipPath id="setup-top">
        <path d={flat(TOP.x, TOP.y, Z, TOP.r)} />
      </clipPath>
    </defs>
    {frame.map((shape, i) => (
      <Box key={i} {...shape} material={WHITE_STEEL} />
    ))}
    <Box {...TOP} material={MAPLE} topFill="url(#setup-maple)" />
    <g clipPath="url(#setup-top)">
      <g stroke="#7d5c38" strokeWidth={0.3} fill="none">
        {grain.map(({ d, opacity }) => (
          <path key={d} d={d} strokeOpacity={opacity} />
        ))}
      </g>
      <path d={flat([42, 104], [5, 13], Z, 3)} filter="url(#setup-blur-wide)" fill="#2a1a0b" fillOpacity={0.4} />
      <g filter="url(#setup-blur)" fill="#2a1a0b" fillOpacity={0.42}>
        <path d={shadow(PAD, 0.8, 0.4, 0.4)} />
        <path d={shadow(MINI, 1.6, 0.6, 0.6)} />
        <path d={shadow(PODS, 1, 0.4, 0.3)} />
        <path d={flat([18, 32], [2, 13], Z, 2)} />
      </g>
    </g>
  </>
);

/* ---------- Monitor arm ---------- */

const base: BoxShape = { x: [18, 29], y: [2.5, 11.5], z: [Z, Z + 2], r: 1.6 };
const pole: BoxShape = { x: [21.4, 25.6], y: [4.9, 9.1], z: [Z + 2, Z + 19], r: 2.05 };
const elbow = project(14, 5, Z + 26);
const joint = project(23.5, 7, Z + 20);
const head = project(50, 11, Z + 33);

function Segment({ from, to, width }: { from: Point; to: Point; width: number }) {
  const line = path([from, to], false);
  return (
    <g fill="none" strokeLinecap="round">
      <path d={line} stroke={BLACK.side} strokeWidth={width} />
      <path d={line} stroke={BLACK.front} strokeWidth={width * 0.78} transform={`translate(0 ${-width * 0.08})`} />
      <path d={line} stroke={BLACK.top} strokeWidth={width * 0.4} transform={`translate(0 ${-width * 0.2})`} />
      <path d={line} stroke="#6a6a66" strokeWidth={0.2} transform={`translate(0 ${-width * 0.38})`} />
    </g>
  );
}

const capsule = (from: Point, to: Point, width: number): Point[] => {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const cap = (center: Point, start: number) =>
    Array.from({ length: 9 }, (_, i): Point => {
      const a = angle + start + (i * Math.PI) / 8;
      return [center[0] + (Math.cos(a) * width) / 2, center[1] + (Math.sin(a) * width) / 2];
    });
  return convexHull([...cap(from, Math.PI / 2), ...cap(to, -Math.PI / 2)]);
};

const arm = (
  <>
    <Box {...base} material={BLACK} />
    <Box {...pole} material={BLACK} />
    <Segment from={joint} to={elbow} width={4.4} />
    <Segment from={elbow} to={head} width={5} />
    <circle cx={elbow[0]} cy={elbow[1] - 0.4} r={1.3} fill={BLACK.side} stroke="#6a6a66" strokeWidth={0.2} />
  </>
);

/* ---------- Monitor ---------- */

const screenWidth = 59.6;
const screenHeight = 33.6;

const monitor = (
  <>
    <defs>
      <clipPath id="setup-screen">
        <rect width={screenWidth} height={screenHeight} rx={0.3} />
      </clipPath>
      <linearGradient id="setup-glare" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity={0.16} />
        <stop offset="0.45" stopColor="#fff" stopOpacity={0} />
      </linearGradient>
    </defs>
    <Box {...SCREEN} material={BLACK} />
    <g transform={onFrontPlane(SCREEN.x[0] + 0.7, SCREEN.y[1], SCREEN.z[1] - 0.7)}>
      <g clipPath="url(#setup-screen)">
        <image href="/home/clouds.webp" width={screenWidth} height={screenHeight} preserveAspectRatio="xMidYMid slice" />
        <rect width={screenWidth} height={screenHeight} fill="#111110" fillOpacity={0.12} />
        {/* This site, open in a window */}
        <rect x={13} y={5} width={33.6} height={22} rx={1} fill="#111110" />
        <g fill="#4a4a46">
          <circle cx={14.8} cy={6.7} r={0.45} />
          <circle cx={16.2} cy={6.7} r={0.45} />
          <circle cx={17.6} cy={6.7} r={0.45} />
        </g>
        <circle cx={18.6} cy={11.2} r={1.6} fill="#f3c9a0" />
        <rect x={21.2} y={10} width={9} height={0.9} rx={0.45} fill="#ededea" />
        <rect x={21.2} y={11.8} width={14} height={0.7} rx={0.35} fill="#63635e" />
        <path d="M17.6 15.4V23.4M17.6 17.6h1.6M17.6 20.5h1.6M17.6 23.4h1.6" stroke="#3a3a37" strokeWidth={0.25} fill="none" />
        <rect x={17} y={14.6} width={6} height={0.8} rx={0.4} fill="#ededea" />
        <rect x={20} y={17.2} width={13} height={0.8} rx={0.4} fill="#9c9c97" />
        <rect x={39.4} y={17.2} width={3} height={0.8} rx={0.4} fill="#f3c9a0" />
        <rect x={20} y={20.1} width={10} height={0.8} rx={0.4} fill="#9c9c97" />
        <rect x={20} y={23} width={11.5} height={0.8} rx={0.4} fill="#9c9c97" />
        <rect x={20.8} y={30} width={18} height={2.4} rx={0.9} fill="#fdfdfc" fillOpacity={0.45} />
        <rect width={screenWidth} height={screenHeight} fill="url(#setup-glare)" />
      </g>
    </g>
  </>
);

/* ---------- Webcam ---------- */

const mount: BoxShape = { x: [67.5, 73.5], y: [12.4, 16.2], z: [Z + 45, Z + 47] };

const camera = (
  <>
    <Box {...mount} material={BLACK} />
    <Bar {...CAMERA} material={GRAPHITE} />
    <g transform={onFrontPlane(70.5, CAMERA.y[1], Z + 49.2)}>
      <circle r={1.6} fill="#0c0c0b" />
      <circle r={1.05} fill="#1d2a30" />
      <circle r={0.5} fill="#07090a" />
      <circle cx={-0.45} cy={-0.45} r={0.24} fill="#fff" fillOpacity={0.85} />
    </g>
  </>
);

/* ---------- Mac mini ---------- */

const foot: BoxShape = { x: [106, 114.7], y: [6, 14.7], z: [Z, Z + 0.4], r: 2.4 };

const computer = (
  <>
    <Box {...foot} material={BLACK} />
    <Box {...MINI} material={SILVER} />
    <g transform={onTopPlane(110.35, 10.35, MINI.z[1])} color="#8d8d89">
      <FaApple x={-2.4} y={-2.4} size={4.8} />
    </g>
    <g transform={onFrontPlane(MINI.x[0], MINI.y[1], MINI.z[1])} fill="#3b3b39">
      <rect x={3.4} y={1.7} width={0.65} height={1.7} rx={0.32} />
      <rect x={5.1} y={1.7} width={0.65} height={1.7} rx={0.32} />
      <circle cx={8.9} cy={2.5} r={0.22} fill="#fff" />
    </g>
  </>
);

/* ---------- Pad ---------- */

const pad = (
  <>
    <Box {...PAD} material={LEATHER} />
    <path
      d={flat([PAD.x[0] + 0.9, PAD.x[1] - 0.9], [PAD.y[0] + 0.9, PAD.y[1] - 0.9], PAD.z[1], 1.8)}
      fill="none"
      stroke="#40403d"
      strokeWidth={0.16}
      strokeDasharray="0.7 0.45"
    />
    <g filter="url(#setup-blur)" fill="#000" fillOpacity={0.55}>
      <path d={shadow(KEYBOARD, 0.9, 0.3, 0.3)} />
      <path d={shadow(MOUSE, 1.1, 0.3, 0.3)} />
    </g>
  </>
);

/* ---------- Keyboard ---------- */

/** Key widths per row, in key units; every row spans the same width. */
const ROWS = [
  Array<number>(14).fill(1),
  [...Array<number>(12).fill(1), 2],
  [1.5, ...Array<number>(11).fill(1), 1.5],
  [1.8, ...Array<number>(10).fill(1), 2.2],
  [1.3, ...Array<number>(10).fill(1), 2.7],
  [1, 1, 1.2, 5.6, 1.2, 1, 1, 1, 1],
];

const keys = ROWS.flatMap((row, rowIndex) => {
  const width = KEYBOARD.x[1] - KEYBOARD.x[0] - 1.6;
  const unit = width / row.reduce((sum, w) => sum + w, 0);
  const rowHeight = (KEYBOARD.y[1] - KEYBOARD.y[0] - 1.6) / ROWS.length;
  const y = KEYBOARD.y[0] + 0.8 + rowIndex * rowHeight;
  let x = KEYBOARD.x[0] + 0.8;
  return row.map((w) => {
    const key = { x: [x + 0.14, x + w * unit - 0.14] as [number, number], y: [y + 0.14, y + rowHeight - 0.14] as [number, number] };
    x += w * unit;
    return key;
  });
});
const keyTop = KEYBOARD.z[1] + 0.35;

const keyboard = (
  <>
    <Box {...KEYBOARD} material={GRAPHITE} topFill="#2b2b29" />
    <path d={keys.map((key) => flat(key.x, key.y, KEYBOARD.z[1], 0.3)).join("")} fill="#121211" />
    <path d={keys.map((key) => flat(key.x, key.y, keyTop, 0.3)).join("")} fill="#4c4c49" />
    <path
      d={keys
        .map((key) => path([project(key.x[0] + 0.3, key.y[1], keyTop), project(key.x[1] - 0.3, key.y[1], keyTop)], false))
        .join("")}
      stroke="#73736e"
      strokeWidth={0.12}
    />
  </>
);

/* ---------- Mouse ---------- */

const mouse = (
  <>
    <Dome {...MOUSE} material={{ top: "#51514e", front: "#333331", side: "#171716" }} />
    <path
      d={path([project(90.7, 32.9, MOUSE.z[1]), project(90.7, 35.6, MOUSE.z[1])], false)}
      stroke="#1a1a19"
      strokeWidth={1.1}
      strokeLinecap="round"
    />
    <path
      d={path([project(90.7, 33.4, MOUSE.z[1] + 0.2), project(90.7, 35, MOUSE.z[1] + 0.2)], false)}
      stroke="#8a8a85"
      strokeWidth={0.55}
      strokeLinecap="round"
    />
    {[0, 1, 2].map((i) => {
      const [cx, cy] = project(89.9 + i * 0.8, 37.2, MOUSE.z[1]);
      return <circle key={i} cx={cx} cy={cy} r={0.17} fill="#ededea" fillOpacity={i === 0 ? 1 : 0.45} />;
    })}
  </>
);

/* ---------- AirPods ---------- */

const earbuds = (
  <>
    <Dome {...PODS} material={{ ...PORCELAIN, side: "#aaaaa6" }} />
    <path
      d={path([project(PODS.x[0] + 1.6, PODS.y[1] - 0.1, Z + 1.25), project(PODS.x[1] - 1.8, PODS.y[1] - 0.1, Z + 1.25)], false)}
      stroke={mix("#aaaaa6", "#000000", 0.25)}
      strokeWidth={0.16}
      strokeLinecap="round"
    />
  </>
);

/** One path for several hulls; they share a winding, so overlaps stay filled. */
const outline = (...hulls: Point[][]) => hulls.map((hull) => path(hull)).join("");

/**
 * Middle of a hull's upper edge. The card rests right on it, so the pointer
 * goes from the part to its card without crossing a neighbour.
 */
const above = (hull: Point[]): Point => {
  const xs = hull.map((p) => p[0]);
  const x = (Math.min(...xs) + Math.max(...xs)) / 2;
  const crossings = hull.flatMap((a, i) => {
    const b = hull[(i + 1) % hull.length];
    if (a[0] === b[0] || x < Math.min(a[0], b[0]) || x > Math.max(a[0], b[0])) return [];
    return [a[1] + ((x - a[0]) / (b[0] - a[0])) * (b[1] - a[1])];
  });
  return [x, Math.min(...crossings)];
};

/** Painted in this order, back to front. */
export const parts: Part[] = [
  {
    key: "desk",
    art: desk,
    silhouette: outline(...frame.map(boxHull), boxHull(TOP)),
    card: { at: project(52, 60, Z - 2), side: "bottom" },
  },
  {
    key: "arm",
    art: arm,
    silhouette: outline(boxHull(base), boxHull(pole), capsule(joint, elbow, 4.4), capsule(elbow, head, 5)),
    card: { at: [elbow[0] - 2.5, elbow[1] - 4], side: "left" },
  },
  {
    key: "monitor",
    art: monitor,
    silhouette: outline(boxHull(SCREEN)),
    card: { at: [project(98, 14, 0)[0], -80], side: "right" },
  },
  {
    key: "camera",
    art: camera,
    silhouette: outline(boxHull(mount), barHull(CAMERA)),
    card: { at: above(barHull(CAMERA)), side: "top" },
  },
  {
    key: "computer",
    art: computer,
    silhouette: outline(boxHull(foot), boxHull(MINI)),
    card: { at: above(boxHull(MINI)), side: "top" },
  },
  { key: "pad", art: pad, silhouette: outline(boxHull(PAD)), card: { at: above(boxHull(PAD)), side: "top" } },
  { key: "earbuds", art: earbuds, silhouette: outline(domeHull(PODS)), card: { at: above(domeHull(PODS)), side: "top" } },
  {
    key: "keyboard",
    art: keyboard,
    silhouette: outline(boxHull(KEYBOARD)),
    card: { at: above(boxHull(KEYBOARD)), side: "top" },
  },
  { key: "mouse", art: mouse, silhouette: outline(domeHull(MOUSE)), card: { at: above(domeHull(MOUSE)), side: "top" } },
];

/*
 * Original pixel-glyph artwork. A small grid is sampled into four levels and each
 * level is one path filled with a repeating mark, so the SVG stays light.
 */
import { useId } from "react";

export type Shape = "rise" | "ring" | "bloom" | "funnel" | "tiles" | "wave";
export type Palette = "warm" | "mono" | "lilac" | "sage" | "orange";

const palettes: Record<Palette, { bg: string; fill: [string, string, string]; mark: [string, string, string, string] }> = {
  warm: { bg: "#fd7140", fill: ["#fd7140", "#fd8a62", "#cfaafe"], mark: ["#cfaafe", "#cfaafe", "#fd7140", "#e8d6ff"] },
  orange: { bg: "#fd7140", fill: ["#fd7140", "#fd7140", "#ff8d63"], mark: ["#ff9a74", "#cfaafe", "#e6d3ff", "#ffffff"] },
  lilac: { bg: "#cfaafe", fill: ["#cfaafe", "#dcc2ff", "#fd7140"], mark: ["#e4d1ff", "#fd7140", "#cfaafe", "#ffd1c0"] },
  sage: { bg: "#d2ddd3", fill: ["#d2ddd3", "#c0cec2", "#0d0d0d"], mark: ["#aebfb1", "#0d0d0d", "#fd7140", "#ffffff"] },
  mono: { bg: "#0d0d0d", fill: ["#0d0d0d", "#2a2a2a", "#6f6f6f"], mark: ["#4a4a4a", "#8a8a8a", "#f4f4f4", "#ffffff"] },
};

const COLS = 96;
const clamp = (n: number) => Math.max(0, Math.min(3, Math.round(n)));

/** Level 0..3 for a cell. x and y are cell positions; rows is the grid height. */
function level(shape: Shape, x: number, y: number, rows: number) {
  const u = x / COLS;
  const v = y / rows;
  const n = Math.sin(x * 0.37 + y * 0.21) * Math.cos(y * 0.43 - x * 0.11);
  switch (shape) {
    case "rise": {
      const step = Math.floor(u * 8);
      const top = 0.86 - step * 0.108 + n * 0.035;
      if (v > top + 0.22) return 3;
      if (v > top) return 2;
      return v > top - 0.14 ? 1 : 0;
    }
    case "ring": {
      const d = Math.hypot((x - COLS * 0.5) * 1, y - rows * 0.5) / (rows * 0.5);
      if (d < 0.22) return 3;
      if (d > 0.5 && d < 0.84) return 2;
      return d < 1.1 + n * 0.1 ? 1 : 0;
    }
    case "bloom": {
      const f =
        Math.sin(u * 9 + Math.sin(v * 5) * 1.6) + Math.cos(v * 7 - u * 3) + Math.sin((u + v) * 11) * 0.6 + n * 0.35;
      return clamp(f + 1.2);
    }
    case "funnel": {
      const half = v < 0.55 ? 0.42 - v * 0.62 : 0.075;
      const d = Math.abs(u - 0.5);
      if (v > 0.1 && v < 0.9 && d < half) return d < half * 0.55 ? 3 : 2;
      return d < half + 0.12 + n * 0.05 ? 1 : 0;
    }
    case "tiles": {
      const bx = Math.floor(u * 6);
      const by = Math.floor(v * 3);
      const inside = (u * 6) % 1 > 0.14 && (v * 3) % 1 > 0.18;
      return inside ? clamp(((bx * 7 + by * 5) % 4) + n * 0.6) : 0;
    }
    case "wave": {
      const c = 0.55 + Math.sin(u * 7) * 0.2 + Math.sin(u * 17) * 0.05;
      const d = v - c;
      if (d > 0.18) return 2;
      if (d > 0) return 3;
      return d > -0.2 + n * 0.08 ? 1 : 0;
    }
  }
}

const S = 12;

export default function Glyph({
  shape,
  palette = "warm",
  rows = 32,
  className = "",
}: {
  shape: Shape;
  palette?: Palette;
  rows?: number;
  className?: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const p = palettes[palette];
  const paths = ["", "", "", ""];
  for (let y = 0; y < rows; y++) {
    let start = 0;
    let cur = level(shape, 0, y, rows);
    for (let x = 1; x <= COLS; x++) {
      const next = x < COLS ? level(shape, x, y, rows) : -1;
      if (next !== cur) {
        paths[cur] += `M${start * S} ${y * S}h${(x - start) * S}v${S}h${-(x - start) * S}z`;
        start = x;
        cur = next;
      }
    }
  }
  const marks = [
    "M5 6h2M6 5v2",
    "M3.5 3.5l5 5M8.5 3.5l-5 5",
    "M2 6h8M6 2v8",
    "M4 1v10M8 1v10M1 4h10M1 8h10",
  ];
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${COLS * S} ${rows * S}`}
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      style={{ background: p.bg }}
    >
      <defs>
        {marks.map((d, i) => (
          <pattern key={i} id={`${id}-${i}`} width={S} height={S} patternUnits="userSpaceOnUse">
            {i > 0 && <rect width={S} height={S} fill={p.fill[i - 1]} />}
            <path d={d} stroke={p.mark[i]} strokeWidth={i === 3 ? 1.6 : 1.8} fill="none" />
          </pattern>
        ))}
      </defs>
      {paths.map((d, i) => d && <path key={i} d={d} fill={`url(#${id}-${i})`} />)}
    </svg>
  );
}

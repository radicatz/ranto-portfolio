"use client";

import { useRef, useState } from "react";
import type { Section } from "@/content/case-studies/types";
import { PlayToggle } from "./PlayToggle";
import { useOnScreen } from "./useOnScreen";

// The logo construction from the Bayern After Effects render, rebuilt in SVG so it stays sharp at any
// width: the diamond grid draws in, then the guide circles and axes, then the red outline; the mark
// fills and the guides wipe away from the top. One cycle is 6 s (keyframes `bm-*` in globals.css).
// It starts when it first comes into view, holds while off screen or paused, and shows the finished
// mark for visitors who prefer reduced motion.

type Construction = Extract<Section, { kind: "construction" }>;

// The frame around the mark, 16:9 like the original render (the mark a little smaller, so the square
// middle that narrow screens see still has room around it).
const FRAME_W = 2.4;
const FRAME_H = 1.35;

/** A line's part inside a rectangle (Liang–Barsky), or null. */
function clip(px: number, py: number, dx: number, dy: number, x0: number, y0: number, x1: number, y1: number) {
  let t0 = -Infinity;
  let t1 = Infinity;
  for (const [p, q] of [
    [-dx, px - x0],
    [dx, x1 - px],
    [-dy, py - y0],
    [dy, y1 - py],
  ]) {
    if (p === 0) {
      if (q < 0) return null;
      continue;
    }
    const t = q / p;
    if (p < 0) t0 = Math.max(t0, t);
    else t1 = Math.min(t1, t);
  }
  return t0 < t1 ? [px + t0 * dx, py + t0 * dy, px + t1 * dx, py + t1 * dy] : null;
}

const r = (n: number) => Math.round(n * 100) / 100;

export function Construction({ section }: { section: Construction }) {
  const { mark, grid, circles, axes, label } = section;
  const root = useRef<HTMLDivElement>(null);
  const { visible, reduced } = useOnScreen(root, 0.1);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);

  // Starts the first time it comes into view (state adjusted while rendering, not in an effect).
  if (visible && !started) setStarted(true);

  const c = mark.size / 2;
  const w = mark.size * FRAME_W;
  const h = mark.size * FRAME_H;
  const x0 = c - w / 2;
  const y0 = c - h / 2;
  const x1 = x0 + w;
  const y1 = y0 + h;

  // Grid lines, each family staggered left to right; the second family starts a little later.
  const lines: { d: string; delay: number }[] = [];
  grid.families.forEach(({ angle, offset }, f) => {
    const a = (angle * Math.PI) / 180;
    const [dx, dy] = [Math.cos(a), Math.sin(a)];
    const [nx, ny] = [dy, -dx];
    const reach = [x0 * nx + y0 * ny, x1 * nx + y0 * ny, x0 * nx + y1 * ny, x1 * nx + y1 * ny];
    const lo = Math.ceil((Math.min(...reach) - offset) / grid.spacing);
    const hi = Math.floor((Math.max(...reach) - offset) / grid.spacing);
    for (let k = lo; k <= hi; k++) {
      const dist = offset + k * grid.spacing;
      const seg = clip(dist * nx, dist * ny, dx, dy, x0, y0, x1, y1);
      if (!seg) continue;
      const mid = (seg[0] + seg[2]) / 2;
      lines.push({ d: `M${r(seg[0])} ${r(seg[1])}L${r(seg[2])} ${r(seg[3])}`, delay: f * 0.25 + ((mid - x0) / w) * 0.4 });
    }
  });

  const running = started && visible && !paused;
  const state = reduced ? "still" : started ? "run" : "idle";

  return (
    <div ref={root} className="relative">
      <svg
        viewBox={`${r(x0)} ${r(y0)} ${r(w)} ${r(h)}`}
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={label}
        data-state={state}
        data-paused={running ? undefined : ""}
        className="construct block aspect-square w-full md:aspect-video"
      >
        <defs>
          <mask id="construct-wipe" maskUnits="userSpaceOnUse" x={x0} y={y0} width={w} height={h}>
            <rect className="construct-wipe" x={x0} y={y0} width={w} height={h} fill="#fff" />
          </mask>
        </defs>
        <g className="construct-guides" mask="url(#construct-wipe)" fill="none" stroke="#1c1c1c" strokeOpacity={0.4} strokeWidth={0.45}>
          {lines.map((l, i) => (
            <path key={i} d={l.d} pathLength={1} className="construct-grid" style={{ animationDelay: `${r(l.delay)}s` }} />
          ))}
          {circles.map((radius, i) => (
            <circle
              key={radius}
              cx={c}
              cy={c}
              r={radius}
              pathLength={1}
              // Start drawing at the top, going clockwise.
              transform={`rotate(-90 ${c} ${c})`}
              className="construct-circle"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
          {axes.map(([ax1, ay1, ax2, ay2], i) => (
            <path key={i} d={`M${ax1} ${ay1}L${ax2} ${ay2}`} pathLength={1} className="construct-axis" style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
        </g>
        <g className="construct-mark">
          <path d={mark.d} fill={mark.color} className="construct-fill" />
          <path d={mark.d} fill="none" stroke={mark.color} strokeWidth={1.1} strokeLinejoin="round" pathLength={1} className="construct-outline" />
        </g>
      </svg>
      {!reduced && (
        <PlayToggle
          paused={paused}
          onToggle={() => setPaused((p) => !p)}
          label="logo construction"
          className="absolute right-4 bottom-4 md:right-16 md:bottom-8"
        />
      )}
    </div>
  );
}

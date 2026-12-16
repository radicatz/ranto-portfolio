"use client";

import Image from "next/image";
import { type CSSProperties, useRef, useState } from "react";
import type { Picture } from "@/content/case-studies/types";
import { PlayToggle } from "./PlayToggle";
import { useOnScreen } from "./useOnScreen";

// A row of stories wider than the screen that glides to its far end and back, as in the Figma
// prototype (Bayern "Scroll": Start ↔ End). It holds still while hovered, offscreen or paused, and
// becomes a plain scrolling row for visitors who prefer reduced motion.

export function Strip({ pictures, duration, label }: { pictures: Picture[]; duration: number; label: string }) {
  const root = useRef<HTMLDivElement>(null);
  const { visible, reduced } = useOnScreen(root, 0.2);
  const [paused, setPaused] = useState(false);
  const running = visible && !paused;

  return (
    <div ref={root} className="relative">
      <div
        className={`@container ${reduced ? "overflow-x-auto" : "overflow-hidden"} px-6 md:px-16`}
        // Keyboard users can scroll the reduced-motion row.
        tabIndex={reduced ? 0 : undefined}
        role={reduced ? "region" : undefined}
        aria-label={reduced ? label : undefined}
      >
        <ul
          // The animation lives in classes (not inline) so hovering can still hold it.
          className={`flex w-max gap-4 md:gap-6 ${
            reduced
              ? ""
              : `animate-[glide_var(--glide)_cubic-bezier(0.45,0,0.55,1)_infinite_alternate] hover:[animation-play-state:paused] ${running ? "" : "[animation-play-state:paused]"}`
          }`}
          style={{ "--glide": `${duration}ms` } as CSSProperties}
        >
          {pictures.map((p, i) => (
            <li key={i} className="w-[58vw] shrink-0 overflow-hidden rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.25)] sm:w-[34vw] md:w-[260px] lg:w-[300px]">
              <Image src={p.src} alt={p.alt} sizes="(min-width: 1024px) 300px, (min-width: 768px) 260px, (min-width: 640px) 34vw, 58vw" className="h-auto w-full" />
            </li>
          ))}
        </ul>
      </div>
      {!reduced && (
        <PlayToggle paused={paused} onToggle={() => setPaused((p) => !p)} label={label} className="absolute right-4 -bottom-16 md:right-16" />
      )}
    </div>
  );
}

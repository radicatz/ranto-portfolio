"use client";

import Image from "next/image";
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Zone } from "@/content/case-studies/types";
import { PlayToggle } from "./PlayToggle";
import { useOnScreen } from "./useOnScreen";

// Figma "Wall": the mural changes zone on a timer (After delay → Change to, instant). Here the zones are
// tabs too: the active tab's bar fills while it is up, and picking a zone stops the tour. Each zone's
// colour marks its tab. The tour only runs on screen, and not at all for reduced motion.

export function Zones({ zones, interval }: { zones: Zone[]; interval: number }) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const { visible, reduced } = useOnScreen(root, 0.4);
  const [pos, setPos] = useState({ index: 0, round: 0 });
  const [touring, setTouring] = useState(true);
  const [held, setHeld] = useState(false);
  const running = touring && visible && !reduced && !held;

  const pick = (i: number) => {
    setTouring(false);
    setPos((p) => ({ index: i, round: p.round + 1 }));
  };
  const advance = () => setPos((p) => ({ index: (p.index + 1) % zones.length, round: p.round + 1 }));

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (pos.index + (e.key === "ArrowRight" ? 1 : -1) + zones.length) % zones.length;
    pick(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  const tick: CSSProperties = {
    animation: `slideshow-tick ${interval}ms linear both`,
    animationPlayState: running ? "running" : "paused",
  };
  const zone = zones[pos.index];

  return (
    <div
      ref={root}
      className="relative mx-auto mt-12 max-w-[1440px] px-6 md:mt-16 md:px-16"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
    >
      <div role="tablist" aria-label="Zones" onKeyDown={onKey} className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4 md:gap-8">
        {zones.map((z, i) => (
          <button
            key={z.name}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === pos.index}
            aria-controls={`${id}-panel`}
            tabIndex={i === pos.index ? 0 : -1}
            onClick={() => pick(i)}
            className={`group cursor-pointer text-left transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent) ${
              i === pos.index ? "" : "opacity-55 hover:opacity-100"
            }`}
          >
            <span className="flex items-center gap-3 text-sm uppercase tracking-[0.2em] md:text-base">
              <span aria-hidden className="size-3 shrink-0 rounded-full transition-transform group-hover:scale-125" style={{ backgroundColor: z.color }} />
              {z.name}
            </span>
            {/* The bar under the active zone fills while it is up; when it is full, the next zone shows. */}
            <span aria-hidden className="mt-3 block h-[3px] overflow-hidden rounded-full bg-current/15">
              {i === pos.index && (
                <span
                  key={pos.round}
                  className="block h-full origin-left"
                  style={{ backgroundColor: z.color, ...(touring && !reduced ? tick : {}) }}
                  onAnimationEnd={(e) => e.target === e.currentTarget && advance()}
                />
              )}
            </span>
          </button>
        ))}
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${pos.index}`} className="relative mt-8 overflow-hidden">
        <div className="relative" style={{ aspectRatio: `${zone.picture.src.width} / ${zone.picture.src.height}` }}>
          {zones.map((z, k) => (
            <Image
              key={z.name}
              src={z.picture.src}
              alt={k === pos.index ? z.picture.alt : ""}
              aria-hidden={k !== pos.index || undefined}
              fill
              sizes="(min-width: 1440px) 1312px, 100vw"
              placeholder={k === 0 ? "blur" : "empty"}
              className={`object-cover ${k === pos.index ? "visible" : "invisible"}`}
            />
          ))}
        </div>
        {!reduced && (
          <PlayToggle
            paused={!touring}
            onToggle={() => setTouring((t) => !t)}
            label="tour of the zones"
            className="absolute right-4 bottom-4 md:right-6 md:bottom-6"
          />
        )}
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Picture } from "@/content/case-studies/types";
import { PlayToggle } from "./PlayToggle";
import { useOnScreen } from "./useOnScreen";

// Frames that cut straight from one to the next on a timer, as in the Figma prototype (After delay →
// Change to, no transition): the MCM pattern reshuffles every 0.8 s. It runs only on screen, can be
// paused, and stays on the first frame for visitors who prefer reduced motion.

export function Flipbook({ frames, interval, label }: { frames: Picture[]; interval: number; label: string }) {
  const root = useRef<HTMLDivElement>(null);
  const { visible, reduced } = useOnScreen(root, 0.3);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = frames.length > 1 && visible && !reduced && !paused;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % frames.length), interval);
    return () => window.clearInterval(timer);
  }, [running, interval, frames.length]);

  const { width, height } = frames[0].src;
  return (
    <div ref={root} className="relative" style={{ aspectRatio: `${width} / ${height}` }}>
      {frames.map((f, k) => (
        <Image
          key={k}
          src={f.src}
          // One description for the whole animation, from the first frame.
          alt={k === index ? frames[0].alt : ""}
          aria-hidden={k !== index || undefined}
          fill
          sizes="100vw"
          className={`object-cover ${k === index ? "visible" : "invisible"}`}
        />
      ))}
      {!reduced && frames.length > 1 && (
        <PlayToggle paused={paused} onToggle={() => setPaused((p) => !p)} label={label} className="absolute right-4 bottom-4 md:right-8 md:bottom-8" />
      )}
    </div>
  );
}

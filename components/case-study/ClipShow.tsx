"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Clip } from "@/content/case-studies/types";
import { Reveal } from "@/components/motion/Reveal";
import { PlayToggle } from "./PlayToggle";

// One clip at a time instead of a grid of them all playing at once. Each clip plays through, then
// the next one fades in; clips shorter than MIN_MS play again until they've had that long. A list
// beside the stage names every clip, with a bar filling under the one playing; pick one to jump to
// it. It pauses off screen and with the button, and for reduced motion it starts paused on posters.

/** The least time a slide stays up. */
const MIN_MS = 8000;

const mod = (n: number, m: number) => ((n % m) + m) % m;

const REDUCED = "(prefers-reduced-motion: reduce)";
const prefersReduced = () => window.matchMedia(REDUCED).matches;
const subscribeMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export function ClipShow({
  clips,
  label,
  behind,
}: {
  clips: Clip[];
  label: string;
  /** Decoration drawn behind the stage, placed against its box (the Vienna sun on phones). */
  behind?: ReactNode;
}) {
  const count = clips.length;
  const root = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const bar = useRef<HTMLSpanElement>(null);
  /** Plays of the current clip that have finished, and time spent on a still slide. */
  const plays = useRef(0);
  const still = useRef(0);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);
  // Paused until the visitor says otherwise if they prefer reduced motion.
  const reduced = useSyncExternalStore(subscribeMotion, prefersReduced, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const paused = choice ?? reduced;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (k: number) => setIndex(mod(k, count));

  // A new slide starts from the top.
  useEffect(() => {
    plays.current = 0;
    still.current = 0;
    const v = videos.current[index];
    if (v) v.currentTime = 0;
  }, [index]);

  const running = visible && !paused;

  // Only the slide on stage plays.
  useEffect(() => {
    videos.current.forEach((v, k) => {
      if (!v) return;
      if (k === index && running) v.play().catch(() => {});
      else v.pause();
    });
  }, [index, running]);

  // Fill the bar, and move a still slide on when its time is up.
  useEffect(() => {
    if (!running) return;
    let frameId = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = now - last;
      last = now;
      const v = videos.current[index];
      let done: number;
      if (v && v.duration) {
        const ms = v.duration * 1000;
        done = (plays.current * ms + v.currentTime * 1000) / (Math.ceil(MIN_MS / ms) * ms);
      } else {
        if (!v) still.current += dt;
        done = still.current / MIN_MS;
        if (!v && done >= 1) return go(index + 1);
      }
      if (bar.current) bar.current.style.scale = `${Math.min(done, 1)} 1`;
      frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
    // `go` only reads count, which is fixed per section.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, running]);

  const ended = (k: number) => {
    const v = videos.current[k];
    if (k !== index || !v) return;
    plays.current += 1;
    if (plays.current * v.duration * 1000 >= MIN_MS - 50) go(index + 1);
    else {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="relative mx-auto mt-16 grid max-w-[1208px] items-center gap-10 px-6 md:mt-24 md:grid-cols-12 md:gap-8 md:px-16"
    >
      {/* No z-index here, so a decoration at -z-10 goes behind the clip but stays above the band. */}
      <div className="relative md:col-span-7">
        {behind}
        <Reveal variant="image" className="relative aspect-square overflow-hidden">
          {clips.map((clip, k) => {
            const on = k === index;
            const near = on || k === mod(index + 1, count);
            return (
              <div
                key={k}
                role="group"
                aria-roledescription="slide"
                aria-label={`${k + 1} of ${count}`}
                aria-hidden={!on || undefined}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${on ? "z-1 opacity-100" : "opacity-0"}`}
              >
                {clip.src ? (
                  <video
                    ref={(el) => {
                      videos.current[k] = el;
                    }}
                    src={clip.src}
                    poster={clip.poster.src}
                    aria-label={clip.alt}
                    muted
                    playsInline
                    preload={seen && near ? "auto" : "none"}
                    onEnded={() => ended(k)}
                    className="size-full object-cover"
                  />
                ) : (
                  <Image src={clip.poster} alt={clip.alt} fill sizes="(min-width: 768px) 55vw, 100vw" placeholder="blur" className="object-cover" />
                )}
              </div>
            );
          })}
          <PlayToggle paused={paused} onToggle={() => setChoice(!paused)} label="motion clips" className="absolute right-4 bottom-4 z-10" />
        </Reveal>
      </div>
      <Reveal variant="fade" delay={120} className="md:col-span-4 md:col-start-9">
        <ol className="border-t border-current/20">
          {clips.map((clip, k) => {
            const on = k === index;
            return (
              <li key={k} className="border-b border-current/20">
                <button
                  type="button"
                  onClick={() => go(k)}
                  aria-current={on || undefined}
                  className={`group relative block w-full cursor-pointer py-5 text-left transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${on ? "opacity-100" : "opacity-50 hover:opacity-80"}`}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="text-sm tabular-nums">{String(k + 1).padStart(2, "0")}</span>
                    <span className="font-instrument text-2xl italic md:text-3xl">{clip.title ?? `Clip ${k + 1}`}</span>
                  </span>
                  {clip.note && (
                    <span
                      className={`grid pl-9 transition-[grid-template-rows] duration-500 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <span className="overflow-hidden">
                        <span className="block pt-2 text-base font-light leading-relaxed">{clip.note}</span>
                      </span>
                    </span>
                  )}
                  <span aria-hidden className="absolute inset-x-0 -bottom-px h-px overflow-hidden">
                    {on && <span key={`now-${index}`} ref={bar} className="block h-full origin-left bg-current" style={{ scale: "0 1" }} />}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </div>
  );
}

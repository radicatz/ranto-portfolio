"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type AnimationEvent as ReactAnimationEvent,
  type CSSProperties,
  type ReactNode,
} from "react";
import type { Picture } from "@/content/case-studies/types";

// Pictures taking turns in one frame, as in the Figma prototypes, where they change on a timer:
//   story – Instagram stories: progress bars along the top; tap or click to skip ahead.
//   fade  – a feed square that cross-fades through the posts that filled it.
// It only runs while on screen, pauses under the mouse or keyboard focus, and stays put for visitors
// who prefer reduced motion. The timer is the progress bar's CSS animation, so pausing is exact.

export function Slideshow({
  frames,
  interval,
  offset = 0,
  story = false,
  sizes,
  className = "",
  children,
}: {
  frames: Picture[];
  /** Milliseconds each picture stays up. */
  interval: number;
  /** Extra milliseconds before the first change, so neighbouring squares don't change together. */
  offset?: number;
  story?: boolean;
  sizes: string;
  className?: string;
  /** Drawn over the pictures, e.g. the story header on a phone. */
  children?: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ index: 0, round: 0 });
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => {
      io.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  const count = frames.length;
  const advance = () =>
    setPos((p) => (p.index + 1 >= count ? { index: 0, round: p.round + 1 } : { index: p.index + 1, round: p.round }));
  const onTickEnd = (e: ReactAnimationEvent) => {
    if (e.target === e.currentTarget) advance();
  };

  const first = pos.round === 0 && pos.index === 0;
  // The picture shown before this one stays underneath while this one fades in over it.
  const previous = first ? -1 : (pos.index - 1 + count) % count;
  const running = count > 1 && visible && !reduced && !held;
  const tick: CSSProperties = {
    animation: `slideshow-tick ${interval}ms linear ${first ? offset : 0}ms both`,
    animationPlayState: running ? "running" : "paused",
  };
  const tickKey = `${pos.round}-${pos.index}`;

  return (
    <div
      ref={root}
      className={`relative overflow-hidden ${className}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {frames.map((f, k) => (
        <Image
          key={k}
          src={f.src}
          alt={k === pos.index ? f.alt : ""}
          aria-hidden={k !== pos.index || undefined}
          fill
          sizes={sizes}
          placeholder={k === 0 ? "blur" : "empty"}
          draggable={false}
          className={`select-none object-cover ${
            k === pos.index
              ? `z-2 opacity-100 transition-opacity ease-out ${story ? "duration-200" : "duration-1000"}`
              : k === previous
                ? "z-1 opacity-100"
                : "opacity-0"
          }`}
        />
      ))}

      {story ? (
        <>
          {/* A light shade behind the bars, as Instagram does, so they show on pale stories. */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[14%] bg-linear-to-b from-black/30 to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-x-[3%] top-[1.6%] z-10 flex gap-[1.5%]">
            {frames.map((_, k) => (
              <span key={k} className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/40">
                {k === pos.index ? (
                  <span key={tickKey} className="block h-full origin-left bg-white" style={tick} onAnimationEnd={onTickEnd} />
                ) : (
                  <span className="block h-full origin-left bg-white" style={{ scale: k < pos.index ? "1 1" : "0 1" }} />
                )}
              </span>
            ))}
          </div>
          {children && <div className="pointer-events-none absolute inset-0 z-10">{children}</div>}
          {count > 1 && (
            <button
              type="button"
              onClick={advance}
              aria-label={`Next story (showing ${pos.index + 1} of ${count})`}
              className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            />
          )}
        </>
      ) : (
        count > 1 && <span key={tickKey} aria-hidden className="absolute size-0" style={tick} onAnimationEnd={onTickEnd} />
      )}
    </div>
  );
}

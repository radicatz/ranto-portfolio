"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Horizontal slide strip (Figma: the "Scroll" component). Swipe on touch, drag with a mouse,
// or use the arrow buttons; slides snap into place. A thin bar shows how far along you are.
export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 1);
      setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Mouse drag. Touch already scrolls natively; snapping is paused while dragging so it doesn't fight.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let startX = 0;
    let startScroll = 0;
    let dragging = false;
    let moved = false;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startScroll = el.scrollLeft;
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) {
        moved = true;
        el.setPointerCapture(e.pointerId);
        el.style.scrollSnapType = "none";
        el.style.cursor = "grabbing";
      }
      if (moved) el.scrollLeft = startScroll - dx;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = "";
      if (!moved) return;
      // Let go: glide to the nearest slide, then turn snapping back on.
      const slides = [...el.children] as HTMLElement[];
      const nearest = slides.reduce((best, s) =>
        Math.abs(s.offsetLeft - el.scrollLeft) < Math.abs(best.offsetLeft - el.scrollLeft) ? s : best,
      );
      el.scrollTo({ left: nearest.offsetLeft - slides[0].offsetLeft, behavior: "smooth" });
      window.setTimeout(() => (el.style.scrollSnapType = ""), 450);
    };
    // A drag shouldn't count as a click on whatever is under the pointer.
    const click = (e: MouseEvent) => {
      if (moved) e.preventDefault();
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("click", click, true);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("click", click, true);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const slide = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * ((slide?.offsetWidth ?? el.clientWidth) + gap), behavior: "smooth" });
  };

  // Controls take the section's text colour, so they work on light and dark backgrounds alike.
  const button =
    "grid size-12 place-items-center rounded-full border border-current/30 transition-[background-color,opacity] duration-300 hover:bg-current/10 disabled:opacity-30";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        tabIndex={0}
        className="flex cursor-grab snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 [scrollbar-width:none] md:scroll-px-16 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current md:gap-8 md:px-16 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="mt-8 flex items-center gap-6 px-6 md:px-16">
        <div className="h-px flex-1 bg-current/20" aria-hidden>
          <div
            className="h-full origin-left bg-current transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${Math.max(progress, 0.04)})` }}
          />
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={edges.start}
            aria-label="Previous slide"
            className={button}
          >
            <Arrow className="rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={edges.end}
            aria-label="Next slide"
            className={button}
          >
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden className={className}>
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

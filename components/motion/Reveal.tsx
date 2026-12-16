"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

// Scroll reveal. The element starts hidden (see "Scroll reveal" in app/globals.css) and animates in
// the first time it scrolls into view. The hidden state only applies when scripting is on and the
// visitor hasn't asked for reduced motion, so content can never get stuck invisible.
//
//   rise  – text and small items: fade in while moving up
//   image – pictures and videos: wipe up from the bottom while the picture settles from a slight zoom
//   fade  – opacity only
//   drop  – prints dropped onto a table: fall in from slightly above, a touch larger

type Variant = "rise" | "image" | "fade" | "drop";

// When an element shows: once its top passes this line (88% down the screen), or once it has been
// scrolled past. Elements are measured directly rather than with an IntersectionObserver: while hidden,
// an "image" reveal is clipped to nothing, and Chrome then treats it as a point at its top edge, so one
// that is already partly above the screen (after a reload, a jump or a fast fling) was never reported
// and stayed hidden, along with any video inside it.
const LINE = 0.88;
const pending = new Set<HTMLElement>();
let frame = 0;

function check() {
  frame = 0;
  const line = window.innerHeight * LINE;
  // Read every position first, then reveal, so showing one element doesn't force a re-layout per element.
  const due = [...pending].filter((el) => el.getBoundingClientRect().top < line);
  for (const el of due) {
    el.dataset.shown = "";
    pending.delete(el);
  }
  if (!pending.size) {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  }
}

function schedule() {
  frame ||= requestAnimationFrame(check);
}

function observe(el: HTMLElement) {
  if (!pending.size) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
  }
  pending.add(el);
  schedule();
  return () => {
    pending.delete(el);
  };
}

export function Reveal({
  children,
  as: Tag = "div",
  variant = "rise",
  delay = 0,
  className,
  style,
  "aria-hidden": ariaHidden,
}: {
  children: ReactNode;
  as?: ElementType;
  variant?: Variant;
  /** Milliseconds, for staggering items in a row or grid. */
  delay?: number;
  className?: string;
  style?: CSSProperties;
  "aria-hidden"?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => (ref.current ? observe(ref.current) : undefined), []);

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      aria-hidden={ariaHidden}
      className={className}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

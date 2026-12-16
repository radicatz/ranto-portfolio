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

// One observer for the whole page instead of one per element.
let observer: IntersectionObserver | null = null;
function observe(el: Element) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.shown = "";
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  observer.observe(el);
  return () => observer?.unobserve(el);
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

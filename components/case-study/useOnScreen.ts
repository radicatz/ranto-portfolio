"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Whether an element is (mostly) on screen, and whether the visitor prefers reduced motion.
 * Timed changes use it to run only while they can be seen, and not at all for reduced motion.
 */
export function useOnScreen(ref: RefObject<HTMLElement | null>, threshold = 0.4) {
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold });
    io.observe(el);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => {
      io.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, [ref, threshold]);

  return { visible, reduced };
}

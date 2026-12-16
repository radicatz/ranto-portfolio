"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Picture } from "@/content/case-studies/types";

// A long screenshot (a store front, a social profile) in a window that scrolls, like the Figma frames with
// a "Scroll" button: the button pages down, and the page also scrolls with the wheel, touch or the keyboard.

export function ScrollWindow({
  picture,
  ratio,
  sizes,
  className = "",
}: {
  picture: Picture;
  /** Window width / height. */
  ratio: number;
  sizes: string;
  className?: string;
}) {
  const pane = useRef<HTMLDivElement>(null);
  const [atTop, setAtTop] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const onScroll = () => {
    const el = pane.current;
    if (!el) return;
    setAtTop(el.scrollTop < 24);
    setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 4);
  };
  const pageDown = () => {
    const el = pane.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = atEnd ? 0 : el.scrollTop + el.clientHeight * 0.8;
    el.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: ratio }}>
      <div
        ref={pane}
        tabIndex={0}
        role="region"
        aria-label={`${picture.alt}, scrollable`}
        onScroll={onScroll}
        className="absolute inset-0 overflow-y-auto [scrollbar-width:thin] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--accent)"
      >
        <Image src={picture.src} alt={picture.alt} sizes={sizes} placeholder="blur" draggable={false} className="block h-auto w-full select-none" />
      </div>
      <button
        type="button"
        onClick={pageDown}
        aria-label={atEnd ? "Back to the top" : "Scroll down"}
        className={`absolute bottom-[5%] left-1/2 flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full bg-black/55 px-4 py-2 text-sm text-white backdrop-blur-sm transition-opacity duration-300 hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
          atTop || atEnd ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <svg viewBox="0 0 20 20" aria-hidden className={`size-4 transition-transform ${atEnd ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="5.5" y="2.5" width="9" height="15" rx="4.5" />
          <path d="M10 6v3" strokeLinecap="round" />
        </svg>
        {atEnd ? "Top" : "Scroll"}
      </button>
    </div>
  );
}

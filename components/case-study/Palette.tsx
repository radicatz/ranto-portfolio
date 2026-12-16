"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import type { Swatch } from "@/content/case-studies/types";

// Figma "Coloring Style": the main colours as tall bars, then four families of tints. Each colour is a
// button that copies its hex code. The colours rise in one after another as they scroll into view.

/** Dark text on light colours, white on dark ones (relative luminance, as in WCAG). */
function inkFor(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.3 ? "#101023" : "#ffffff";
}

export function Palette({ main, families = [] }: { main: Swatch[]; families?: { name: string; swatches: Swatch[] }[] }) {
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(null), 1600);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = (hex: string) => {
    navigator.clipboard?.writeText(hex.toUpperCase()).then(
      () => setCopied(hex),
      () => {},
    );
  };

  const chip = (s: Swatch, className: string) => (
    <button
      type="button"
      onClick={() => copy(s.hex)}
      aria-label={`${s.name ? `${s.name}, ` : ""}${s.hex.toUpperCase()}. Copy`}
      className={`group relative flex w-full cursor-pointer flex-col justify-end p-3 text-left transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_14px_24px_-12px_rgba(0,0,0,0.35)] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) md:p-4 ${className}`}
      style={{ backgroundColor: s.hex, color: inkFor(s.hex) }}
    >
      {s.name && <span className="text-sm font-medium md:text-base">{s.name}</span>}
      <span className="text-[11px] uppercase tracking-wider opacity-80 md:text-xs">{copied === s.hex ? "Copied" : s.hex}</span>
    </button>
  );

  return (
    <div className="relative mx-auto mt-12 max-w-[1440px] px-6 md:mt-16 md:px-16">
      <ul className="grid grid-cols-2 gap-px sm:grid-cols-(--cols)" style={{ "--cols": `repeat(${main.length}, minmax(0, 1fr))` } as CSSProperties}>
        {main.map((s, i) => (
          // An odd count on phones: the first colour takes the whole first row.
          <li key={s.hex} className={i === 0 && main.length % 2 ? "col-span-2 sm:col-span-1" : undefined}>
            <Reveal variant="rise" delay={i * 80} className="h-full">
              {chip(s, "h-36 md:h-[22rem] ring-1 ring-inset ring-black/5")}
            </Reveal>
          </li>
        ))}
      </ul>
      {families.length > 0 && (
      <div className="mt-px grid gap-x-4 gap-y-8 pt-6 md:grid-cols-2 md:gap-y-6">
        {families.map((f, i) => (
          <div key={f.name}>
            <Reveal as="p" delay={i * 80} className="mb-3 text-xs uppercase tracking-[0.2em] text-(--accent) md:text-sm">
              {f.name}
            </Reveal>
            <ul className="grid grid-cols-4 gap-px">
              {f.swatches.map((s, k) => (
                <li key={s.hex}>
                  <Reveal variant="rise" delay={i * 80 + k * 60}>
                    {chip(s, "h-24 md:h-36 ring-1 ring-inset ring-black/5")}
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      )}
      <p aria-live="polite" className="sr-only">
        {copied ? `Copied ${copied.toUpperCase()}` : ""}
      </p>
    </div>
  );
}

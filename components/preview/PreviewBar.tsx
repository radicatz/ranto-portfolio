"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const directions = [
  { href: "/preview/a", label: "A" },
  { href: "/preview/b", label: "B" },
  { href: "/preview/c", label: "C" },
];

/** Floating switcher for comparing design directions. Remove once a direction is chosen. */
export function PreviewBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Design directions"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/85 p-1.5 font-sans text-sm text-white shadow-lg backdrop-blur"
    >
      <Link href="/" className="rounded-full px-3 py-1.5 text-white/70 hover:text-white">
        All
      </Link>
      {directions.map((d) => {
        const active = pathname === d.href;
        return (
          <Link
            key={d.href}
            href={d.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-4 py-1.5 font-semibold transition-colors ${
              active ? "bg-white text-black" : "hover:bg-white/15"
            }`}
          >
            {d.label}
          </Link>
        );
      })}
    </nav>
  );
}

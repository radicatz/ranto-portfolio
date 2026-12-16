"use client";

import Image from "next/image";
import { useId, useState, type KeyboardEvent } from "react";
import type { Account } from "@/content/case-studies/types";
import { ScrollWindow } from "./ScrollWindow";

// Figma "Social Media" (component set with IG, TikTok and YouTube variants): a phone mockup of the profile
// with ‹ › arrows and dots to switch accounts, the handle linking to the live profile, and the whole
// profile page beside it in a window you can scroll.

export function Accounts({ accounts }: { accounts: Account[] }) {
  const [index, setIndex] = useState(0);
  const id = useId();
  const count = accounts.length;
  const go = (step: number) => setIndex((i) => (i + step + count) % count);
  const current = accounts[index];

  const onTabKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + count) % count;
    setIndex(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div className="relative mx-auto mt-14 grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:mt-20 md:grid-cols-12 md:gap-8 md:px-16">
      <div className="md:col-span-6">
        <div role="tablist" aria-label="Accounts" onKeyDown={onTabKey} className="flex flex-wrap gap-2">
          {accounts.map((a, i) => (
            <button
              key={a.network}
              id={`${id}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-controls={`${id}-panel`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              className={`cursor-pointer rounded-full border px-5 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) ${
                i === index ? "border-(--accent) bg-(--accent) text-white" : "border-current/25 hover:border-current/60"
              }`}
            >
              {a.network}
            </button>
          ))}
        </div>

        <a
          href={current.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-lg font-medium text-(--accent) underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
        >
          {current.handle}
          <span aria-hidden>↗</span>
          <span className="sr-only">on {current.network} (opens in a new tab)</span>
        </a>

        <div className="relative mt-4 aspect-[4/3]">
          {accounts.map((a, i) => (
            <Image
              key={a.network}
              src={a.mockup.src}
              alt={i === index ? a.mockup.alt : ""}
              aria-hidden={i !== index || undefined}
              fill
              sizes="(min-width: 768px) 46vw, 92vw"
              className={`object-contain transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${
                i === index ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            />
          ))}
        </div>

        <div className="mt-2 flex items-center justify-center gap-5">
          <Arrow label="Previous account" onClick={() => go(-1)} flip />
          <div aria-hidden className="flex gap-2">
            {accounts.map((a, i) => (
              <span key={a.network} className={`h-2 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-(--accent)" : "w-2 bg-current/25"}`} />
            ))}
          </div>
          <Arrow label="Next account" onClick={() => go(1)} />
        </div>
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`} className="md:col-span-5 md:col-start-8">
        <ScrollWindow
          key={current.network}
          picture={current.page}
          ratio={0.7}
          sizes="(min-width: 768px) 540px, 92vw"
          className="mx-auto w-[min(100%,540px,56svh)] rounded-2xl bg-black shadow-[0_30px_60px_-24px_rgba(0,0,0,0.45)]"
        />
      </div>
    </div>
  );
}

function Arrow({ label, onClick, flip = false }: { label: string; onClick: () => void; flip?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 cursor-pointer place-items-center rounded-full border-2 border-(--accent) text-(--accent) transition-colors hover:bg-(--accent) hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
    >
      <svg viewBox="0 0 20 20" aria-hidden className={`size-5 ${flip ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m8 4 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

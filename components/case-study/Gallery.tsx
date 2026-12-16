"use client";

import Image from "next/image";
import { useId, useState, type KeyboardEvent } from "react";
import type { Picture } from "@/content/case-studies/types";

// Figma "Photography" (component set with Product and Event variants): album tabs, one large photo and a
// row of thumbnails; a thumbnail lifts on hover and shows its photo when clicked. The new photo fades in
// over the old one.

export function Gallery({ albums }: { albums: { label: string; photos: Picture[] }[] }) {
  const id = useId();
  const [album, setAlbum] = useState(0);
  const [shown, setShown] = useState({ current: 0, previous: -1 });
  const photos = albums[album].photos;

  const pickAlbum = (i: number) => {
    setAlbum(i);
    setShown({ current: 0, previous: -1 });
  };
  const pick = (k: number) => setShown((s) => (k === s.current ? s : { current: k, previous: s.current }));

  const onTabKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (album + (e.key === "ArrowRight" ? 1 : -1) + albums.length) % albums.length;
    pickAlbum(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div className="relative mx-auto mt-12 max-w-[1440px] px-6 md:mt-16 md:px-16">
      <div role="tablist" aria-label="Albums" onKeyDown={onTabKey} className="flex gap-8">
        {albums.map((a, i) => (
          <button
            key={a.label}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === album}
            aria-controls={`${id}-panel`}
            tabIndex={i === album ? 0 : -1}
            onClick={() => pickAlbum(i)}
            className={`cursor-pointer border-b-2 pb-1 text-sm uppercase tracking-[0.2em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent) ${
              i === album ? "border-(--accent) text-(--accent)" : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            {a.label}
          </button>
        ))}
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${album}`}>
        <div className="relative mt-6 aspect-[3/2] overflow-hidden bg-black">
          {shown.previous >= 0 && (
            <Image
              key={`${album}-${shown.previous}`}
              src={photos[shown.previous].src}
              alt=""
              aria-hidden
              fill
              sizes="(min-width: 1440px) 1312px, 100vw"
              className="object-contain"
            />
          )}
          <Image
            key={`${album}-${shown.current}`}
            src={photos[shown.current].src}
            alt={photos[shown.current].alt}
            fill
            sizes="(min-width: 1440px) 1312px, 100vw"
            placeholder="blur"
            className="object-contain motion-safe:animate-[gallery-in_700ms_var(--ease-out-expo)_both]"
          />
        </div>

        <ul aria-label={`${albums[album].label} photos`} className="mt-4 flex gap-2 overflow-x-auto pt-2 pb-3 md:gap-3">
          {photos.map((p, k) => (
            <li key={`${album}-${k}`} className="shrink-0">
              <button
                type="button"
                onClick={() => pick(k)}
                aria-pressed={k === shown.current}
                aria-label={`Photo ${k + 1}: ${p.alt}`}
                className={`block h-16 cursor-pointer overflow-hidden transition-[opacity,translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) md:h-24 ${
                  k === shown.current ? "opacity-100 ring-2 ring-(--accent)" : "opacity-55"
                }`}
              >
                <Image src={p.src} alt="" sizes="200px" draggable={false} className="h-full w-auto select-none" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

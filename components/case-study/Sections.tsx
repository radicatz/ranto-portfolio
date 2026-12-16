import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import halftone from "@/assets/images/textures/halftone.png";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudy, Decor, Heading, Picture, Section, Theme, Tile } from "@/content/case-studies/types";
import { Accounts } from "./Accounts";
import { AutoplayVideo } from "./AutoplayVideo";
import { Carousel } from "./Carousel";
import { Flipbook } from "./Flipbook";
import { Gallery } from "./Gallery";
import { Palette } from "./Palette";
import { ScrollWindow } from "./ScrollWindow";
import { Slideshow } from "./Slideshow";
import { Strip } from "./Strip";
import { Construction } from "./Construction";
import { StoryStage } from "./StoryStage";
import { Zones } from "./Zones";

// Layouts for each section kind in content/case-studies/types.ts. Every picture and text block
// animates in as it scrolls into view (components/motion/Reveal.tsx); items in a grid are staggered.

const STAGGER = 120;
/** How long each Instagram story stays up. */
const STORY_MS = 3200;
/** How long each post stays up in a feed square that cycles. */
const FEED_MS = 2800;
/** Collaboration tiles: Figma holds each photo 1.6 s and dissolves for 1 s. */
const PEOPLE_MS = 2600;
/** Banners on a board that take turns. */
const TILE_MS = 2400;

export function CaseStudySections({ study }: { study: CaseStudy }) {
  // Only sections with a heading are numbered (01, 02, …).
  let count = 0;
  const numbers = study.sections.map((s) => ("heading" in s && s.heading ? ++count : 0));
  return (
    <>
      {study.sections.map((section, i) => (
        <SectionView key={i} section={section} number={numbers[i]} />
      ))}
    </>
  );
}

function SectionView({ section, number }: { section: Section; number: number }) {
  switch (section.kind) {
    case "full":
      return (
        <>
          {section.heading && section.theme && (
            <Band theme={section.theme} className="pt-24 pb-16 md:pt-36 md:pb-24">
              <SectionHeading heading={section.heading} number={number} />
            </Band>
          )}
          <FullBleed picture={section.picture} bg={section.theme?.bg} whole={section.whole} />
        </>
      );
    case "logos":
      // More than three: a grid, each logo at its size in the Figma frame (wide lockups wider, stacked ones taller).
      if (section.logos.length > 3)
        return (
          <Band theme={section.theme} className="py-24 md:py-36">
            <SectionHeading heading={section.heading} number={number} />
            <div
              className={`mx-auto mt-16 grid max-w-[1180px] grid-cols-2 items-center justify-items-center gap-x-6 gap-y-16 px-6 md:mt-24 md:gap-y-28 md:px-16 ${
                section.logos.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"
              }`}
            >
              {section.logos.map((logo, i) => (
                <Reveal key={i} variant="drop" delay={(i % 4) * STAGGER} className="flex w-full justify-center">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    sizes="300px"
                    className="h-auto transition-transform duration-500 ease-out hover:scale-105"
                    style={{ width: `min(100%, ${Math.round(logo.src.width * 1.2)}px)` }}
                  />
                </Reveal>
              ))}
            </div>
          </Band>
        );
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <div className="mx-auto mt-16 flex max-w-[1440px] flex-col items-center justify-around gap-16 px-6 sm:flex-row sm:gap-8 md:mt-24 md:px-16">
            {section.logos.map((logo, i) => (
              <Reveal key={i} delay={i * STAGGER} className="flex h-28 items-center md:h-40">
                <Image src={logo.src} alt={logo.alt} sizes="320px" className="h-full w-auto object-contain" />
              </Reveal>
            ))}
          </div>
        </Band>
      );
    case "brands":
      return (
        <Band theme={section.theme} className="py-24 md:py-36" backdrop={section.ribbon && <Ribbon src={section.ribbon} />}>
          <div className={section.ribbon ? "pl-12 md:pl-40" : undefined}>
            <SectionHeading heading={section.heading} number={number} />
            <div className="mx-auto mt-16 grid max-w-[1440px] items-center gap-14 px-6 md:mt-24 md:grid-cols-12 md:px-16">
              <Reveal variant="fade" className="md:col-span-4">
                <Image src={section.parent.src} alt={section.parent.alt} sizes="320px" className="h-auto w-40 md:w-full md:max-w-[300px]" />
              </Reveal>
              <div className="grid gap-12 sm:grid-cols-2 md:col-span-7 md:col-start-6">
                {section.brands.map((b, i) => (
                  <Reveal key={b.name} delay={(i + 1) * STAGGER}>
                    <div className="flex h-14 items-end md:h-16">
                      <Image src={b.logo.src} alt={b.logo.alt} sizes="320px" className="h-auto max-h-full w-auto max-w-full" />
                    </div>
                    <p className="mt-6 font-instrument text-3xl italic text-(--accent) md:text-4xl">{b.name}</p>
                    <p className="mt-3 max-w-sm text-lg font-light leading-relaxed">{b.text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Band>
      );
    case "staggered":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <div className="relative mx-auto mt-16 grid max-w-[1440px] grid-cols-1 gap-6 px-6 sm:grid-cols-2 md:mt-24 md:gap-16 md:px-16">
            {/* Placed against the pictures, as in the Figma collage (which has no heading above it). */}
            <Decorations decor={section.decor} />
            <div className="space-y-6 md:space-y-16">
              {section.left.map((p, i) => (
                <Shot key={i} picture={p} delay={i === 0 ? 0 : STAGGER} shadow />
              ))}
            </div>
            <div className="space-y-6 sm:pt-[30%] md:space-y-16">
              {section.right.map((p, i) => (
                <Shot key={i} picture={p} delay={i === 0 ? STAGGER * 2 : STAGGER} shadow />
              ))}
            </div>
          </div>
        </Band>
      );
    case "carousel":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <div className="mt-16 md:mt-24">
            <Carousel label={section.heading.title}>
              {section.slides.map((p, i) => (
                <Reveal
                  key={i}
                  variant="image"
                  delay={Math.min(i, 3) * STAGGER}
                  className="relative w-[72vw] max-w-[405px] shrink-0 snap-start overflow-hidden rounded-xl sm:w-[42vw] md:w-[27vw]"
                >
                  <Image src={p.src} alt={p.alt} sizes="(min-width: 768px) 27vw, 72vw" placeholder="blur" draggable={false} className="h-auto w-full select-none" />
                </Reveal>
              ))}
            </Carousel>
          </div>
        </Band>
      );
    case "spotlight":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 md:grid-cols-12 md:px-16">
            <div className={section.reverse ? "md:col-span-5 md:col-start-8 md:row-start-1" : "md:col-span-5"}>
              {section.logo && (
                <Reveal className="mb-10 md:mb-14">
                  <Image src={section.logo.src} alt={section.logo.alt} sizes="120px" className="h-16 w-auto md:h-24" />
                </Reveal>
              )}
              <HeadingText heading={section.heading} number={number} />
              {section.heading.body && (
                <Reveal delay={STAGGER} className="mt-8 max-w-md text-lg font-light leading-relaxed md:text-xl">
                  <p>{section.heading.body}</p>
                </Reveal>
              )}
            </div>
            <Shot
              picture={section.picture}
              className={section.reverse ? "md:col-span-6 md:col-start-1 md:row-start-1" : "md:col-span-6 md:col-start-7"}
              sizes="(min-width: 768px) 45vw, 100vw"
            />
          </div>
        </Band>
      );
    case "clips":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <Decorations decor={section.decor} />
          <SectionHeading heading={section.heading} number={number} />
          <div className="relative mx-auto mt-16 grid max-w-[1072px] grid-cols-1 gap-6 px-6 sm:grid-cols-2 md:mt-24 md:gap-8 md:px-16">
            {section.clips.map((clip, i) => (
              <Reveal key={i} variant="image" delay={(i % 2) * STAGGER} className="relative aspect-square overflow-hidden">
                {clip.src ? (
                  <AutoplayVideo src={clip.src} poster={clip.poster.src} label={clip.alt} className="size-full object-cover" />
                ) : (
                  <Image src={clip.poster} alt={clip.alt} fill sizes="(min-width: 640px) 50vw, 100vw" placeholder="blur" className="object-cover" />
                )}
              </Reveal>
            ))}
          </div>
        </Band>
      );
    case "quote":
      return (
        <section className="relative flex min-h-[80svh] items-end overflow-hidden bg-ink md:min-h-svh">
          <Reveal variant="image" className="absolute inset-0 overflow-hidden">
            <div className="parallax absolute inset-x-0 -inset-y-[10%]">
              <Image src={section.picture.src} alt={section.picture.alt} fill sizes="100vw" placeholder="blur" className="object-cover" />
            </div>
          </Reveal>
          {/* Darken the lower part only, so the picture's centre stays clear. */}
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 via-45% to-transparent" />
          <Reveal as="figure" delay={300} className="relative mx-auto w-full max-w-[1440px] px-6 pb-16 text-white md:px-16 md:pb-24">
            <blockquote className="max-w-4xl font-instrument text-5xl italic leading-[1.02] md:text-8xl">
              “{section.quote}”
            </blockquote>
            <figcaption className="mt-6 text-xs uppercase tracking-[0.25em] text-white/75 md:text-sm">{section.cite}</figcaption>
          </Reveal>
        </section>
      );
    case "stories":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <Decorations decor={section.decor} />
          <SectionHeading heading={section.heading} number={number} />
          {section.phone ? (
            <StoryStage frame={section.phone.frame} profile={section.phone.profile} stories={section.sets.flat()} />
          ) : (
            <div className="relative mx-auto mt-16 flex max-w-[1180px] snap-x snap-mandatory gap-5 overflow-x-auto px-6 pt-2 pb-8 [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:overflow-visible md:mt-24 md:gap-10 md:px-16 [&::-webkit-scrollbar]:hidden">
              {section.sets.map((set, i) => (
                <Reveal key={i} variant="image" delay={i * STAGGER} className="w-[70vw] max-w-[360px] shrink-0 snap-center sm:w-auto">
                  <Slideshow
                    story
                    frames={set}
                    interval={STORY_MS}
                    offset={i * 700}
                    sizes="(min-width: 640px) 30vw, 70vw"
                    className="aspect-[9/16] rounded-2xl shadow-[0_24px_48px_-20px_rgba(0,0,0,0.35)]"
                  />
                </Reveal>
              ))}
            </div>
          )}
        </Band>
      );
    case "feed":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <Decorations decor={section.decor} />
          <SectionHeading heading={section.heading} number={number} />
          <div className="relative mx-auto mt-16 grid max-w-[1312px] grid-cols-2 gap-3 px-6 sm:grid-cols-3 md:mt-24 md:gap-8 md:px-16">
            {section.cells.map((cell, i) => (
              <Reveal key={i} variant="image" delay={(i % 3) * STAGGER} className="shadow-[0_18px_40px_-12px_rgba(0,0,0,0.3)]">
                <Slideshow frames={cell} interval={FEED_MS} offset={i * 450} sizes="(min-width: 640px) 30vw, 50vw" className="aspect-square" />
              </Reveal>
            ))}
          </div>
        </Band>
      );
    case "posts":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <Decorations decor={section.decor} />
          <SectionHeading heading={section.heading} number={number} />
          {/* Figma "Empower Her - IGF": rows of three 360 px prints overlapping by ~9 px (an auto layout
              with a negative gap), tilted ±1° in turn. The negative side margins make the overlap. */}
          <ul className="relative mx-auto mt-16 grid max-w-[1208px] grid-cols-2 gap-y-6 px-6 sm:grid-cols-3 md:mt-24 md:gap-y-8 md:px-16">
            {section.posts.map((p, i) => (
              <li key={i} className="pick-print relative -mx-[1.25%] hover:z-10" style={{ rotate: `${((i % 3) + Math.floor(i / 3)) % 2 ? 1 : -1}deg` }}>
                <Reveal delay={(i % 3) * STAGGER} className="pick">
                  <div className="pick-picture">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1208px) 360px, (min-width: 640px) 30vw, 50vw" placeholder="blur" className="object-cover" />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Band>
      );
    case "polaroids":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <Decorations decor={section.decor} />
          <div className="relative mx-auto grid max-w-[1440px] items-center gap-16 px-6 md:grid-cols-12 md:px-16">
            <div className="relative mb-6 aspect-[4/5] md:col-span-6 md:mb-0">
              {section.photos.slice(0, PILE.length).map((p, i) => (
                <div
                  key={i}
                  className="absolute"
                  style={{ left: `${PILE[i].left}%`, top: `${PILE[i].top}%`, width: `${PILE[i].width}%`, rotate: `${PILE[i].rotate}deg` }}
                >
                  <Print picture={p} delay={i * STAGGER} sizes="(min-width: 768px) 28vw, 60vw" />
                </div>
              ))}
            </div>
            <div className="md:col-span-5 md:col-start-8">
              {section.logo && (
                <Reveal className="mb-10 md:mb-14">
                  <Image src={section.logo.src} alt={section.logo.alt} sizes="400px" className="h-auto w-64 md:w-80" />
                </Reveal>
              )}
              <HeadingText heading={section.heading} number={number} />
              {section.heading.body && (
                <Reveal delay={STAGGER} className="mt-8 max-w-md text-lg font-light leading-relaxed md:text-xl">
                  <p>{section.heading.body}</p>
                </Reveal>
              )}
            </div>
          </div>
        </Band>
      );
    case "identity":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <Decorations decor={section.decor} />
          <div className="relative mx-auto grid max-w-[1440px] items-center gap-16 px-6 md:grid-cols-12 md:px-16">
            <div className="relative pb-10 md:col-span-6">
              <Reveal variant="fade" className="w-[86%]">
                <Image src={section.cutout.src} alt={section.cutout.alt} sizes="(min-width: 768px) 42vw, 85vw" className="h-auto w-full" />
              </Reveal>
              <div className="absolute right-0 bottom-0 w-[40%] rotate-[6deg]">
                <Print picture={section.print} delay={STAGGER * 2} sizes="(min-width: 768px) 20vw, 40vw" />
              </div>
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <HeadingText heading={section.heading} number={number} />
              {section.heading.body && (
                <Reveal delay={STAGGER} className="mt-8 text-lg font-light leading-relaxed md:text-xl">
                  <p>{section.heading.body}</p>
                </Reveal>
              )}
              <dl className="mt-10 border-t border-current/15">
                {section.notes.map((n, i) => (
                  <Reveal key={n.label} delay={i * 60} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-current/15 py-3 md:grid-cols-[9rem_1fr]">
                    <dt className="pt-1 text-xs uppercase tracking-[0.2em] text-(--accent)">{n.label}</dt>
                    <dd>{n.value}</dd>
                  </Reveal>
                ))}
              </dl>
              {/* "Note styled for highlighted content": a card pinned at a slight angle. */}
              <Reveal variant="drop" delay={STAGGER} className="mt-10 rotate-1 bg-white p-6 text-ink shadow-[0_16px_30px_-12px_rgba(0,0,0,0.25)] md:p-8">
                <p className="font-instrument text-3xl italic text-(--accent)">Colours</p>
                <ul className="mt-6 grid grid-cols-3 gap-4">
                  {section.palette.map((c) => (
                    <li key={c.hex} className="text-center">
                      <span className="mx-auto block size-14 rounded-full ring-1 ring-black/10 md:size-16" style={{ backgroundColor: c.hex }} />
                      <span className="mt-3 block text-sm">{c.name}</span>
                      <span className="block text-xs uppercase tracking-wider text-ink/60">{c.hex}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </Band>
      );
    case "board":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <Decorations decor={section.decor} />
          <SectionHeading heading={section.heading} number={number} />
          {section.highlights && (
            <div className="relative mt-14 md:mt-20">
              <Marquee items={section.highlights} round />
            </div>
          )}
          <div className="relative mx-auto mt-14 grid max-w-[1440px] grid-cols-1 items-end gap-x-6 gap-y-14 px-6 sm:grid-cols-2 md:mt-20 md:grid-cols-12 md:gap-x-8 md:px-16">
            {section.tiles.map((tile, i) => (
              <figure key={i} className="min-w-0 md:col-span-(--span)" style={{ "--span": tile.span } as CSSProperties}>
                <TileView tile={tile} index={i} />
                {tile.label && (
                  <Reveal as="figcaption" delay={STAGGER} className="mt-4 text-xs uppercase tracking-[0.2em] text-(--accent) md:text-sm">
                    {tile.label}
                  </Reveal>
                )}
              </figure>
            ))}
          </div>
        </Band>
      );
    case "accounts":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <Reveal variant="fade" delay={STAGGER}>
            <Accounts accounts={section.accounts} />
          </Reveal>
        </Band>
      );
    case "gallery":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <Reveal variant="fade" delay={STAGGER}>
            <Gallery albums={section.albums} />
          </Reveal>
        </Band>
      );
    case "reels":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <ul className="relative mx-auto mt-16 grid max-w-[1180px] grid-cols-1 gap-12 px-6 sm:grid-cols-3 sm:gap-6 md:mt-24 md:gap-10 md:px-16">
            {section.reels.map((r, i) => (
              <li key={r.url} className="mx-auto w-full max-w-[360px]">
                <Reveal variant="image" delay={i * STAGGER} className="shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)]">
                  {/* Figma: each cover links to the video; on hover a dark overlay (Overlay → State=Hover,
                      #1c1c1c at 80%, Smart Animate) says "Click to Visit and Play the Video". */}
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block aspect-[9/16] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
                  >
                    <Image
                      src={r.cover.src}
                      alt={r.cover.alt}
                      fill
                      sizes="(min-width: 640px) 30vw, 90vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {/* A play badge, so the link reads as a video on touch screens too. */}
                    <span aria-hidden className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm">
                      <svg viewBox="0 0 24 24" className="ml-0.5 size-5" fill="currentColor">
                        <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z" />
                      </svg>
                    </span>
                    <span
                      aria-hidden
                      className="absolute inset-0 grid place-items-center bg-ink/80 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <span className="flex translate-y-3 items-center gap-2 px-6 text-center text-sm font-medium text-white transition-transform duration-500 ease-out group-hover:translate-y-0 md:text-base">
                        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10l4.3.9a2 2 0 0 1 1.6 2.2l-.6 4.4a3 3 0 0 1-3 2.5h-3.4a3 3 0 0 1-2.4-1.2L5.6 15a1.5 1.5 0 0 1 2.2-2L9 14" />
                        </svg>
                        Click to visit and play the video
                      </span>
                    </span>
                    <span className="sr-only">
                      Watch “{r.title}” on {r.source} (opens in a new tab)
                    </span>
                  </a>
                </Reveal>
                <Reveal delay={i * STAGGER + 80} className="mt-5">
                  <p className="text-lg font-medium leading-snug">{r.title}</p>
                  <p aria-hidden className="mt-1 text-sm text-(--accent)">
                    Watch on {r.source} ↗
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Band>
      );
    case "people":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <ul className="relative mx-auto mt-16 grid max-w-[1440px] grid-cols-2 gap-3 px-6 md:mt-24 md:grid-cols-4 md:gap-6 md:px-16">
            {section.people.map((p, i) => (
              <li key={p.name}>
                {/* Figma: each tile dissolves through its photos, the tiles starting one after another. */}
                <Reveal as="figure" variant="image" delay={(i % 4) * STAGGER} className="relative">
                  <Slideshow frames={p.photos} interval={PEOPLE_MS} offset={i * 500} sizes="(min-width: 768px) 25vw, 50vw" className="aspect-[3/4]" />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-black/65 to-transparent px-3 pt-12 pb-3 text-sm font-medium text-white md:px-4 md:pb-4 md:text-base">
                    {p.name}
                  </figcaption>
                </Reveal>
              </li>
            ))}
          </ul>
        </Band>
      );
    case "devices":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <div className="relative mx-auto mt-12 grid max-w-[1440px] grid-cols-1 gap-16 px-6 sm:grid-cols-2 sm:gap-8 md:mt-16 md:px-16">
            {section.screens.map((s, i) => (
              <Reveal key={s.label} variant="rise" delay={i * STAGGER}>
                {/* Figma: the hovered device grows a little (Smart Animate) and a click opens the prototype. */}
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-(--accent)"
                >
                  <span className="block text-xs uppercase tracking-[0.2em] text-(--accent) md:text-sm">{s.label}</span>
                  <Image
                    src={s.picture.src}
                    alt={s.picture.alt}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="mt-2 h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="inline-flex items-center gap-2 border-b border-current/40 pb-1 transition-colors group-hover:border-current">
                    View the {s.label.toLowerCase()} prototype <span aria-hidden>↗</span>
                    <span className="sr-only">(opens Figma in a new tab)</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </Band>
      );
    case "film": {
      const { width, height } = section.clip.poster;
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <div className={`relative mx-auto mt-12 px-6 md:mt-16 md:px-16 ${section.crop ? "max-w-[1180px]" : "max-w-[1440px]"}`}>
            <Reveal variant="image" className="relative overflow-hidden" style={{ aspectRatio: section.crop ?? `${width} / ${height}` }}>
              <AutoplayVideo src={section.clip.src} poster={section.clip.poster.src} label={section.clip.alt} className="size-full object-cover" />
            </Reveal>
          </div>
        </Band>
      );
    }
    case "construction":
      return (
        <Band theme={section.theme} className="pt-24 md:pt-36">
          <SectionHeading heading={section.heading} number={number} />
          {/* Edge to edge: the grid runs the full width of the screen, as in the original 16:9 render. */}
          <Reveal variant="fade" className="mt-8 md:mt-12">
            <Construction section={section} />
          </Reveal>
        </Band>
      );
    case "emblem": {
      const [left, right] = section.sides;
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          {/* Figma "Logo Animation": the animated mark in a circle between the orange and green wordmarks. */}
          <div className="relative mx-auto mt-16 grid max-w-[1440px] grid-cols-2 items-center gap-x-8 gap-y-14 px-6 md:mt-24 md:grid-cols-[1fr_auto_1fr] md:gap-x-14 md:px-16">
            <Reveal variant="drop" className="col-span-2 mx-auto w-[68vw] max-w-[380px] md:col-span-1 md:col-start-2 md:row-start-1 md:w-[27vw]">
              <div className="aspect-square overflow-hidden rounded-full bg-white shadow-[0_30px_60px_-24px_rgba(0,0,0,0.35)]">
                <AutoplayVideo src={section.clip.src} poster={section.clip.poster.src} label={section.clip.alt} className="size-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={STAGGER} className="md:col-start-1 md:row-start-1 md:justify-self-end">
              <Image src={left.src} alt={left.alt} sizes="300px" className="h-auto w-full max-w-[300px]" />
            </Reveal>
            <Reveal delay={STAGGER * 2} className="md:col-start-3 md:row-start-1">
              <Image src={right.src} alt={right.alt} sizes="300px" className="h-auto w-full max-w-[300px]" />
            </Reveal>
          </div>
        </Band>
      );
    }
    case "parts":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <ul className="relative mx-auto mt-16 grid max-w-[1180px] grid-cols-1 gap-16 px-6 sm:grid-cols-3 sm:gap-8 md:mt-24 md:px-16">
            {section.parts.map((p, i) => (
              <Reveal as="li" key={p.label} delay={i * STAGGER} className="group text-center">
                <Image
                  src={p.picture.src}
                  alt={p.picture.alt}
                  sizes="180px"
                  className="mx-auto h-auto w-36 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6 md:w-44"
                />
                <p className="mt-8 font-instrument text-3xl italic text-(--accent) md:text-4xl">{p.label}</p>
                <p className="mx-auto mt-3 max-w-xs text-base font-light leading-relaxed opacity-85 md:text-lg">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </Band>
      );
    case "palette":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <Palette main={section.main} families={section.families} />
        </Band>
      );
    case "motifs": {
      // Each icon gets the next colour in the list, so neighbours differ.
      const starts = section.groups.map((_, gi) => section.groups.slice(0, gi).reduce((n, g) => n + g.motifs.length, 0));
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          {/* Figma "Graphic Elements": each group's motifs, the photo above and the icon drawn from it below. */}
          <ul className="relative mx-auto mt-16 flex max-w-[1440px] flex-wrap gap-x-6 gap-y-12 px-6 md:mt-24 md:gap-x-10 md:gap-y-16 md:px-16">
            {section.groups.map((g, gi) => (
              <li key={g.name} className="border-l border-current/15 pl-4 md:pl-6">
                <Reveal as="p" delay={(gi % 4) * 80} className="text-xs uppercase tracking-[0.2em] text-(--accent) md:text-sm">
                  {g.name}
                </Reveal>
                <ul className="mt-4 flex gap-3 md:gap-5">
                  {g.motifs.map((m, k) => (
                    <li key={k}>
                      <Reveal
                        as="figure"
                        variant="drop"
                        delay={(gi % 4) * 80 + k * 60}
                        className="group w-16 md:w-20"
                        style={{ "--c": section.colors[(starts[gi] + k) % section.colors.length] } as CSSProperties}
                      >
                        <div className="overflow-hidden rounded-md ring-1 ring-black/10">
                          <Image
                            src={m.photo.src}
                            alt={m.photo.alt}
                            sizes="80px"
                            className="block aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                          />
                        </div>
                        {/* The icon is an SVG used as a mask, so it can take the brand colour on hover. */}
                        <span
                          role="img"
                          aria-label={`${g.name} icon drawn from it`}
                          className="mt-3 block aspect-square w-full bg-current transition-[background-color,scale] duration-300 ease-out group-hover:scale-110 group-hover:bg-(--c)"
                          style={{
                            maskImage: `url(${m.icon.src})`,
                            WebkitMaskImage: `url(${m.icon.src})`,
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskPosition: "center",
                          }}
                        />
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Band>
      );
    }
    case "flipbook":
      return (
        <>
          {section.heading && section.theme && (
            <Band theme={section.theme} className="pt-24 pb-16 md:pt-36 md:pb-24">
              <SectionHeading heading={section.heading} number={number} />
            </Band>
          )}
          <section className="relative overflow-hidden" style={{ backgroundColor: section.theme?.bg }}>
            <Reveal variant="fade">
              <Flipbook frames={section.frames} interval={section.interval} label={section.heading?.eyebrow.toLowerCase() ?? "animation"} />
            </Reveal>
          </section>
        </>
      );
    case "zones":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <Reveal variant="fade" delay={STAGGER}>
            <Zones zones={section.zones} interval={section.interval} />
          </Reveal>
        </Band>
      );
    case "strip":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <SectionHeading heading={section.heading} number={number} />
          <Reveal variant="fade" delay={STAGGER} className="mt-16 pb-16 md:mt-24">
            <Strip pictures={section.pictures} duration={section.duration} label={section.heading.eyebrow.toLowerCase()} />
          </Reveal>
        </Band>
      );
    case "statement":
      return (
        <Band theme={section.theme} className="py-28 md:py-44">
          <Decorations decor={section.decor} />
          <div className="relative mx-auto max-w-[1440px] px-6 md:px-16">
            <Reveal as="p" className="text-xs uppercase tracking-[0.25em] text-(--accent) md:text-sm">
              {section.eyebrow}
            </Reveal>
            <Reveal as="p" delay={80} className="mt-6 max-w-5xl font-instrument text-4xl italic leading-[1.08] md:text-7xl">
              {section.text}
            </Reveal>
          </div>
        </Band>
      );
  }
}

// ---------- Cover, intro and outro ----------

export function CaseStudyCover({ picture }: { picture: CaseStudy["cover"] }) {
  if ("mark" in picture)
    return (
      <section className="relative flex h-[70svh] items-center justify-center overflow-hidden md:h-svh" style={{ backgroundColor: picture.bg }}>
        <Image
          src={picture.mark.src}
          alt={picture.mark.alt}
          preload
          fetchPriority="high"
          className="h-auto w-[52vw] max-w-[340px] motion-safe:animate-[grow-from-dot_800ms_cubic-bezier(0,0,0.58,1)_200ms_both] md:w-[24vw]"
        />
      </section>
    );
  return (
    <section className="relative h-[70svh] overflow-hidden bg-ink md:h-svh">
      <Reveal variant="image" className="absolute inset-0 overflow-hidden">
        <div className="parallax absolute inset-x-0 -inset-y-[10%]">
          <Image
            src={picture.src}
            alt={picture.alt}
            fill
            sizes="100vw"
            preload
            fetchPriority="high"
            placeholder="blur"
            className="object-cover"
            style={{ objectPosition: picture.position }}
          />
        </div>
      </Reveal>
    </section>
  );
}

export function CaseStudyIntro({ name, study }: { name: string; study: CaseStudy }) {
  const { lead, facts, feature, gallery } = study.intro;
  return (
    <section className="py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 md:grid-cols-12 md:px-16">
        <div className="md:col-span-5">
          <Reveal as="p" className="text-xs uppercase tracking-[0.25em] text-white/60 md:text-sm">
            Case study
          </Reveal>
          <Reveal as="h1" delay={80} className="mt-4 font-instrument text-7xl italic leading-[0.9] text-orange md:text-9xl">
            {name}
          </Reveal>
        </div>
        <div className="space-y-6 md:col-span-6 md:col-start-7 md:pt-12">
          {lead.map((p, i) => (
            <Reveal key={i} as="p" delay={160 + i * 80} className="text-lg font-light leading-relaxed text-white/85 md:text-xl">
              {p}
            </Reveal>
          ))}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/15 pt-8">
            {facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 60}>
                <dt className="text-xs uppercase tracking-[0.2em] text-white/50">{f.label}</dt>
                <dd className="mt-2 text-base md:text-lg">{f.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>

      {(feature || gallery) && (
        <div className="mx-auto mt-20 max-w-[1440px] px-6 md:mt-32 md:px-16">
          {feature && <Shot picture={feature} sizes="(min-width: 1440px) 1312px, 100vw" />}
          {gallery && (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3 md:mt-8 md:gap-8">
              {gallery.map((p, i) => (
                <Shot key={i} picture={p} delay={i * STAGGER} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[3/2]" fill />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export function CaseStudyOutro({ study }: { study: CaseStudy }) {
  const { theme, logo, devices, decor } = study.outro;
  return (
    <Band theme={theme} className="py-24 md:py-36">
      <Decorations decor={decor} />
      <div className="relative mx-auto grid max-w-[1440px] items-end gap-16 px-6 md:grid-cols-12 md:px-16">
        <div className="md:col-span-5">
          <Reveal>
            <Image src={logo.src} alt={logo.alt} sizes="160px" className="h-24 w-auto md:h-32" />
          </Reveal>
          <Reveal as="p" delay={STAGGER} className="mt-8 font-instrument text-6xl italic leading-[0.95] md:text-8xl" style={{ color: theme.accent }}>
            Thank you for watching
          </Reveal>
        </div>
        {devices && (
          <div className="relative flex justify-center gap-6 md:col-span-7 md:gap-12">
            {devices.map((d, i) => (
              <Reveal
                key={i}
                delay={i * STAGGER * 2}
                className={`w-[44%] max-w-[280px] ${i % 2 ? "translate-y-10 rotate-[5deg] md:translate-y-20" : "-rotate-[5deg]"}`}
              >
                <Image src={d.src} alt={d.alt} sizes="(min-width: 768px) 280px, 44vw" className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]" />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </Band>
  );
}

// ---------- Building blocks ----------

function Band({
  theme,
  className = "",
  backdrop,
  children,
}: {
  theme: Theme;
  className?: string;
  /** Drawn behind the content across the whole band, padding included. */
  backdrop?: ReactNode;
  children: ReactNode;
}) {
  return (
    // isolate: decorations placed behind the content (-z-10) still sit above the band's colour.
    <section className={`relative isolate overflow-hidden ${className}`} style={{ backgroundColor: theme.bg, color: theme.text }}>
      {theme.texture && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 mix-blend-multiply"
          style={{ backgroundImage: `url(${halftone.src})`, backgroundSize: "540px" }}
        />
      )}
      {backdrop}
      <div className="relative" style={{ "--accent": theme.accent, "--bg": theme.bg } as CSSProperties}>
        {children}
      </div>
    </section>
  );
}

function HeadingText({ heading, number }: { heading: Heading; number: number }) {
  return (
    <>
      <Reveal as="p" className="text-xs uppercase tracking-[0.25em] text-(--accent) md:text-sm">
        <span className="tabular-nums">{String(number).padStart(2, "0")}</span>
        <span className="mx-3 opacity-50">/</span>
        {heading.eyebrow}
      </Reveal>
      <Reveal as="h2" delay={80} className="mt-4 font-instrument text-5xl italic leading-[0.95] text-(--accent) md:text-7xl">
        {heading.title}
      </Reveal>
    </>
  );
}

function SectionHeading({ heading, number }: { heading: Heading; number: number }) {
  return (
    <div className="mx-auto grid max-w-[1440px] gap-8 px-6 md:grid-cols-12 md:px-16">
      <div className="md:col-span-6">
        <HeadingText heading={heading} number={number} />
      </div>
      {heading.body && (
        <Reveal delay={STAGGER} className="max-w-xl text-lg font-light leading-relaxed md:col-span-5 md:col-start-8 md:self-end md:text-xl">
          <p>{heading.body}</p>
        </Reveal>
      )}
    </div>
  );
}

/** A picture that wipes in. `fill` crops it to the box given in className (e.g. an aspect ratio). */
function Shot({
  picture,
  delay = 0,
  className = "",
  sizes = "(min-width: 640px) 50vw, 100vw",
  shadow = false,
  fill = false,
}: {
  picture: Picture;
  delay?: number;
  className?: string;
  sizes?: string;
  shadow?: boolean;
  fill?: boolean;
}) {
  return (
    <Reveal
      variant="image"
      delay={delay}
      className={`relative overflow-hidden ${shadow ? "shadow-[0_18px_40px_-12px_rgba(0,0,0,0.3)]" : ""} ${className}`}
    >
      {fill ? (
        <Image src={picture.src} alt={picture.alt} fill sizes={sizes} placeholder="blur" className="object-cover" />
      ) : (
        <Image src={picture.src} alt={picture.alt} sizes={sizes} placeholder="blur" className="block h-auto w-full" />
      )}
    </Reveal>
  );
}

/** A photo printed with a white border, thicker at the bottom (Figma: "Photo frame styled image"). */
function Print({ picture, delay, sizes }: { picture: Picture; delay: number; sizes: string }) {
  return (
    <Reveal variant="drop" delay={delay} className="bg-white p-[3.5%] pb-[12%] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.3)]">
      <Image src={picture.src} alt={picture.alt} sizes={sizes} placeholder="blur" className="block h-auto w-full" />
    </Reveal>
  );
}

/** One piece on a board: a picture, pictures taking turns (Figma: After delay → next variant), or a page to scroll. */
function TileView({ tile, index }: { tile: Tile; index: number }) {
  const sizes = `(min-width: 768px) ${Math.round((tile.span / 12) * 100)}vw, (min-width: 640px) 50vw, 100vw`;
  const shadow = "shadow-[0_18px_40px_-12px_rgba(0,0,0,0.3)]";
  const delay = (index % 3) * STAGGER;

  if ("frames" in tile) {
    const { width, height } = tile.frames[0].src;
    return (
      <Reveal variant="image" delay={delay} className={tile.cutout ? "" : shadow}>
        <div style={{ aspectRatio: `${width} / ${height}` }}>
          <Slideshow frames={tile.frames} interval={TILE_MS} offset={index * 600} sizes={sizes} className="size-full" />
        </div>
      </Reveal>
    );
  }
  if ("page" in tile) {
    return (
      <Reveal variant="image" delay={delay} className={shadow}>
        <ScrollWindow picture={tile.page} ratio={tile.window} sizes={sizes} />
      </Reveal>
    );
  }
  if (tile.cutout) {
    // Transparent mockups keep their own shape; tall ones are capped so they never outgrow the screen.
    return (
      <Reveal variant="drop" delay={delay}>
        <Image src={tile.picture.src} alt={tile.picture.alt} sizes={sizes} className="mx-auto h-auto max-h-[80svh] w-auto max-w-full" />
      </Reveal>
    );
  }
  return <Shot picture={tile.picture} delay={delay} sizes={sizes} shadow />;
}

// Where each print lands in a pile, in % of the pile's box (4:5), with its tilt in degrees.
// Landscape and portrait slots alternate, as in Figma's "Empower Her - Overview".
const PILE = [
  { left: 0, top: 3, width: 60, rotate: -5 },
  { left: 54, top: 0, width: 42, rotate: 4 },
  { left: 6, top: 37, width: 58, rotate: 3 },
  { left: 58, top: 40, width: 40, rotate: -6 },
  { left: 18, top: 62, width: 58, rotate: -2 },
];

function FullBleed({ picture, bg, whole }: { picture: Picture; bg?: string; whole?: boolean }) {
  const { width, height } = picture.src;
  return (
    <section className="relative overflow-hidden" style={{ aspectRatio: `${width} / ${height}`, backgroundColor: bg }}>
      <Reveal variant="image" className="absolute inset-0 overflow-hidden">
        <div className={whole ? "absolute inset-0" : "parallax absolute inset-x-0 -inset-y-[8%]"}>
          <Image src={picture.src} alt={picture.alt} fill sizes="100vw" placeholder="blur" className="object-cover" />
        </div>
      </Reveal>
    </section>
  );
}

/**
 * A pattern strip down the side of a band, scrolling up forever (Figma: SMF "Batik Animation").
 * `src` is one repeat of the pattern; the strip moves exactly one repeat per cycle, so it loops seamlessly.
 */
function Ribbon({ src }: { src: StaticImageData }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-0 w-(--w) overflow-hidden [--w:40px] md:left-12 md:[--w:110px]"
      style={{ "--tile": `calc(var(--w) * ${src.height / src.width})` } as CSSProperties}
    >
      <div
        className="absolute inset-x-0 top-0 motion-safe:animate-ribbon"
        style={{
          height: "calc(100% + var(--tile))",
          backgroundImage: `url(${src.src})`,
          backgroundSize: "100% var(--tile)",
          backgroundRepeat: "repeat-y",
        }}
      />
    </div>
  );
}

/**
 * Pictures sliding past in a loop (Figma: SMF "Stories" carousel). `round` shows them as Instagram
 * highlight covers. Pauses under the mouse; with reduced motion it stands still and scrolls by hand.
 */
function Marquee({ items, round = false }: { items: Picture[]; round?: boolean }) {
  const strip = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className={`flex shrink-0 ${round ? "gap-4 pr-4 md:gap-8 md:pr-8" : "gap-4 pr-4 md:gap-6 md:pr-6"}`}>
      {items.map((p, i) => (
        <li
          key={i}
          className={`shrink-0 overflow-hidden ${round ? "w-24 rounded-full ring-2 ring-(--accent) ring-offset-4 ring-offset-(--bg) md:w-32" : "w-36 rounded-xl sm:w-44 md:w-52"}`}
        >
          <Image src={p.src} alt={copy ? "" : p.alt} sizes={round ? "128px" : "208px"} placeholder="blur" draggable={false} className="h-auto w-full select-none" />
        </li>
      ))}
    </ul>
  );
  return (
    <Reveal
      variant="fade"
      className="group overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto"
    >
      <div className="flex w-max group-hover:[animation-play-state:paused] motion-safe:animate-marquee" style={{ animationDuration: `${items.length * (round ? 3 : 5)}s` }}>
        {strip(false)}
        {strip(true)}
      </div>
    </Reveal>
  );
}

const corners: Record<Decor["corner"], string> = {
  "top-right": "-top-[12%] -right-[10%] md:-top-24 md:-right-24",
  "top-left": "-top-[12%] -left-[10%] md:-top-24 md:-left-24",
  "bottom-right": "-bottom-[12%] -right-[10%] md:-bottom-24 md:-right-24",
  "bottom-left": "-bottom-[12%] -left-[10%] md:-bottom-24 md:-left-24",
};

const insetCorners: Record<Decor["corner"], string> = {
  "top-right": "-top-20 right-4 md:-top-24 md:right-10",
  "top-left": "-top-20 left-4 md:-top-24 md:left-10",
  "bottom-right": "-bottom-20 right-4 md:-bottom-24 md:right-10",
  "bottom-left": "-bottom-20 left-4 md:-bottom-24 md:left-10",
};

/** Patterns and doodles from the Figma frames, at the corners, drifting gently. */
function Decorations({ decor }: { decor?: Decor[] }) {
  if (!decor) return null;
  return (
    <>
      {decor.map((d, i) => {
        if (d.offset || d.at) return <PlacedDecor key={i} d={d} />;
        return (
        <Reveal
          key={i}
          variant="fade"
          delay={300}
          aria-hidden
          className={`pointer-events-none absolute ${d.inset ? `w-[40vw] ${insetCorners[d.corner]}` : `w-[45vw] ${corners[d.corner]}`}`}
          style={{ maxWidth: d.size ?? 428 }}
        >
          <div style={{ rotate: `${d.rotate ?? 0}deg` }}>
            <Image
              src={d.src}
              alt=""
              unoptimized
              className="h-auto w-full motion-safe:animate-float"
              style={{ animationDelay: `${-i * 2.5}s`, animationDuration: "9s" }}
            />
          </div>
        </Reveal>
        );
      })}
    </>
  );
}

/**
 * A whole decoration placed by its centre, as in the Figma frame, with the section cutting off what
 * falls outside. A one-colour SVG can be repainted (`color`) by using it as a mask.
 */
function PlacedDecor({ d }: { d: Decor }) {
  const [vertical, horizontal] = d.corner.split("-") as ["top" | "bottom", "left" | "right"];
  const [ox, oy] = d.offset ?? [0, 0];
  // Anchor the box at the corner, then move its centre onto the corner and `offset` widths inwards.
  const anchor: CSSProperties = d.at
    ? { left: d.at.x, top: d.at.y }
    : { [vertical]: 0, [horizontal]: 0 };
  const shift = d.at
    ? "-50% -50%"
    : `${(horizontal === "right" ? 1 : -1) * (50 - ox * 100)}% ${(vertical === "bottom" ? 1 : -1) * (50 - oy * 100)}%`;
  const art = d.color ? (
    <div
      className="aspect-square w-full"
      style={{
        backgroundColor: d.color,
        maskImage: `url(${d.src.src})`,
        maskSize: "100% 100%",
        WebkitMaskImage: `url(${d.src.src})`,
        WebkitMaskSize: "100% 100%",
      }}
    />
  ) : (
    <Image src={d.src} alt="" unoptimized className="h-auto w-full" />
  );
  return (
    <Reveal
      variant="fade"
      delay={300}
      aria-hidden
      // Behind the content, as in Figma, so it never covers text or pictures.
      className="pointer-events-none absolute -z-10 w-[45vw] md:w-[29.7vw]"
      style={{ ...anchor, maxWidth: d.size ?? 428 }}
    >
      <div style={{ translate: shift, rotate: `${d.rotate ?? 0}deg` }}>
        <div className={d.spin ? "motion-safe:animate-turn" : "motion-safe:animate-float"} style={d.spin ? undefined : { animationDuration: "9s" }}>
          {art}
        </div>
      </div>
    </Reveal>
  );
}

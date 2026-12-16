import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import halftone from "@/assets/images/textures/halftone.png";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudy, Decor, Heading, Picture, Section, Theme } from "@/content/case-studies/types";
import { AutoplayVideo } from "./AutoplayVideo";
import { Carousel } from "./Carousel";

// Layouts for each section kind in content/case-studies/types.ts. Every picture and text block
// animates in as it scrolls into view (components/motion/Reveal.tsx); items in a grid are staggered.

const STAGGER = 120;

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
          <FullBleed picture={section.picture} bg={section.theme?.bg} />
        </>
      );
    case "logos":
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
    case "staggered":
      return (
        <Band theme={section.theme} className="py-24 md:py-36">
          <Decorations decor={section.decor} />
          <SectionHeading heading={section.heading} number={number} />
          <div className="relative mx-auto mt-16 grid max-w-[1440px] grid-cols-1 gap-6 px-6 sm:grid-cols-2 md:mt-24 md:gap-16 md:px-16">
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
            <div className="md:col-span-5">
              <HeadingText heading={section.heading} number={number} />
              {section.heading.body && (
                <Reveal delay={STAGGER} className="mt-8 max-w-md text-lg font-light leading-relaxed md:text-xl">
                  <p>{section.heading.body}</p>
                </Reveal>
              )}
            </div>
            <Shot picture={section.picture} className="md:col-span-6 md:col-start-7" sizes="(min-width: 768px) 45vw, 100vw" />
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
  }
}

// ---------- Cover, intro and outro ----------

export function CaseStudyCover({ picture }: { picture: Picture }) {
  return (
    <section className="relative h-[70svh] overflow-hidden bg-ink md:h-svh">
      <Reveal variant="image" className="absolute inset-0 overflow-hidden">
        <div className="parallax absolute inset-x-0 -inset-y-[10%]">
          <Image src={picture.src} alt={picture.alt} fill sizes="100vw" preload fetchPriority="high" placeholder="blur" className="object-cover" />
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

      <div className="mx-auto mt-20 max-w-[1440px] px-6 md:mt-32 md:px-16">
        <Shot picture={feature} sizes="(min-width: 1440px) 1312px, 100vw" />
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3 md:mt-8 md:gap-8">
          {gallery.map((p, i) => (
            <Shot key={i} picture={p} delay={i * STAGGER} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[3/2]" fill />
          ))}
        </div>
      </div>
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

function Band({ theme, className = "", children }: { theme: Theme; className?: string; children: ReactNode }) {
  return (
    <section className={`relative overflow-hidden ${className}`} style={{ backgroundColor: theme.bg, color: theme.text }}>
      {theme.texture && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 mix-blend-multiply"
          style={{ backgroundImage: `url(${halftone.src})`, backgroundSize: "540px" }}
        />
      )}
      <div className="relative" style={{ "--accent": theme.accent } as CSSProperties}>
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

function FullBleed({ picture, bg }: { picture: Picture; bg?: string }) {
  const { width, height } = picture.src;
  return (
    <section className="relative overflow-hidden" style={{ aspectRatio: `${width} / ${height}`, backgroundColor: bg }}>
      <Reveal variant="image" className="absolute inset-0 overflow-hidden">
        <div className="parallax absolute inset-x-0 -inset-y-[8%]">
          <Image src={picture.src} alt={picture.alt} fill sizes="100vw" placeholder="blur" className="object-cover" />
        </div>
      </Reveal>
    </section>
  );
}

const corners: Record<Decor["corner"], string> = {
  "top-right": "-top-[12%] -right-[10%] md:-top-24 md:-right-24",
  "top-left": "-top-[12%] -left-[10%] md:-top-24 md:-left-24",
  "bottom-right": "-bottom-[12%] -right-[10%] md:-bottom-24 md:-right-24",
  "bottom-left": "-bottom-[12%] -left-[10%] md:-bottom-24 md:-left-24",
};

/** Sun patterns from the Figma frames, half off the edge, drifting gently. */
function Decorations({ decor }: { decor?: Decor[] }) {
  if (!decor) return null;
  return (
    <>
      {decor.map((d, i) => (
        <Reveal
          key={i}
          variant="fade"
          delay={300}
          aria-hidden
          className={`pointer-events-none absolute w-[45vw] max-w-[428px] ${corners[d.corner]}`}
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
      ))}
    </>
  );
}

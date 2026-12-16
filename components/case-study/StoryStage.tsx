"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Picture, Profile } from "@/content/case-studies/types";
import { Reveal } from "@/components/motion/Reveal";

// A phone playing Instagram stories beside a strip of the same stories sliding left in a loop
// (Figma: SMF "Stories" carousel on "IG Stories/User default"). Both run on one clock, the strip's
// CSS animation: a story goes up on the phone the moment its card has slid completely out of the
// strip's left edge, and its progress bar fills in the time the next card takes to follow it. So
// holding the strip (hover) holds the phone, and tapping the phone moves the strip on to the next story.
// For reduced motion the strip stands still and scrolls by hand, and the phone changes on tap only.

/** Milliseconds per story: the strip moves one card along in this time. */
const STORY_MS = 5000;

const mod = (n: number, m: number) => ((n % m) + m) % m;

export function StoryStage({ frame, profile, stories }: { frame: Picture; profile: Profile; stories: Picture[] }) {
  const count = stories.length;
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => {
      io.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  /**
   * Where the clock is, in stories: the strip's time over one story, less the part of a card's width
   * (card / card-plus-gap) it moves before the first card is fully out. Its whole part is the story up,
   * its fraction the progress bar.
   */
  const measure = () => {
    const anim = track.current?.getAnimations()[0];
    const cards = track.current?.querySelectorAll("li");
    if (!anim || !cards || cards.length < 2) return null;
    const stride = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    const share = cards[0].getBoundingClientRect().width / stride;
    const t = Number(anim.currentTime ?? 0);
    return { anim, at: t / STORY_MS - share, share };
  };

  // Start with the first card just gone into the phone, so the phone opens on story 1.
  useEffect(() => {
    if (reduced) return;
    const m = measure();
    if (m) m.anim.currentTime = m.share * STORY_MS;
  }, [reduced]);

  // Hold the strip (and so the phone) under the mouse and off screen. Done on the animation itself:
  // a class can't, as the motion-safe marquee rule comes later in the stylesheet and wins.
  useEffect(() => {
    const anim = track.current?.getAnimations()[0];
    if (!anim) return;
    if (held || !visible) anim.pause();
    else anim.play();
  }, [held, visible, reduced]);

  // Follow the strip while on screen.
  useEffect(() => {
    if (reduced || !visible) return;
    let frameId = 0;
    let shown = -2;
    const step = () => {
      const m = measure();
      if (m) {
        const k = mod(Math.floor(m.at), count);
        if (k !== shown) {
          setIndex((i) => {
            if (i !== k) setPrevious(i);
            return k;
          });
          shown = k;
        }
        if (bar.current) bar.current.style.scale = `${m.at - Math.floor(m.at)} 1`;
      }
      frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [reduced, visible, count]);

  // Tap: on to the next story, and the strip to the moment it would have got there.
  const next = () => {
    if (reduced) {
      setPrevious(index);
      setIndex((i) => (i + 1) % count);
      return;
    }
    const m = measure();
    if (!m) return;
    const target = (Math.floor(m.at) + 1 + m.share) * STORY_MS;
    m.anim.currentTime = mod(target, count * STORY_MS) + 1;
  };

  const hold = {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setHeld(true),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && setHeld(false),
  };

  const strip = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 gap-4 pr-4 md:gap-6 md:pr-6">
      {stories.map((p, i) => (
        <li key={i} className="w-36 shrink-0 overflow-hidden rounded-xl sm:w-44 md:w-52">
          <Image src={p.src} alt={copy ? "" : p.alt} sizes="208px" placeholder="blur" draggable={false} className="h-auto w-full select-none" />
        </li>
      ))}
    </ul>
  );

  return (
    // grid-cols-1 (a column that may shrink) and min-w-0 keep the strip from widening the column.
    <div ref={root} className="relative mx-auto mt-16 grid max-w-[1440px] grid-cols-1 items-center gap-12 md:mt-24 md:grid-cols-12 md:gap-8 md:pl-16">
      <Reveal variant="drop" className="mx-auto w-[68vw] max-w-[320px] md:col-span-4 md:w-full">
        <div className="@container relative aspect-[541/1086]" {...hold}>
          {/* The screen, measured from the transparent area of the frame picture. */}
          <div
            className="absolute flex flex-col overflow-hidden rounded-[13%/6%] bg-black text-white"
            style={{ left: "7.02%", top: "2.49%", width: "85.77%", height: "92.54%" }}
          >
            <div className="flex h-[5.6%] shrink-0 items-center px-[9%] text-[3.6cqw] font-semibold">9:41</div>
            <div className="relative aspect-[9/16] w-full shrink-0 overflow-hidden rounded-[3cqw]">
              {stories.map((f, k) => (
                <Image
                  key={k}
                  src={f.src}
                  alt={k === index ? f.alt : ""}
                  aria-hidden={k !== index || undefined}
                  fill
                  sizes="300px"
                  placeholder={k === 0 ? "blur" : "empty"}
                  draggable={false}
                  className={`select-none object-cover ${
                    k === index ? "z-2 opacity-100 transition-opacity duration-200 ease-out" : k === previous ? "z-1 opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              {/* A light shade behind the bars, as Instagram does, so they show on pale stories. */}
              <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[14%] bg-linear-to-b from-black/30 to-transparent" />
              <div aria-hidden className="pointer-events-none absolute inset-x-[3%] top-[1.6%] z-10 flex gap-[1.5%]">
                {stories.map((_, k) => (
                  <span key={k} className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/40">
                    {k === index ? (
                      // Keyed by story, so each one's bar starts empty; the clock fills it.
                      <span key={`now-${index}`} ref={bar} className="block h-full origin-left bg-white" style={{ scale: "0 1" }} />
                    ) : (
                      <span className="block h-full origin-left bg-white" style={{ scale: k < index ? "1 1" : "0 1" }} />
                    )}
                  </span>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-0 z-10">
                <div className="flex items-center gap-[2.5cqw] px-[3.5cqw] pt-[5cqw] text-[3.4cqw]">
                  <span className="grid size-[8cqw] place-items-center rounded-full bg-white">
                    <Image src={profile.avatar.src} alt="" className="h-[55%] w-auto" />
                  </span>
                  <span className="font-semibold">{profile.handle}</span>
                  <span className="text-white/70">10h</span>
                </div>
              </div>
              <button
                type="button"
                onClick={next}
                aria-label={`Next story (showing ${index + 1} of ${count})`}
                className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
              />
            </div>
            <div aria-hidden className="flex flex-1 items-center gap-[3.5cqw] px-[3.5cqw]">
              <span className="flex-1 rounded-full border border-white/50 px-[4cqw] py-[2.2cqw] text-[3.2cqw]">Send message</span>
              <svg viewBox="0 0 24 24" className="size-[6cqw]" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" strokeLinejoin="round" />
              </svg>
              <svg viewBox="0 0 24 24" className="size-[6cqw]" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 3 3 10.5l7 2.5m11-10-8 18-3-8m11-10L10 13" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <Image src={frame.src} alt={frame.alt} fill sizes="320px" className="pointer-events-none select-none" />
        </div>
      </Reveal>
      <div className="min-w-0 md:col-span-8">
        <Reveal
          variant="fade"
          className="overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto"
        >
          <div
            ref={track}
            {...hold}
            className="flex w-max motion-safe:animate-marquee"
            style={{ animationDuration: `${count * STORY_MS}ms` }}
          >
            {strip(false)}
            {strip(true)}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

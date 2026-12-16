import Image from "next/image";
import Link from "next/link";
import ranto from "@/assets/images/home/ranto.png";
import arrow from "@/assets/icons/arrow-right.svg";
import { ProjectCover } from "@/components/ProjectCover";
import { PageTransition, SLIDE_IN } from "@/components/motion/PageTransition";
import { devProjects } from "@/content/dev-projects";
import { projects } from "@/content/projects";
import { site } from "@/lib/site";

const projectHref = (slug: string) => `/work/${slug}`;

// Desktop: where each project circle floats around the photo (same order as `projects`).
// Anchored to the left and right edges so they frame the portrait without covering the face.
const orbit = [
  "left-0 top-[2%] -rotate-12",
  "right-0 top-[5%] rotate-[10deg]",
  "left-[-4%] top-[38%] rotate-[16deg]",
  "right-[-4%] top-[42%] -rotate-[8deg]",
  "left-0 top-[72%] rotate-[8deg]",
  "right-0 top-[75%] -rotate-[14deg]",
];

// Figma "Step=1" → "Step=2": on load each circle drifts from this offset into place.
// Offsets measured from the two hero states in Figma.
const settleFrom = [
  { fx: "-4px", fy: "-49px", fr: "40deg" },
  { fx: "0px", fy: "-45px", fr: "-22deg" },
  { fx: "0px", fy: "0px", fr: "32deg" },
  { fx: "2px", fy: "66px", fr: "-16deg" },
  { fx: "0px", fy: "-81px", fr: "20deg" },
  { fx: "51px", fy: "89px", fr: "-26deg" },
];
const floatDelay = ["0s", "-1.2s", "-2.4s", "-3.6s", "-4.8s", "-6s"];

export default function Home() {
  return (
    <PageTransition>
      <main className="bg-ink text-white">
        {/* Header */}
        <header className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-16">
          <a href="#top" className="font-instrument text-3xl italic text-orange">
            Ranto.
          </a>
          <nav className="flex items-center gap-6 text-sm text-white/80">
            <a href="#work" className="hover:text-orange">Work</a>
            <a href="#code" className="hover:text-orange">Code</a>
            <a href={site.linkedin} className="hover:text-orange">LinkedIn ↗</a>
          </nav>
        </header>

        {/* Hero */}
        <section
          id="top"
          className="mx-auto grid max-w-[1440px] items-end gap-10 px-6 pt-8 md:px-16 lg:grid-cols-[1.05fr_1fr] lg:pt-4"
        >
          <div className="pb-4 lg:pb-24">
            <p className="mb-6 text-xs uppercase tracking-[0.25em] text-white/60 md:text-sm">{site.role}</p>
            <h1 className="font-instrument text-[clamp(64px,11vw,160px)] italic leading-[0.9] tracking-[-0.01em] text-orange">
              Standing out your brand?
            </h1>
            <p className="mt-8 max-w-[470px] text-lg font-extralight leading-[1.35] md:text-2xl">
              {site.intro}
            </p>
            <a
              href={site.linkedin}
              className="group mt-8 inline-flex items-center gap-6 font-instrument text-2xl italic text-orange"
            >
              View my LinkedIn
              <Image src={arrow} alt="" className="transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
            </a>
          </div>

          <div className="relative mx-auto h-[460px] w-full max-w-[640px] md:h-[620px] lg:h-[640px] xl:h-[760px]">
            {projects.map((p, i) => (
              <Link
                key={p.slug}
                href={projectHref(p.slug)}
                transitionTypes={[SLIDE_IN]}
                aria-label={`${p.name}: view project`}
                className={`group absolute z-20 hidden size-[140px] rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange lg:block xl:size-[170px] ${orbit[i]}`}
              >
                {/* 1. load: drift into place */}
                <span
                  className="block size-full motion-safe:animate-settle"
                  style={
                    {
                      "--fx": settleFrom[i].fx,
                      "--fy": settleFrom[i].fy,
                      "--fr": settleFrom[i].fr,
                    } as React.CSSProperties
                  }
                >
                  {/* 2. idle: gentle float */}
                  <span
                    className="relative block size-full overflow-hidden rounded-full bg-peach motion-safe:animate-float"
                    style={{ animationDelay: floatDelay[i] }}
                  >
                    {/* 3. hover (Figma hover variant, ease-out 0.3s): cream base, faded photo, orange in Color blend at 80% */}
                    {p.hover && (
                      <span className="absolute inset-0 isolate bg-[#fff3c8] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Image
                          src={p.hover.src}
                          alt=""
                          fill
                          sizes="170px"
                          className="object-cover"
                          style={{ opacity: p.hover.opacity }}
                        />
                        <span className="absolute inset-0 bg-[#f05623] opacity-80 mix-blend-color" />
                      </span>
                    )}
                    <span className="absolute inset-0 flex items-center justify-center p-4 text-center font-instrument text-[22px] italic leading-none text-orange xl:text-[28px]">
                      {p.name}
                    </span>
                  </span>
                </span>
              </Link>
            ))}
            <Image
              src={ranto}
              alt="Portrait of Ranto"
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 440px, 260px"
              className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-full w-auto -translate-x-1/2 object-contain lg:h-[88%]"
            />
          </div>
        </section>

        {/* Mobile and tablet: circles become a swipeable row */}
        <div className="-mt-px flex snap-x gap-3 overflow-x-auto px-6 py-6 md:px-16 lg:hidden">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={projectHref(p.slug)}
              transitionTypes={[SLIDE_IN]}
              className="flex size-28 shrink-0 snap-start items-center justify-center rounded-full bg-peach p-3 text-center font-instrument text-lg italic leading-none text-orange transition-transform duration-300 ease-out active:scale-95"
            >
              {p.name}
            </Link>
          ))}
        </div>

        {/* Design work */}
        <section id="work" className="mx-auto max-w-[1440px] scroll-mt-8 px-6 py-24 md:px-16">
          <div className="flex items-end justify-between border-b border-white/15 pb-6">
            <h2 className="font-instrument text-5xl italic text-orange md:text-7xl">Selected work</h2>
            <span className="text-sm text-white/50">Design · {String(projects.length).padStart(2, "0")}</span>
          </div>
          <ol>
            {projects.map((p, i) => (
              <li key={p.slug} className="border-b border-white/15">
                <Link
                  href={projectHref(p.slug)}
                  transitionTypes={[SLIDE_IN]}
                  className="group grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-5 py-8 md:grid-cols-[64px_1fr_300px] md:py-10"
                >
                  <span className="self-start pt-3 text-sm tabular-nums text-white/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-instrument text-4xl italic leading-none transition-colors duration-300 group-hover:text-orange md:text-7xl">
                      {p.name}
                    </span>
                    <span className="mt-3 block text-sm text-white/60">
                      {p.sector} — {p.tags.join(", ")}
                    </span>
                  </span>
                  <span className="relative col-span-2 block aspect-[4/3] overflow-hidden rounded-2xl md:col-span-1">
                    <ProjectCover
                      project={p}
                      sizes="(min-width: 768px) 300px, 100vw"
                      fallbackFont="font-instrument italic"
                      className="transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* Software development */}
        <section id="code" className="mx-auto max-w-[1440px] scroll-mt-8 px-6 pb-28 md:px-16">
          <div className="flex items-end justify-between border-b border-white/15 pb-6">
            <h2 className="font-instrument text-5xl italic text-orange md:text-7xl">Software development</h2>
            <span className="hidden text-sm text-white/50 sm:block">
              Code · {String(devProjects.length).padStart(2, "0")}
            </span>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {devProjects.map((d) => (
              <article key={d.slug} className="flex flex-col rounded-2xl border border-white/15 p-7 transition-colors duration-300 hover:border-orange">
                <span className="self-start rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">{d.status}</span>
                <h3 className="mt-6 font-instrument text-4xl italic leading-none">{d.name}</h3>
                <p className="mt-1 text-sm text-white/50">{d.client}</p>
                <p className="mt-5 text-sm leading-relaxed text-white/80">{d.summary}</p>
                {d.stack.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {d.stack.map((s) => (
                      <li key={s} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">{s}</li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto flex gap-5 pt-8 text-sm text-orange">
                  {d.liveUrl && <a href={d.liveUrl} className="hover:underline">Live site ↗</a>}
                  {d.repoUrl && <a href={d.repoUrl} className="hover:underline">GitHub ↗</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/15">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 pb-32 pt-20 md:flex-row md:items-end md:justify-between md:px-16">
            <p className="font-instrument text-[clamp(44px,7vw,104px)] italic leading-[0.95] text-orange">
              Let&apos;s make your
              <br />
              brand stand out.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={site.linkedin} className="rounded-full bg-orange-deep px-7 py-4 font-semibold text-ink transition-colors duration-300 ease-out hover:bg-peach">
                Connect on LinkedIn ↗
              </a>
              <a href={site.github} className="rounded-full border border-white/25 px-7 py-4 font-semibold text-white transition-colors duration-300 ease-out hover:border-orange hover:text-orange">
                GitHub ↗
              </a>
            </div>
          </div>
        </footer>
      </main>
    </PageTransition>
  );
}

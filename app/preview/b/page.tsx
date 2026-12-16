import type { Metadata } from "next";
import Image from "next/image";
import ranto from "@/assets/images/home/ranto.png";
import { ProjectCover } from "@/components/ProjectCover";
import { devProjects } from "@/content/dev-projects";
import { projects } from "@/content/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Direction B — Editorial paper" };

export default function DirectionB() {
  return (
    <main className="bg-cream text-ink">
      {/* Header */}
      <header className="mx-auto flex max-w-[1440px] items-center justify-between border-b border-ink/15 px-6 py-5 md:px-16">
        <a href="#top" className="font-fraunces text-lg md:text-xl">
          <span className="sm:hidden">{site.shortName}</span>
          <span className="hidden sm:inline">{site.name}</span>
        </a>
        <nav className="flex items-center gap-5 whitespace-nowrap text-sm md:gap-8">
          <a href="#work" className="hover:text-orange">Work</a>
          <a href="#code" className="hover:text-orange">Code</a>
          <a href={site.linkedin} className="hover:text-orange">LinkedIn ↗</a>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="mx-auto grid max-w-[1440px] items-end gap-12 px-6 pb-16 pt-12 md:px-16 lg:grid-cols-[1.25fr_1fr] lg:pt-20">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/60">Portfolio 2026 — {site.role}</p>
          <h1 className="mt-6 font-fraunces text-[clamp(52px,8.5vw,128px)] font-light leading-[0.95] tracking-[-0.03em]">
            Standing out
            <br />
            <em className="font-normal text-orange">your brand?</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/80">{site.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#work" className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-orange">
              See selected work ↓
            </a>
            <a href={site.linkedin} className="rounded-full border border-ink/30 px-6 py-3 text-sm font-semibold transition-colors hover:border-ink">
              LinkedIn ↗
            </a>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-t-full bg-peach">
          <Image
            src={ranto}
            alt="Portrait of Ranto"
            priority
            sizes="(min-width: 1024px) 460px, 90vw"
            className="absolute bottom-0 left-1/2 h-[94%] w-auto -translate-x-1/2 object-contain"
          />
        </div>
      </section>

      {/* Services */}
      <section className="border-y border-ink/15">
        <ul className="mx-auto grid max-w-[1440px] grid-cols-2 px-6 md:grid-cols-5 md:px-16">
          {site.services.map((s, i) => (
            <li key={s} className="flex items-baseline gap-3 border-ink/15 py-5 md:border-l md:pl-5 md:first:border-l-0 md:first:pl-0">
              <span className="text-xs tabular-nums text-orange">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-fraunces text-lg">{s}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Design work */}
      <section id="work" className="mx-auto max-w-[1440px] scroll-mt-8 px-6 py-24 md:px-16">
        <div className="mb-12 flex items-end justify-between">
          <h2 className="font-fraunces text-4xl font-light md:text-6xl">
            Selected <em className="text-orange">work</em>
          </h2>
          <span className="text-sm text-ink/60">({String(projects.length).padStart(2, "0")})</span>
        </div>
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((p, i) => {
            // First project is full width; so is the last one when it would otherwise sit alone.
            const wide = i === 0 || (i === projects.length - 1 && i % 2 === 1);
            return (
            <article key={p.slug} id={`work-${p.slug}`} className={`group ${wide ? "md:col-span-2" : ""}`}>
              <div className={`relative overflow-hidden ${wide ? "aspect-[4/3] md:aspect-[16/8]" : "aspect-[4/3]"}`}>
                <ProjectCover
                  project={p}
                  priority={i === 0}
                  sizes={wide ? "(min-width: 768px) 1312px, 100vw" : "(min-width: 768px) 640px, 100vw"}
                  fallbackFont="font-fraunces italic"
                  className="transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex flex-col gap-1 border-t border-ink/15 pt-4 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-fraunces text-2xl md:text-3xl">
                  <span className="mr-3 align-middle font-sans text-xs tabular-nums text-orange">{String(i + 1).padStart(2, "0")}</span>
                  {p.name}
                </h3>
                <p className="text-sm text-ink/60">
                  {p.sector} · {p.tags.join(", ")}
                </p>
              </div>
            </article>
            );
          })}
        </div>
      </section>

      {/* Software development */}
      <section id="code" className="mx-auto max-w-[1440px] scroll-mt-8 px-6 pb-28 md:px-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-fraunces text-4xl font-light md:text-6xl">
            Software <em className="text-orange">development</em>
          </h2>
          <span className="text-sm text-ink/60">({String(devProjects.length).padStart(2, "0")})</span>
        </div>
        <ul className="border-t border-ink/15">
          {devProjects.map((d) => (
            <li key={d.slug} className="grid gap-4 border-b border-ink/15 py-8 md:grid-cols-[1fr_2fr_1.2fr_auto] md:gap-8">
              <div>
                <h3 className="font-fraunces text-2xl">{d.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-ink/50">{d.status}</p>
              </div>
              <p className="leading-relaxed text-ink/80">{d.summary}</p>
              <p className="text-sm text-ink/60">{d.stack.join(" · ") || "Stack to be added"}</p>
              <div className="flex gap-4 text-sm font-semibold md:flex-col md:gap-2 md:text-right">
                {d.liveUrl && <a href={d.liveUrl} className="text-orange hover:underline">Live ↗</a>}
                {d.repoUrl && <a href={d.repoUrl} className="text-orange hover:underline">GitHub ↗</a>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-cream">
        <div className="mx-auto max-w-[1440px] px-6 pb-32 pt-20 md:px-16">
          <p className="text-xs uppercase tracking-[0.2em] text-cream/60">Have a project in mind?</p>
          <a href={site.linkedin} className="mt-6 block font-fraunces text-[clamp(56px,10vw,152px)] font-light leading-none tracking-[-0.03em] transition-colors hover:text-peach">
            Let&apos;s <em className="text-orange">talk</em> ↗
          </a>
        </div>
      </footer>
    </main>
  );
}

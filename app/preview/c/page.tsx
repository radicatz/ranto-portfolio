import type { Metadata } from "next";
import Image from "next/image";
import ranto from "@/assets/images/home/ranto.png";
import { ProjectCover } from "@/components/ProjectCover";
import { devProjects } from "@/content/dev-projects";
import { projects } from "@/content/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Direction C — Bold grid" };

// Desktop bento layout on a 6-column grid (same order as `projects`).
const bento = [
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
];

const stickers = [
  { label: "Branding", className: "left-[-4%] top-[14%] -rotate-12" },
  { label: "UI Design", className: "right-[-2%] top-[38%] rotate-6" },
  { label: "Social Media", className: "bottom-[10%] left-[4%] rotate-3" },
];

export default function DirectionC() {
  const marquee = [...site.services, ...site.services];

  return (
    <main className="bg-[#faf7f2] text-ink">
      {/* Header + hero share the orange block */}
      <div className="bg-orange-deep">
        <header className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-16">
          <a href="#top" className="font-bricolage text-2xl font-extrabold tracking-tight">
            RANTO
          </a>
          <nav className="flex items-center gap-2 text-sm font-semibold">
            <a href="#work" className="rounded-full px-3 py-2 hover:bg-ink/10">Work</a>
            <a href="#code" className="rounded-full px-3 py-2 hover:bg-ink/10">Code</a>
            <a href={site.linkedin} className="rounded-full bg-ink px-4 py-2 text-white hover:bg-ink/85">LinkedIn ↗</a>
          </nav>
        </header>

        <section id="top" className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 pb-20 pt-6 md:px-16 lg:grid-cols-[1.35fr_1fr] lg:pt-10">
          <div>
            <h1 className="font-bricolage text-[clamp(56px,10vw,156px)] font-extrabold leading-[0.85] tracking-[-0.05em]">
              Standing out your brand?
            </h1>
            <p className="mt-8 max-w-lg text-lg font-medium leading-relaxed">{site.intro}</p>
            <a href="#work" className="mt-8 inline-block rounded-full bg-ink px-7 py-4 font-semibold text-white transition-transform hover:-translate-y-0.5">
              See the work ↓
            </a>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[500px]">
            <div className="absolute inset-0 overflow-hidden rounded-full bg-ink">
              <Image
                src={ranto}
                alt="Portrait of Ranto"
                priority
                sizes="(min-width: 1024px) 500px, 90vw"
                className="absolute left-1/2 top-[8%] h-[110%] w-auto -translate-x-1/2 object-contain"
              />
            </div>
            {stickers.map((s) => (
              <span
                key={s.label}
                className={`absolute rounded-full bg-peach px-5 py-2.5 font-bricolage text-base font-bold shadow-[4px_4px_0_#1c1c1c] md:text-lg ${s.className}`}
              >
                {s.label}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Services marquee */}
      <div className="overflow-hidden bg-ink py-5 text-peach" aria-label={`Services: ${site.services.join(", ")}`}>
        <div className="flex w-max motion-safe:animate-marquee" aria-hidden="true">
          {marquee.map((s, i) => (
            <span key={i} className="flex items-center font-bricolage text-3xl font-bold md:text-5xl">
              <span className="px-8">{s}</span>
              <span className="text-orange">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Design work */}
      <section id="work" className="mx-auto max-w-[1440px] scroll-mt-8 px-6 py-20 md:px-16">
        <h2 className="mb-10 font-bricolage text-5xl font-extrabold tracking-[-0.04em] md:text-7xl">Selected work</h2>
        <div className="grid gap-4 lg:auto-rows-[270px] lg:grid-cols-6">
          {projects.map((p, i) => (
            <article
              key={p.slug}
              id={`work-${p.slug}`}
              className={`group relative aspect-[4/3] overflow-hidden rounded-3xl bg-ink lg:aspect-auto ${bento[i]}`}
            >
              <ProjectCover
                project={p}
                priority={i === 0}
                sizes={i === 0 ? "(min-width: 1024px) 870px, 100vw" : "(min-width: 1024px) 430px, 100vw"}
                fallbackFont="font-bricolage font-extrabold"
                showName={false}
                className="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end gap-2">
                <span className="rounded-full bg-white px-4 py-2 font-bricolage text-lg font-bold">{p.name} ↗</span>
                <span className="rounded-full bg-ink/80 px-3 py-1.5 text-xs text-white backdrop-blur transition-opacity lg:opacity-0 lg:group-hover:opacity-100">
                  {p.sector}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Software development */}
      <section id="code" className="scroll-mt-8 bg-ink text-white">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-16">
          <h2 className="mb-10 font-bricolage text-5xl font-extrabold tracking-[-0.04em] md:text-7xl">
            I build too<span className="text-orange">.</span>
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {devProjects.map((d) => (
              <article key={d.slug} className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-7 transition-colors hover:border-orange">
                <span className="self-start rounded-full bg-orange-deep px-3 py-1 text-xs font-semibold text-ink">{d.status}</span>
                <h3 className="mt-6 font-bricolage text-3xl font-bold tracking-tight">{d.name}</h3>
                <p className="mt-1 text-sm text-white/50">{d.client}</p>
                <p className="mt-4 text-sm leading-relaxed text-white/80">{d.summary}</p>
                {d.stack.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {d.stack.map((s) => (
                      <li key={s} className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-peach">{s}</li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto flex gap-3 pt-8 text-sm font-semibold">
                  {d.liveUrl && <a href={d.liveUrl} className="rounded-full bg-white px-4 py-2 text-ink hover:bg-peach">Live ↗</a>}
                  {d.repoUrl && <a href={d.repoUrl} className="rounded-full border border-white/30 px-4 py-2 hover:border-white">GitHub ↗</a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-orange-deep">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 pb-32 pt-20 md:flex-row md:items-end md:justify-between md:px-16">
          <p className="font-bricolage text-[clamp(48px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
            Got a brand
            <br />
            to grow?
          </p>
          <a href={site.linkedin} className="rounded-full bg-ink px-8 py-4 font-semibold text-white transition-transform hover:-translate-y-0.5">
            Connect on LinkedIn ↗
          </a>
        </div>
      </footer>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FloatingNav } from "@/components/FloatingNav";
import { ProjectCover } from "@/components/ProjectCover";
import { CaseStudyCover, CaseStudyIntro, CaseStudyOutro, CaseStudySections } from "@/components/case-study/Sections";
import { PageTransition, SLIDE_IN } from "@/components/motion/PageTransition";
import { caseStudies } from "@/content/case-studies";
import { projects } from "@/content/projects";

// Project page. Projects with a finished case study (content/case-studies) show it in full;
// the rest show their cover and basics until their case study is built.

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project ? `${project.name} — Ranto Paskawan Lubis` : "Not found" };
}

// The shell (dark page + Home / Back to Top) is shared by every project, so it slides in
// instantly; the project itself reads the URL inside <Suspense> and fills in right after.
export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <PageTransition>
      <main id="top" className="min-h-svh bg-ink text-white">
        <FloatingNav homeHref="/" />
        <Suspense fallback={<ProjectSkeleton />}>
          <ProjectContent params={params} />
        </Suspense>
      </main>
    </PageTransition>
  );
}

function ProjectSkeleton() {
  return (
    <>
      <div className="h-[60svh] animate-pulse bg-white/5 md:h-[min(100svh,1024px)]" />
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-16">
        <div className="h-16 w-2/3 max-w-md animate-pulse rounded-lg bg-white/5 md:h-24" />
      </div>
    </>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const study = caseStudies[project.slug];

  if (study) {
    return (
      <>
        <CaseStudyCover picture={study.cover} />
        <CaseStudyIntro name={project.name} study={study} />
        <CaseStudySections study={study} />
        <CaseStudyOutro study={study} />
        <NextProject name={next.name} slug={next.slug} />
      </>
    );
  }

  return (
    <>
      <section className="relative h-[60svh] md:h-[min(100svh,1024px)]">
        <ProjectCover project={project} sizes="100vw" preload fallbackFont="font-instrument italic" />
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-6 py-20 md:grid-cols-[1fr_1.3fr] md:px-16">
        <h1 className="font-instrument text-6xl italic leading-none text-orange md:text-8xl">{project.name}</h1>
        <div className="space-y-8">
          <dl className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <dt className="text-white/50">Sector</dt>
              <dd className="mt-1 text-lg">{project.sector}</dd>
            </div>
            <div>
              <dt className="text-white/50">Scope</dt>
              <dd className="mt-1 text-lg">{project.tags.join(", ")}</dd>
            </div>
          </dl>
          <p className="rounded-2xl border border-dashed border-white/20 p-6 text-sm leading-relaxed text-white/60">
            The full case study for this project is on its way.
          </p>
        </div>
      </section>

      {project.slug === "bayern-munchen" && (
        <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-16">
          <h2 className="mb-6 font-instrument text-4xl italic text-orange md:text-6xl">Logo animation</h2>
          <video
            src="/videos/bayern-logo-animation.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="aspect-video w-full rounded-2xl bg-white"
          />
        </section>
      )}

      <NextProject name={next.name} slug={next.slug} />
    </>
  );
}

function NextProject({ name, slug }: { name: string; slug: string }) {
  return (
    <Link href={`/work/${slug}`} transitionTypes={[SLIDE_IN]} className="group block border-t border-white/15">
      <span className="mx-auto flex max-w-[1440px] items-end justify-between px-6 py-16 md:px-16 md:py-24">
        <span>
          <span className="block text-xs uppercase tracking-[0.25em] text-white/50 md:text-sm">Next project</span>
          <span className="mt-3 block font-instrument text-5xl italic transition-colors duration-300 group-hover:text-orange md:text-8xl">
            {name}
          </span>
        </span>
        <span className="font-instrument text-5xl italic text-orange transition-transform duration-300 ease-out group-hover:translate-x-2 md:text-8xl">
          →
        </span>
      </span>
    </Link>
  );
}

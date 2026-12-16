import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FloatingNav } from "@/components/FloatingNav";
import { ProjectCover } from "@/components/ProjectCover";
import { PageTransition, SLIDE_IN } from "@/components/motion/PageTransition";
import { projects } from "@/content/projects";

// Placeholder project page for Direction A, so the click → slide-in transition and the
// Home / Back to Top buttons can be tried. The full case study sections come in Phase 4.

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/preview/a/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project ? `${project.name} — Direction A` : "Not found" };
}

// The shell (dark page + Home / Back to Top) is shared by every project, so it slides in
// instantly; the project itself reads the URL inside <Suspense> and fills in right after.
export default function ProjectPage({ params }: PageProps<"/preview/a/work/[slug]">) {
  return (
    <PageTransition>
      <main id="top" className="min-h-svh bg-ink text-white">
        <FloatingNav homeHref="/preview/a" />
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

async function ProjectContent({ params }: { params: PageProps<"/preview/a/work/[slug]">["params"] }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="relative h-[60svh] md:h-[min(100svh,1024px)]">
        <ProjectCover project={project} sizes="100vw" priority fallbackFont="font-instrument italic" />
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
            Preview page. The full case study (every section from the Figma file) is built in Phase 4.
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

      <Link href={`/preview/a/work/${next.slug}`} transitionTypes={[SLIDE_IN]} className="group block border-t border-white/15">
        <span className="mx-auto flex max-w-[1440px] items-end justify-between px-6 py-16 md:px-16">
          <span>
            <span className="block text-sm text-white/50">Next project</span>
            <span className="mt-2 block font-instrument text-5xl italic transition-colors duration-300 group-hover:text-orange md:text-7xl">
              {next.name}
            </span>
          </span>
          <span className="font-instrument text-5xl italic text-orange transition-transform duration-300 ease-out group-hover:translate-x-2">
            →
          </span>
        </span>
      </Link>
    </>
  );
}

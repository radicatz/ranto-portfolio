import Image from "next/image";
import type { Project } from "@/content/projects";

type Props = {
  project: Project;
  sizes: string;
  className?: string;
  /** Font class for the fallback tile's name. */
  fallbackFont?: string;
  /** Preload as the page's main (LCP) image. */
  preload?: boolean;
  /** Show the project name on the fallback tile (turn off when the caller already shows it). */
  showName?: boolean;
};

/** Project cover image, or a coloured name tile while the cover is missing. Fills its (relative) parent. */
export function ProjectCover({
  project,
  sizes,
  className = "",
  fallbackFont = "font-sans font-semibold",
  preload = false,
  showName = true,
}: Props) {
  if (project.cover) {
    return (
      <Image
        src={project.cover}
        alt={`${project.name} cover`}
        fill
        sizes={sizes}
        placeholder="blur"
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`absolute inset-0 flex items-center justify-center p-6 text-center text-white ${className}`}
      style={{ backgroundColor: project.tint }}
      role="img"
      aria-label={`${project.name} cover (coming soon)`}
    >
      {showName && (
        <span className={`text-3xl leading-none md:text-4xl ${fallbackFont}`}>
          {project.name}
        </span>
      )}
    </div>
  );
}

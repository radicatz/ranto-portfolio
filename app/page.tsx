import type { Metadata } from "next";
import Link from "next/link";

// Temporary landing page while the design direction is being chosen.
export const metadata: Metadata = {
  title: "Design directions — Ranto Portfolio",
  robots: { index: false, follow: false },
};

const directions = [
  {
    href: "/preview/a",
    letter: "A",
    name: "Evolved original",
    description:
      "Your current look, refined: dark background, orange italic serif, floating project circles that reveal the cover on hover.",
    swatches: ["#1c1c1c", "#f05a2d", "#ffcc81"],
    font: "font-instrument italic",
  },
  {
    href: "/preview/b",
    letter: "B",
    name: "Editorial paper",
    description:
      "Light and magazine-like: cream paper, large serif type, photo in a peach arch, big project images with captions.",
    swatches: ["#f4efe6", "#1c1c1c", "#f05a2d"],
    font: "font-fraunces",
  },
  {
    href: "/preview/c",
    letter: "C",
    name: "Bold grid",
    description:
      "Loud and playful: orange hero, heavy grotesque type, sticker labels, a scrolling services band and a bento grid of projects.",
    swatches: ["#f05623", "#1c1c1c", "#ffcc81"],
    font: "font-bricolage font-extrabold",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 md:py-24">
      <p className="text-sm uppercase tracking-[0.2em] text-ink/50">Ranto Portfolio · Phase 2</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Pick a design direction</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink/70">
        Three takes on the same content. Open each one, check it on your phone too, then pick one or mix parts of several.
      </p>
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {directions.map((d) => (
          <li key={d.href}>
            <Link
              href={d.href}
              className="flex h-full flex-col rounded-2xl border border-ink/15 p-6 transition-colors hover:border-ink"
            >
              <span className={`text-6xl ${d.font}`}>{d.letter}</span>
              <span className="mt-4 text-xl font-semibold">{d.name}</span>
              <span className="mt-2 text-sm leading-relaxed text-ink/70">{d.description}</span>
              <span className="mt-auto flex gap-2 pt-6">
                {d.swatches.map((c) => (
                  <span key={c} className="size-6 rounded-full border border-ink/15" style={{ backgroundColor: c }} />
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

import type { StaticImageData } from "next/image";

// A case study is a cover, an intro, a list of sections and an outro. Each section kind has its own
// layout in components/case-study/Sections.tsx. Adding a project means writing one file like vienna.ts
// and exporting its pictures from the Figma "Projects" page; no page code changes.

export type Picture = { src: StaticImageData; alt: string };

/**
 * A looping clip converted from a GIF in Figma: MP4 in public/videos, poster frame in assets.
 * Without `src` only the poster is shown (used until the source file is available).
 */
export type Clip = { src?: string; poster: StaticImageData; alt: string };

/** Section colours. `text` is used for body copy, `accent` for titles and the eyebrow. */
export type Theme = {
  bg: string;
  text: string;
  accent: string;
  /** Halftone dot texture laid over the background, as in Figma. */
  texture?: boolean;
};

export type Heading = {
  /** Small label above the title, e.g. "Social media". */
  eyebrow: string;
  title: string;
  body?: string;
};

/** Decorative pattern placed at a corner of a section, drifting gently. */
export type Decor = {
  src: StaticImageData;
  corner: "top-right" | "bottom-left" | "top-left" | "bottom-right";
  /** Degrees, to point a cropped arc into the corner it sits in. */
  rotate?: number;
};

export type Section =
  /** One picture, edge to edge, with a gentle parallax drift. The heading, if any, sits above it. */
  | { kind: "full"; picture: Picture; heading?: Heading; theme?: Theme }
  /** Logos side by side on a plain background. */
  | { kind: "logos"; heading: Heading; theme: Theme; logos: Picture[] }
  /** Two columns, the right one starting lower, like the Figma collages. */
  | { kind: "staggered"; heading: Heading; theme: Theme; left: Picture[]; right: Picture[]; decor?: Decor[] }
  /** Swipeable strip of slides (Instagram stories). */
  | { kind: "carousel"; heading: Heading; theme: Theme; slides: Picture[] }
  /** Text on one side, one picture on the other. */
  | { kind: "spotlight"; heading: Heading; theme: Theme; picture: Picture }
  /** Grid of looping clips. */
  | { kind: "clips"; heading: Heading; theme: Theme; clips: Clip[]; decor?: Decor[] }
  /** A line from the campaign set large over a full-bleed picture. */
  | { kind: "quote"; quote: string; cite: string; picture: Picture };

export type CaseStudy = {
  /** Full-screen picture at the top of the page. */
  cover: Picture;
  intro: {
    lead: string[];
    facts: { label: string; value: string }[];
    feature: Picture;
    gallery: Picture[];
  };
  sections: Section[];
  /** Closing band: "Thank you for watching", the project logo, and optional device mockups. */
  outro: { theme: Theme; logo: Picture; devices?: Picture[]; decor?: Decor[] };
};

import type { StaticImageData } from "next/image";

// A case study is a cover, an intro, a list of sections and an outro. Each section kind has its own
// layout in components/case-study/Sections.tsx. Adding a project means writing one file like vienna.ts
// and exporting its pictures from the Figma "Projects" page; no page code changes.

export type Picture = { src: StaticImageData; alt: string };

/**
 * A looping clip converted from a GIF in Figma: MP4 in public/videos, poster frame in assets.
 * Without `src` only the poster is shown (used until the source file is available).
 * `title` and `note` name it in the list beside the clip slideshow.
 */
export type Clip = { src?: string; poster: StaticImageData; alt: string; title?: string; note?: string };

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
  /** Largest width in px (default 428). */
  size?: number;
  /** Sit just inside the corner instead of hanging off the edge (for doodles). */
  inset?: boolean;
  /**
   * Place the whole piece by its centre, as in Figma, and let the section cut what falls outside:
   * this far in from `corner`, in fractions of its own width (x, y). [0, 0] centres it on the corner.
   */
  offset?: [number, number];
  /** Or centre it at this point of the section (CSS lengths), e.g. behind the closing phones. */
  at?: { x: string; y: string };
  /** Paint a one-colour SVG in this colour (it is used as a mask). */
  color?: string;
  /** Turn very slowly instead of drifting. */
  spin?: boolean;
  /** On phones, centre it on the clip slideshow's top-right corner, behind the clip (`clips` only). */
  phoneBehindClip?: boolean;
};

/** A brand with its logo and one line about it. */
export type Brand = { logo: Picture; name: string; text: string };

/** An Instagram profile shown on a phone: the story header's name and picture. */
export type Profile = { handle: string; avatar: Picture };

/**
 * One piece on a board, with an optional label under it. It shows one picture, several taking turns,
 * or a long page (e.g. a store front) in a window of the given width/height ratio that scrolls.
 */
export type Tile = {
  label?: string;
  /** Twelfths of the row it takes on wide screens. */
  span: number;
  /** A transparent mockup: shown whole, with no shadow box around it. */
  cutout?: boolean;
} & ({ picture: Picture } | { frames: Picture[] } | { page: Picture; window: number });

/** A social account: its handle and link, a phone mockup of the profile, and the whole profile page to scroll. */
export type Account = { network: string; handle: string; url: string; mockup: Picture; page: Picture };

/** A video's cover, linking to where the video plays. */
export type Reel = { cover: Picture; title: string; url: string; source: string };

/** A brand colour; `name` is optional. */
export type Swatch = { hex: string; name?: string };

/** A traditional motif and the single-colour icon drawn from it (an SVG used as a mask, so it can take any colour). */
export type Motif = { photo: Picture; icon: StaticImageData };

/** One part of a logo and what it stands for. */
export type Part = { picture: Picture; label: string; text: string };

/** One zone of a place, with its colour and a picture of it. */
export type Zone = { name: string; color: string; picture: Picture };

export type Section =
  /** Parent logo beside the brands it holds, with an optional pattern strip scrolling down the side. */
  | { kind: "brands"; heading: Heading; theme: Theme; parent: Picture; brands: Brand[]; ribbon?: StaticImageData }
  /**
   * Instagram stories that play themselves, with progress bars; tap to skip ahead.
   * With `phone`, the first set plays on a phone beside a strip of every story sliding past;
   * without it, each set plays on its own card.
   */
  | { kind: "stories"; heading: Heading; theme: Theme; sets: Picture[][]; phone?: { frame: Picture; profile: Profile }; decor?: Decor[] }
  /** Instagram grid; a square with several posts cross-fades through them. */
  | { kind: "feed"; heading: Heading; theme: Theme; cells: Picture[][]; decor?: Decor[] }
  /** 4:5 posts cropped square that open to full size on hover, slightly tilted like prints. */
  | { kind: "posts"; heading: Heading; theme: Theme; posts: Picture[]; decor?: Decor[] }
  /** Up to five photos as a pile of prints, beside the brand logo and text. */
  | { kind: "polaroids"; heading: Heading; theme: Theme; logo?: Picture; photos: Picture[]; decor?: Decor[] }
  /** Style sheet: a cut-out and a print on one side; style notes and the colour palette on the other. */
  | {
      kind: "identity";
      heading: Heading;
      theme: Theme;
      cutout: Picture;
      print: Picture;
      notes: { label: string; value: string }[];
      palette: { name: string; hex: string }[];
      decor?: Decor[];
    }
  /** One sentence set large, e.g. the result of the work. */
  | { kind: "statement"; eyebrow: string; text: string; theme: Theme; decor?: Decor[] }
  /**
   * One picture, edge to edge, with a gentle parallax drift. The heading, if any, sits above it.
   * The drift trims the edges a little; `whole` shows the picture uncut and still (for mockups laid out close to their edges).
   */
  | { kind: "full"; picture: Picture; heading?: Heading; theme?: Theme; whole?: boolean }
  /** Logos side by side on a plain background. */
  | { kind: "logos"; heading: Heading; theme: Theme; logos: Picture[] }
  /** Two columns, the right one starting lower, like the Figma collages. */
  | { kind: "staggered"; heading: Heading; theme: Theme; left: Picture[]; right: Picture[]; decor?: Decor[] }
  /** Swipeable strip of slides (Instagram stories). */
  | { kind: "carousel"; heading: Heading; theme: Theme; slides: Picture[] }
  /** Text on one side, one picture on the other (`reverse` puts the picture first). */
  | { kind: "spotlight"; heading: Heading; theme: Theme; picture: Picture; logo?: Picture; reverse?: boolean }
  /** Looping clips as a slideshow, one at a time, with a list naming them. */
  | { kind: "clips"; heading: Heading; theme: Theme; clips: Clip[]; decor?: Decor[] }
  /** A line from the campaign set large over a full-bleed picture. */
  | { kind: "quote"; quote: string; cite: string; picture: Picture }
  /** Pieces laid out on a 12-column grid, with an optional strip of Instagram highlight covers above. */
  | { kind: "board"; heading: Heading; theme: Theme; tiles: Tile[]; highlights?: Picture[]; decor?: Decor[] }
  /** Social accounts to switch between: a phone mockup and the whole profile page, scrollable. */
  | { kind: "accounts"; heading: Heading; theme: Theme; accounts: Account[] }
  /** Photo albums in tabs: one large photo and a row of thumbnails to pick from. */
  | { kind: "gallery"; heading: Heading; theme: Theme; albums: { label: string; photos: Picture[] }[] }
  /** Video covers that open the video where it is posted. */
  | { kind: "reels"; heading: Heading; theme: Theme; reels: Reel[] }
  /** Collaborations: a tile per guest, cross-fading through their photos, with their name. */
  | { kind: "people"; heading: Heading; theme: Theme; people: { name: string; photos: Picture[] }[] }
  /** Device mockups side by side, each opening the live prototype. */
  | { kind: "devices"; heading: Heading; theme: Theme; screens: { label: string; picture: Picture; url: string }[] }
  /** One wide looping clip under the heading, e.g. a logo being constructed. `crop` (width / height) trims empty edges. */
  | { kind: "film"; heading: Heading; theme: Theme; clip: Clip & { src: string }; crop?: number }
  /**
   * A logo constructed live in SVG, sharp at any size and as wide as the screen: the grid, guide circles
   * and axes draw in, the outline follows, the mark fills and the guides wipe away. Units are the mark's own.
   */
  | {
      kind: "construction";
      heading: Heading;
      theme: Theme;
      /** What the drawing shows, for screen readers. */
      label: string;
      mark: { d: string; size: number; color: string };
      /** Families of parallel lines: each line's direction in degrees, and one line's distance from the origin. */
      grid: { spacing: number; families: { angle: number; offset: number }[] };
      /** Radii of guide circles around the mark's centre. */
      circles: number[];
      /** Guide lines, as x1, y1, x2, y2. */
      axes: [number, number, number, number][];
    }
  /** The logo animation in a circle, between two versions of the wordmark. */
  | { kind: "emblem"; heading: Heading; theme: Theme; clip: Clip & { src: string }; sides: [Picture, Picture] }
  /** The parts of a logo, each with what it stands for. */
  | { kind: "parts"; heading: Heading; theme: Theme; parts: Part[] }
  /** The colour palette: main colours as tall bars, then families of tints. Click a colour to copy it. */
  | { kind: "palette"; heading: Heading; theme: Theme; main: Swatch[]; families?: { name: string; swatches: Swatch[] }[] }
  /** Traditional motifs by group, each above the icon drawn from it; the icon takes one of `colors` on hover. */
  | { kind: "motifs"; heading: Heading; theme: Theme; groups: { name: string; motifs: Motif[] }[]; colors: string[] }
  /** Edge-to-edge frames that cut from one to the next on a timer (Figma: After delay → Change to, instant). */
  | { kind: "flipbook"; heading?: Heading; theme?: Theme; frames: Picture[]; interval: number }
  /** A place's zones in tabs, each with its own colour; it moves through them on its own until one is picked. */
  | { kind: "zones"; heading: Heading; theme: Theme; zones: Zone[]; interval: number }
  /** A row of pictures wider than the screen, gliding to its far end and back. `duration` is one way, in ms. */
  | { kind: "strip"; heading: Heading; theme: Theme; pictures: Picture[]; duration: number };

export type CaseStudy = {
  /**
   * Full-screen picture at the top of the page. `position` is a CSS object-position for narrow screens' crop.
   * Or a logo on a colour field (`mark` + `bg`), which grows out of a dot as the page opens.
   */
  cover: (Picture & { position?: string }) | { mark: Picture; bg: string };
  intro: {
    lead: string[];
    facts: { label: string; value: string }[];
    feature?: Picture;
    gallery?: Picture[];
  };
  sections: Section[];
  /** Closing band: "Thank you for watching", the project logo, and optional device mockups. */
  outro: { theme: Theme; logo: Picture; devices?: Picture[]; decor?: Decor[] };
};

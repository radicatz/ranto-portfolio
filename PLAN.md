# Portfolio Website — Project Plan

Rebuild the Figma portfolio as a real website, revise it along the way, and host it for free on Vercel.

- **Figma source:** [Ranto-Portfolio → Portfolio page](https://www.figma.com/design/hP7y0Fcj9qDprZk9Hms1fU/Ranto-Portfolio?node-id=80-19)
- **Live site:** _not deployed yet_ (planned: `ranto-portfolio.vercel.app` or similar)
- **Last updated:** 2026-12-16

---

## 1. Decisions

| Topic | Decision |
|---|---|
| Tech stack | **Next.js** (React) |
| Styling | Tailwind CSS (proposed; can switch to plain CSS modules) |
| Case study pages | **Rebuilt in code**: real text plus exported images, not flattened screenshots |
| Revision scope | Fix the issues found · make it mobile-friendly · refresh the content · visual redesign |
| Hosting | **Vercel Hobby (free)** on a `*.vercel.app` address |
| Domain | None for now, since budget is zero. A custom domain (~$10–15/yr) can be added later without rebuilding. |
| Code hosting | GitHub (free). Every push deploys automatically. |
| Resume | "View my Resume" links to **LinkedIn**. No CV PDF on the site. |
| Software development | New section next to the design work: IPP OrderFlow, Aga Portfolio Website, SGSI LIMS |
| Fonts | PP Editorial New (Figma) needs a paid licence for web use; previews use **Instrument Serif** (free) instead. Body text stays Plus Jakarta Sans. |
| Interactions | Recreate the Figma prototype: circles settle in on load, hover reveals the project, click slides the project page in from the top, Home and Back to Top buttons on project pages |

---

## 2. What's in the Figma file today

### Website frames (1440 × 1024 viewport)

| Page | Figma frame | Content instance | Full height | Notes |
|---|---|---|---|---|
| Home | `217:1445` | — | 1024 | Hero "Standing Out your Brand?", intro, photo, 6 project circles. Two hero states in `1833:12788` (Step=1 / Step=2) |
| Bayern Munchen | `80:338` | `80:20` | 23,934 | "FC Bayern Munchen Rebranding Concept". First screen is a logo animation GIF (exported as MP4) |
| Vienna | `146:357` | `146:676` | 12,871 | Sections: Cover, Context, Logo Variation, Mockup, Carousel, Motion, Photo, Flyer |
| Chateau | `165:16105` | `165:16495` | 13,670 | |
| Medan Central Market | `212:2458` | `212:2459` | 11,839 | |
| Enine | `1127:1638` | 8 instances | ~8,190 | Overview, Visual Identity, Social Media, Brand Collaterals, Photography, Videography, Collaboration, Website Design |
| SMF | `1815:2651` | `1815:3031` | 8,192 | "DS Modest – Overview" |

### Documents (A4, 595 × 842)

| Document | Figma frame |
|---|---|
| CV (old) | `301:1592` |
| CV 2026 – page 1 (experience) | `2217:4700` |
| CV 2026 – page 2 (education, skills) | `2442:2716` |
| Cover Letter (addressed to IBMC) | `2279:2729` |

### Components
- Floating buttons: **Home** / **Back to Top** (`1941:7046`)
- Back Icon (`291:1617`)
- `Frame/01–06/Active` slide layouts (`1884:2668`, `1905:2980`, `1905:3043`, `1905:3126`, `1936:3122`, `1936:3123`): components used inside the SMF case study
- Circle hover states: component set `279:3600` (cream `#FFF3C8` base, project photo at 20% opacity (100% for Enine and SMF), `#F05623` layer in Color blend at 80%, plus a "View Project" state)

### Projects page (`238:2187`)
The source for every case study: the main components (Bayern Munchen `80:18`, Vienna `146:356`, Chateau `165:16104`, MCM `212:2457`, Enine sections, SMF "DS Modest – Overview" `1815:2852`) plus loose source frames (Bayern Background, Logo Animation `244:4731`, Logo Rationale, Feed, Merch; Enine Social Media, Banner, Photography, Website Design; SMF Stories, Batik Animation). Export images from here in Phase 3.

### Prototype interactions (Home)
| Trigger | What happens | Figma timing |
|---|---|---|
| Page load | Hero circles move from Step=1 to Step=2 | Smart Animate, ease-out, 0.8s |
| Hover a circle | Switches to its hover state (project photo under an orange wash) | Smart Animate, ease-out, 0.3s |
| Click a circle | Opens the project page, sliding in from the top | Slide In (top), ease-out, 0.3s |
| Click "View my Resume" | Opens the CV, sliding in from the top | Slide In (top), gentle, 1.0s (now links to LinkedIn) |

---

## 3. Issues to fix

### Home page
- [ ] "help your business **stands** out" → "help your business **stand** out"
- [ ] Orange rectangle under "View my Resume" is an empty instance with no label. Remove it or give it a purpose.
- [ ] "Chateau" and "SMF" circles overlap the photo. Check whether that's intended.

### Bayern Munchen
- [x] ~~The top 1024px renders blank white.~~ Not a bug: it's a logo animation GIF, which Figma screenshots show as its first (white) frame. Its last frame is the cover image; the case study now draws the animation live in SVG instead of playing a video.

### CV
- [ ] "Sriwijaya **Univerisy**" → "Sriwijaya **University**" (page 2)
- [ ] Address reads "Blok Haji **Blok Haji** Wawang". Looks duplicated; same in the Cover Letter.
- [ ] Address text box is 547px wide inside a 531px column, so it may overflow the right margin (both pages).
- [ ] "Discipline" → "Disciplined" (to match "Highly Organized")

### Cover Letter
- [ ] Mentions **Lumut Communication**, which isn't in the CV. The CV lists **PT. Spora Kreasi Dinamika** (Medan, 2021–2022) instead. Align the two, or explain they're the same company.
- [ ] "over three years of experience" vs the CV, which goes back to November 2019 (~7 years)
- [ ] Doesn't mention Qurious Media (most recent role, 2025–2026)
- [ ] Greeting reads "Dear, IBMC Team" → "Dear IBMC Team,"
- [ ] Keep the cover letter **off the website**, since it's written for one employer.

---

## 4. Phases

### Phase 0 — Setup
- [x] Create the Next.js project in `d:\Ranto\Portfolio` (Next.js 16, Tailwind CSS v4)
- [x] Initialize Git and make the first commit
- [x] GitHub and Vercel accounts (done by Ranto)
- [x] Create the GitHub repository and push ([radicatz/ranto-portfolio](https://github.com/radicatz/ranto-portfolio))
- [x] Import the GitHub repo in Vercel
- [x] Live at **https://portfolio-omega-sepia-52.vercel.app** (can be renamed in Vercel → Settings → Domains, still free)
- [ ] Confirm pushes deploy automatically: GitHub shows no Vercel deployments for `338159d` or `68a1558`, so check Vercel → Settings → Git is connected to `radicatz/ranto-portfolio`
- [ ] Add the chosen address **ranto-design.vercel.app** in Vercel → Settings → Domains, and redirect the old one to it

**Done when:** a placeholder page is live, and pushing a change updates it automatically.

### Phase 1 — Content and fixes
- [ ] Extract all text from Figma into content files
- [ ] Apply every fix in [section 3](#3-issues-to-fix)
- [ ] Write a new Home intro
- [x] All 6 projects stay, newest first: SMF, Enine, Medan Central Market, Vienna, Chateau, Bayern Munchen
- [x] Qurious Media: no case study (the work is confidential)
- [x] Bayern Munchen cover (last frame of the logo animation)
- [ ] Confirm the sector and scope tags on each project (current ones are drafts in `content/projects.ts`)
- [x] Software development section: IPP OrderFlow, Aga Portfolio Website, SGSI LIMS (`content/dev-projects.ts`)
- [x] Site title: **Graphic Designer & Developer** (`lib/site.ts`)
- [x] LinkedIn and GitHub links (`lib/site.ts`)

**Done when:** all page text is final and approved.

### Phase 2 — Visual redesign
- [x] Make 2–3 design directions (fonts, colors, layout) as live preview pages, starting from the current orange, dark and cream palette: `/preview/a` (evolved original), `/preview/b` (editorial paper), `/preview/c` (bold grid)
- [x] Recreate the Figma prototype interactions in Direction A (load, hover, click-to-slide, Home / Back to Top)
- [x] Pick one direction: **A (evolved original)**. Now the real site at `/` and `/work/[slug]`; B and C removed (still in git history, commit `d597d5d`)
- [ ] Lock in design tokens: color palette, type scale, spacing, corner radii
- [ ] Sketch the phone layout for the Home hero (the circles around the photo won't fit at 375px; likely a project list or grid instead)

**Alternative:** redesign in Figma first, then build from the updated file.

**Done when:** one direction is approved and its tokens are written down.

### Phase 3 — Images and video
- [ ] Export photos and mockups from Figma at 2×, organized by project (from the Projects page)
  - [x] Vienna → `assets/images/work/vienna/` (36 files, ~6.5 MB), clips → `public/videos/vienna/`
  - [x] ~~Two Vienna motion GIFs over the export tool's limit~~ Rebuilt from Ranto's source files: the brand film (1080 px), the "Live by the Dream" boxer clip (from its PNG frames; it replaces the bubbles clip) and the sun logo animation
- [x] High-quality assets from Ranto's source folders (`<project>/<source folder>/`, gitignored, several GB) replaced 31 Figma exports: Bayern stories, posts, jersey, stadium, posters, tickets, bus and apparel; Vienna flags, banners, flyers and T-shirt; MCM posters, merchandise, billboard and the 4 murals. Chateau's sources are no sharper, so it keeps the Figma exports. Bayern's merch collages are Figma layouts, so they stay too.
- [x] Bayern logo animation: the MP4 is gone; the construction (grid, circles, axes, outline, fill) is drawn live in SVG (`components/case-study/Construction.tsx`)
  - [x] SMF → `assets/images/work/smf/` (61 files, ~2.9 MB): 24 DS Modest feed posts, 13 stories, 6 Empower Her posts, prints, cut-outs, logos, batik tile and doodles (SVG)
  - [x] Enine → `assets/images/work/enine/` (90 files, ~9.6 MB): identity posters, 16 story highlights, the three social accounts (mockups and full-page captures), collaterals, 17 photos, reel covers, 7 collaboration sets, website mockups and the logo (SVG)
  - [x] Medan Central Market → `assets/images/work/mcm/` (82 files, ~2.6 MB): cover, logo, wordmarks, logo variations, the three letter meanings, 27 motif photos with their 27 icons (SVG), 6 pattern frames (SVG), merchandise, billboard, posters and the 4 wall murals; logo construction and logo animation GIFs → `public/videos/mcm/` (MP4, 0.6 MB and 0.2 MB)
  - [x] Chateau → `assets/images/work/chateau/` (20 files, ~2.5 MB): cover, logo and 4 variations (SVG), 3 interior renders, heavy and soft patterns, 2 food photos, signage screen, aprons, menu, bags, food wrap and placemat
  - [x] Bayern Munchen → `assets/images/work/bayern/` (40 files, ~4.6 MB): logo, the three logo parts, the Mia san mia lettering and diamond pattern (SVG), jersey, 6 logo variations, type specimen, before and after, old lettering, 7 stories, 4 feed posts, bus, 4 apparel shots, 2 merchandise collages, stadium, posters, tickets and merch set; the existing logo animation MP4 got a poster frame
- [x] Export the six circle hover photos (`279:3600`) to `assets/images/hover/`
- [ ] Export the Streamline Home / Back to Top icons (simple stand-ins in `components/FloatingNav.tsx` for now)
- [ ] Compress Motion and Videography clips to MP4 (target under ~10 MB each). Put longer videos on YouTube or Vimeo (free) and embed them.
- [ ] Write alt text for every image

**Done when:** every image and video each page needs is in the project folder.

### Phase 4 — Build
- [ ] Global layout: fonts, colors, floating Home and Back to Top buttons, contact footer
- [ ] Home page (desktop, tablet, phone)
- [x] Reusable section blocks (`components/case-study/Sections.tsx`, content types in `content/case-studies/types.ts`):
  - [x] Full-width cover and full-bleed pictures (with parallax)
  - [x] Text + image (`spotlight`)
  - [x] Logo grid (`logos`)
  - [x] Carousel (drag, swipe, arrows, progress bar)
  - [x] Video (looping clips that play only on screen)
  - [x] Image gallery (`staggered` two-column collage)
  - [x] Quote over a full-bleed picture, intro with facts, "Thank you for watching" outro
  - [x] Added for SMF: `brands` (parent logo + brands, with the scrolling batik strip), `stories` (stories that play on a phone or on cards, with progress bars and tap to skip), `feed` (grid squares that cross-fade through posts), `posts` (square posts that open to 4:5 on hover), `polaroids` (pile of prints), `identity` (style notes and colour palette), `statement` (one large sentence)
  - [x] Added for Enine: `board` (tiles of any width: picture, cycling frames, scrollable page, or cut-out, with a row of round highlights), `accounts` (social account tabs with a phone mockup and a scrollable page), `gallery` (album tabs, large viewer, thumbnails), `reels` (video covers that open the video), `people` (cycling photo sets with names), `devices` (website mockups that open the Figma prototype)
  - [x] Pictures the Figma file links (social accounts, reels, website prototypes) open their link in a new tab
  - [x] Added for Medan Central Market: `film` (one wide looping clip), `emblem` (the logo animation in a circle between two wordmarks), `parts` (what each part of a logo means), `palette` (main colours and tint families; click to copy a hex code), `motifs` (traditional motifs above the icons drawn from them; icons take a brand colour on hover), `flipbook` (frames that cut on a timer, with pause), `zones` (zone tabs with their colours that tour on their own); `logos` lays out more than three logos as a grid
  - [x] Added for Bayern Munchen: `strip` (a row of stories gliding to its end and back; holds on hover, pause button, a plain scrolling row for reduced motion), a logo cover (the mark grows out of a dot on a colour field) and `construction` (the logo drawn on its diamond grid, full width, in SVG)
  - [x] SMF stories: the phone plays whichever story has just left the strip, 5 s each; hovering the phone or the strip holds both, and tapping the phone skips the strip ahead too (`components/case-study/StoryStage.tsx`)
  - [x] SMF feed posts overlap and tilt like prints; hovering one picks it up (it rises to 4:5 over the row above, with a deeper shadow)
  - [x] Decorations can be placed at a corner offset or a point, recoloured, and turned slowly (Vienna sun)
  - [x] `clips` is a slideshow (`components/case-study/ClipShow.tsx`): one clip at a time with a list of titles beside it; each clip plays through (short ones twice), then the next fades in
- [x] Scroll reveal animations on every picture and text block (`components/motion/Reveal.tsx`); off for reduced motion
  - [x] Fixed: a block that was already above the screen (after a reload, a jump or a fast scroll) never appeared, and the videos inside it never started. Chrome's IntersectionObserver ignores elements hidden by their own clip-path, so reveals now measure their position directly.
- [x] Section copy written for each case study section (drafts to check)
- [x] **One case study as the template: Vienna** (`content/case-studies/vienna.ts`). **Review before continuing.**
- [ ] Remaining case studies, in this order:
  - [x] SMF (`content/case-studies/smf.ts`)
  - [x] Enine (`content/case-studies/enine.ts`)
  - [x] Medan Central Market (`content/case-studies/mcm.ts`)
  - [x] Chateau (`content/case-studies/chateau.ts`)
  - [x] Bayern Munchen (`content/case-studies/bayern.ts`)
- [x] Next project link at the bottom of each case study

**Breakpoints:** phone 375px · tablet 768px · desktop 1440px

**Done when:** every page works and looks right at all three sizes.

### Phase 5 — Polish
- [ ] Page titles, descriptions and share preview images (for LinkedIn and WhatsApp links)
- [x] Favicon: the R of the "Ranto." logo (Instrument Serif Italic, orange on ink) as `app/favicon.ico` (16, 32, 48 px), `app/icon.svg` and `app/apple-icon.png` (180 px)
- [ ] Sitemap and robots.txt
- [ ] Color contrast check (orange text on the dark background)
- [ ] Keyboard navigation and focus states
- [ ] Lighthouse audit: performance, accessibility, SEO
- [ ] Turn on Vercel Web Analytics (free)

**Done when:** Lighthouse scores are 90+ and share previews look right.

### Phase 6 — Launch
- [ ] "View my Resume" links to LinkedIn (decided: no CV PDF on the site)
- [ ] Remove `robots: noindex` from `app/layout.tsx` so search engines can index the site
- [ ] Test on a real phone (Android and/or iPhone)
- [ ] Final review of every page
- [ ] Update the "Portfolio" link in the CV and LinkedIn to the live address

**Done when:** the site is live and shared.

---

## 5. Proposed project structure

```
d:\Ranto\Portfolio
├── app/
│   ├── layout.tsx            # fonts, colors, floating buttons, footer
│   ├── page.tsx              # Home
│   └── work/[slug]/page.tsx  # one route renders every case study
├── components/
│   ├── sections/             # Cover, TextImage, LogoGrid, Carousel, Video, Gallery
│   ├── FloatingNav.tsx       # Home / Back to Top
│   ├── ProjectNav.tsx        # next / previous project
│   └── Footer.tsx
├── content/
│   └── projects/             # one file per project: title, text, list of sections
├── assets/images/<project>/  # exported images (imported in code, optimized by Next.js)
├── public/videos/            # MP4s (logo animations, motion clips)
└── PLAN.md
```

Current state: Direction A is the home page (`app/page.tsx`). `app/work/[slug]/page.tsx` renders the full case study when one exists in `content/case-studies/` (all six: SMF, Enine, Medan Central Market, Vienna, Chateau and Bayern Munchen) and the cover and basics otherwise.

Each case study is a list of section blocks in `content/case-studies/<slug>.ts`, registered in `content/case-studies/index.ts`, so adding a project means adding one content file and its images. No new page code is needed.

---

## 6. Needed from Ranto

All approved by Ranto on 2026-12-16: the Home intro draft, the copy of all six case studies (including the Chateau "Midnight" colour name and publishing the Bayern Munchen concept as it is) and the videos as they are.

- [x] Sign in once to GitHub and Vercel (Phase 0)
- [x] GitHub repository URL for this site (Phase 0)
- [x] LinkedIn profile URL (Phase 1)
- [x] Import the repo in Vercel (Phase 0)
- [x] New Home intro text, or approval of the draft in `lib/site.ts` (Phase 1)
- [x] Which projects to keep, and their order (Phase 1)
- [x] Qurious Media: confidential, no case study (Phase 1)
- [x] Review the Vienna case study and its copy; it's the template for the other five (Phase 4)
- [x] Review the SMF case study and its copy (Phase 4)
- [x] Review the Enine case study and its copy, including the reel titles and the "2,000+ followers in two months" result taken from the CV (Phase 4)
- [x] Review the Medan Central Market case study and its copy: the letter meanings (M, C, Central), the zone each colour family belongs to (read from the wall murals), the billboard line, and the alt text for the 27 motif photos (Phase 4)
- [x] Review the Chateau case study and its copy. Figma names two colours "Ivory Chiffon"; the second (#141A26) is called "Midnight" on the site for now. The two food photos come from Pexels and Unsplash, so the copy calls them photography direction, not shoots (Phase 4)
- [x] Review the Bayern Munchen case study and its copy. It is an unofficial concept for a real club, and the page says so ("Self-initiated concept", "not commissioned"). It shows the club's current crest in the before/after, and real players' photos in the stories and posts, as in the Figma file; decide whether that's fine to publish (Phase 4)
- [x] Add ranto-design.vercel.app in Vercel (Phase 0)
- [x] Source files for the Vienna motion GIFs and high-quality assets (Phase 3)
- [x] Pick a design direction (Phase 2)
- [x] Source video files, if the Figma versions are previews only (Phase 3)
- [x] Final review before launch (Phase 6)

---

## 7. Answered questions

1. `Frame/01–06/Active` pages: components used inside SMF, not a separate project.
2. Bayern Munchen blank cover: it's a logo animation GIF.
3. Resume: link to LinkedIn, no CV PDF.
4. Redesign: as live preview pages.

---

## 8. Limits and costs

- **Vercel Hobby:** free, for personal, non-commercial sites, which a portfolio is. Bandwidth limits are far above what a portfolio uses.
- **GitHub:** free. Keep single files under 100 MB, so large videos go to YouTube or Vimeo.
- **Custom domain:** optional, later, ~$10–15/yr. Connecting it to Vercel takes a few minutes and needs no code changes.
- **Official Figma MCP (Starter plan):** limited tool calls; the limit was hit on 2026-12-16. Replaced by **figma-console-mcp** (southleft, free, open source), which works through a plugin running inside Figma Desktop. Its Figma REST API features still follow Figma's API rate limits.

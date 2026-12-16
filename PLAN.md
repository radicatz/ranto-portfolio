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

---

## 2. What's in the Figma file today

### Website frames (1440 × 1024 viewport)

| Page | Figma frame | Content instance | Full height | Notes |
|---|---|---|---|---|
| Home | `217:1445` | — | 1024 | Hero "Standing Out your Brand?", intro, photo, 6 project circles. Two hero states in `1833:12788` (Step=1 / Step=2) |
| Bayern Munchen | `80:338` | `80:20` | 23,934 | ⚠️ First screen renders blank white |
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
- `Frame/01–06/Active` slide layouts (`1884:2668`, `1905:2980`, `1905:3043`, `1905:3126`, `1936:3122`, `1936:3123`): travel-style pages. **Open question:** are these part of the portfolio?

---

## 3. Issues to fix

### Home page
- [ ] "help your business **stands** out" → "help your business **stand** out"
- [ ] Orange rectangle under "View my Resume" is an empty instance with no label. Remove it or give it a purpose.
- [ ] "Chateau" and "SMF" circles overlap the photo. Check whether that's intended.

### Bayern Munchen
- [ ] The top 1024px (frame and instance) renders blank white, while every other case study opens with a cover image. Check for a missing or broken image fill.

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
- [ ] Create the Next.js project in `d:\Ranto\Portfolio`
- [ ] Initialize Git and create a GitHub repository
- [ ] Create a free Vercel account and import the GitHub repo (one-time browser sign-in)
- [ ] Deploy a placeholder page to confirm the pipeline works
- [ ] Confirm the `*.vercel.app` project name

**Done when:** a placeholder page is live, and pushing a change updates it automatically.

### Phase 1 — Content and fixes
- [ ] Extract all text from Figma into content files
- [ ] Apply every fix in [section 3](#3-issues-to-fix)
- [ ] Write a new Home intro
- [ ] Decide which of the 6 projects stay, and in what order
- [ ] Decide whether Qurious Media work gets its own case study
- [ ] Fix or replace the Bayern Munchen cover

**Done when:** all page text is final and approved.

### Phase 2 — Visual redesign
- [ ] Make 2–3 design directions (fonts, colors, layout) as live preview pages, starting from the current orange, dark and cream palette
- [ ] Pick one direction, or combine parts of several
- [ ] Lock in design tokens: color palette, type scale, spacing, corner radii
- [ ] Sketch the phone layout for the Home hero (the circles around the photo won't fit at 375px; likely a project list or grid instead)

**Alternative:** redesign in Figma first, then build from the updated file.

**Done when:** one direction is approved and its tokens are written down.

### Phase 3 — Images and video
- [ ] Export photos and mockups from Figma at 2×, organized by project
- [ ] Compress Motion and Videography clips to MP4 (target under ~10 MB each). Put longer videos on YouTube or Vimeo (free) and embed them.
- [ ] Write alt text for every image

**Done when:** every image and video each page needs is in the project folder.

### Phase 4 — Build
- [ ] Global layout: fonts, colors, floating Home and Back to Top buttons, contact footer
- [ ] Home page (desktop, tablet, phone)
- [ ] Reusable section blocks:
  - [ ] Full-width cover
  - [ ] Text + image
  - [ ] Logo grid
  - [ ] Carousel
  - [ ] Video
  - [ ] Image gallery
- [ ] **One case study as the template** (suggested: Vienna, which has the most varied sections). Review before continuing.
- [ ] Remaining case studies:
  - [ ] Bayern Munchen
  - [ ] Chateau
  - [ ] Medan Central Market
  - [ ] Enine
  - [ ] SMF
- [ ] Next and previous project links at the bottom of each case study

**Breakpoints:** phone 375px · tablet 768px · desktop 1440px

**Done when:** every page works and looks right at all three sizes.

### Phase 5 — Polish
- [ ] Page titles, descriptions and share preview images (for LinkedIn and WhatsApp links)
- [ ] Favicon
- [ ] Sitemap and robots.txt
- [ ] Color contrast check (orange text on the dark background)
- [ ] Keyboard navigation and focus states
- [ ] Lighthouse audit: performance, accessibility, SEO
- [ ] Turn on Vercel Web Analytics (free)

**Done when:** Lighthouse scores are 90+ and share previews look right.

### Phase 6 — CV and launch
- [ ] Export a **public CV PDF** for "View my Resume", without the street address or phone number. Email and LinkedIn are enough for a public file.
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
├── public/
│   ├── images/<project>/     # exported images
│   └── cv/                   # public CV PDF
└── PLAN.md
```

Each case study is a list of section blocks in `content/projects/`, so adding a new project means adding one content file and its images. No new page code is needed.

---

## 6. Needed from Ranto

- [ ] Sign in once to GitHub and Vercel (Phase 0)
- [ ] New Home intro text, or approval of a draft (Phase 1)
- [ ] Which projects to keep, and their order (Phase 1)
- [ ] Qurious Media images and text, if it gets a case study (Phase 1)
- [ ] The Bayern Munchen cover image (Phase 1)
- [ ] Pick a design direction (Phase 2)
- [ ] Source video files, if the Figma versions are previews only (Phase 3)
- [ ] Final review before launch (Phase 6)

---

## 7. Open questions

1. Are the `Frame/01–06/Active` travel-style pages part of the portfolio, or a separate project?
2. Is the Bayern Munchen blank cover intentional?
3. Public CV PDF without the address and phone number (recommended), or link to LinkedIn instead?
4. Redesign in live preview pages (recommended) or in Figma first?

---

## 8. Limits and costs

- **Vercel Hobby:** free, for personal, non-commercial sites, which a portfolio is. Bandwidth limits are far above what a portfolio uses.
- **GitHub:** free. Keep single files under 100 MB, so large videos go to YouTube or Vimeo.
- **Custom domain:** optional, later, ~$10–15/yr. Connecting it to Vercel takes a few minutes and needs no code changes.

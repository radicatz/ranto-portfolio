import type { CaseStudy, Theme } from "./types";

import logo from "@/assets/images/work/bayern/logo.svg";
import jerseyBack from "@/assets/images/work/bayern/jersey-back.jpg";
import partB from "@/assets/images/work/bayern/part-b.svg";
import partM from "@/assets/images/work/bayern/part-m.svg";
import partEagle from "@/assets/images/work/bayern/part-eagle.svg";
import variation1 from "@/assets/images/work/bayern/variation-1.jpg";
import variation2 from "@/assets/images/work/bayern/variation-2.jpg";
import variation3 from "@/assets/images/work/bayern/variation-3.jpg";
import variation4 from "@/assets/images/work/bayern/variation-4.jpg";
import variation5 from "@/assets/images/work/bayern/variation-5.jpg";
import variation6 from "@/assets/images/work/bayern/variation-6.jpg";
import typefaces from "@/assets/images/work/bayern/typefaces.jpg";
import before from "@/assets/images/work/bayern/before.jpg";
import after from "@/assets/images/work/bayern/after.jpg";
import elementsOld from "@/assets/images/work/bayern/elements-old.webp";
import elementsNew from "@/assets/images/work/bayern/elements-new.svg";
import pattern from "@/assets/images/work/bayern/pattern.svg";
import story1 from "@/assets/images/work/bayern/story-1.jpg";
import story2 from "@/assets/images/work/bayern/story-2.jpg";
import story3 from "@/assets/images/work/bayern/story-3.jpg";
import story4 from "@/assets/images/work/bayern/story-4.jpg";
import story5 from "@/assets/images/work/bayern/story-5.jpg";
import story6 from "@/assets/images/work/bayern/story-6.jpg";
import story7 from "@/assets/images/work/bayern/story-7.jpg";
import post1 from "@/assets/images/work/bayern/post-1.jpg";
import post2 from "@/assets/images/work/bayern/post-2.jpg";
import post3 from "@/assets/images/work/bayern/post-3.jpg";
import post4 from "@/assets/images/work/bayern/post-4.jpg";
import bus from "@/assets/images/work/bayern/bus.jpg";
import clothes1 from "@/assets/images/work/bayern/clothes-1.jpg";
import clothes2 from "@/assets/images/work/bayern/clothes-2.jpg";
import clothes3 from "@/assets/images/work/bayern/clothes-3.jpg";
import clothes4 from "@/assets/images/work/bayern/clothes-4.jpg";
import mockup1 from "@/assets/images/work/bayern/mockup-1.jpg";
import mockup2 from "@/assets/images/work/bayern/mockup-2.jpg";
import stadium from "@/assets/images/work/bayern/stadium.jpg";
import posters from "@/assets/images/work/bayern/posters.jpg";
import tickets from "@/assets/images/work/bayern/tickets.jpg";
import merch from "@/assets/images/work/bayern/merch.jpg";

// Source: Figma "Projects" page, component "Bayern Munchen" (80:18).
// A self-initiated concept for a real club, not commissioned by it; the copy says so.
// Copy is a draft based on the original Figma text; check it before launch.

const RED = "#dc052d";
const white: Theme = { bg: "#ffffff", text: "#1c1c1c", accent: RED };
const light: Theme = { bg: "#eeeeee", text: "#1c1c1c", accent: RED };
const red: Theme = { bg: RED, text: "#ffffff", accent: "#ffffff" };

export const bayern: CaseStudy = {
  cover: {
    mark: { src: logo, alt: "Bayern Munchen concept logo: a round white mark where a B and an M form a double-headed eagle" },
    bg: RED,
  },

  intro: {
    lead: [
      "A rebranding concept for FC Bayern München. The goal: reposition the club in the wider entertainment industry, as a brand that delivers lifestyle experiences beyond the pitch.",
      "Fashion, digital media, billboards and the fan community are the scope. So the logo had to be versatile, yet still feel right to the fans of Germany’s number one club.",
    ],
    facts: [
      { label: "Project", value: "Self-initiated concept" },
      { label: "Club", value: "FC Bayern München (not commissioned)" },
      { label: "Scope", value: "Logo, typography, graphic elements, merchandise, social media" },
      { label: "Keywords", value: "Modern, bold, heritage" },
    ],
  },

  sections: [
    {
      kind: "spotlight",
      theme: white,
      heading: {
        eyebrow: "Background",
        title: "More than a football club",
        body: "Bayern already lives far beyond match day, on shirts, screens and city walls. The concept gives it an identity built for all of them.",
      },
      picture: { src: jerseyBack, alt: "Back of a red Bayern shirt with BAYERN MUNCHEN lettered across the shoulders" },
    },
    {
      kind: "construction",
      theme: white,
      heading: {
        eyebrow: "Logo animation",
        title: "Drawn on the diamond grid",
        body: "The mark is constructed on the grid of the Bavarian diamond pattern, then fills in red.",
      },
      label: "Animation: a grid of diamonds and two guide circles are drawn, the logo’s outline is traced on them in red, then it fills in solid red as the grid wipes away",
      // Rebuilt in SVG from the After Effects render, in the units of logo.svg (360 × 360). Every straight
      // edge of the mark lies on one of two families of lines 35 units apart (at 99° and 47°); the guide
      // circles are the mark's outer and inner radius, and the axes are the edges of its crossbar.
      mark: {
        d: "m258.14 21.6-19.32 122.02a2.6 2.6 0 0 1-1.78 2.05l-31.72 9.7a2.56 2.56 0 0 1-3.28-2.85L225.27 5.8a179 179 0 0 0-63.3-4.93 2.56 2.56 0 0 0-1.62 4.3l21.94 23.53a10.2 10.2 0 0 1 2.56 8.6L168.3 141.83 96.1 64.42a10.3 10.3 0 0 1-2.56-8.59l5.03-31.79a2.56 2.56 0 0 0-3.75-2.65 179 179 0 0 0-49.75 39.45l101.3 108.63a2.57 2.57 0 0 1-1.12 4.2l-31.73 9.7a2.6 2.6 0 0 1-2.62-.7L26.67 92.33a2.56 2.56 0 0 0-4.12.5A179.4 179.4 0 0 0 7.94 232.55a179.5 179.5 0 0 0 93.4 109.21l4.25-26.9a10.3 10.3 0 0 0-4.73-10.32 147 147 0 0 1-62.03-81.46 147 147 0 0 1-4.78-65.54 2.56 2.56 0 0 1 4.41-1.28l59.8 64.04a2.6 2.6 0 0 0 2.56.7l57.74-17.65-23.87 150.76c32.19 8.41 66.09 7.68 97.9-2.1a179 179 0 0 0 82.32-53L210.78 187.4l57.76-17.67a2.6 2.6 0 0 0 1.78-2.04l13.71-86.6a2.56 2.56 0 0 1 4.42-1.28 147 147 0 0 1 32.7 57.02 147 147 0 0 1-5.86 102.22 10.2 10.2 0 0 0 1.84 11.2l18.56 19.9a179.4 179.4 0 0 0 16.36-142.77A179.4 179.4 0 0 0 261.77 19.7a2.56 2.56 0 0 0-3.63 1.9m9.1 277.56a147 147 0 0 1-44.07 22.03 147 147 0 0 1-48.86 6.4l17.34-109.45z",
        size: 360,
        color: RED,
      },
      grid: {
        spacing: 35,
        families: [
          { angle: 98.99, offset: 13.4 },
          { angle: 47.0, offset: 26.35 },
        ],
      },
      circles: [180, 147],
      axes: [
        [148, 172.9, 454, 79.3],
        [100, 221.1, 463, 110],
      ],
    },
    {
      kind: "parts",
      theme: white,
      heading: {
        eyebrow: "Logo concept",
        title: "Modern, bold, still Bayern",
        body: "A modern, simple logo that works across many applications, with enough history in it that fans keep the same pride. Its round shape comes from the old crest, itself shaped like a ball.",
      },
      parts: [
        { picture: { src: partB, alt: "The logo with its letter B in red" }, label: "Letter B", text: "The B of Bayern, built on the diamond grid." },
        { picture: { src: partM, alt: "The logo with its letter M in red" }, label: "Letter M", text: "The M of München, sharing strokes with the B so the two read as one mark." },
        {
          picture: { src: partEagle, alt: "The whole logo in red" },
          label: "Double-headed eagle",
          text: "Together they form a double-headed eagle, after the Reichsadler, the imperial eagle of Germany’s coats of arms.",
        },
      ],
    },
    {
      kind: "board",
      theme: white,
      heading: {
        eyebrow: "Logo variations",
        title: "One mark, every surface",
        body: "The mark pairs with the wordmark side by side or stacked, in red, white or black, so it holds up on any background.",
      },
      // In the Figma frame's order: top row, then bottom row.
      tiles: [
        { span: 4, picture: { src: variation1, alt: "Horizontal logo, red mark and black wordmark on white" } },
        { span: 4, picture: { src: variation2, alt: "Horizontal logo, wordmark then mark, in white on black" } },
        { span: 4, picture: { src: variation3, alt: "Stacked logo, red mark over black wordmark on white" } },
        { span: 4, picture: { src: variation4, alt: "Horizontal logo in white on red" } },
        { span: 4, picture: { src: variation5, alt: "Horizontal logo, black wordmark then red mark, on white" } },
        { span: 4, picture: { src: variation6, alt: "Stacked logo in black on light grey" } },
      ],
    },
    {
      kind: "board",
      theme: white,
      heading: {
        eyebrow: "Typefaces",
        title: "Three voices",
        body: "Blancat Mauris for expressive headlines, Andover for condensed, sporty titles and KoHo for everything you read.",
      },
      tiles: [
        {
          span: 12,
          cutout: true,
          picture: {
            src: typefaces,
            alt: "Type specimen: Blancat Mauris in italic and regular, Andover from bold to italic, and KoHo from bold to extra light, each with its alphabet",
          },
        },
      ],
    },
    {
      kind: "board",
      theme: red,
      heading: {
        eyebrow: "Before and after",
        title: "From crest to mark",
        body: "The crest becomes a single mark, simple enough for a stitch, an app icon or a stadium roof.",
      },
      tiles: [
        { span: 6, picture: { src: before, alt: "Before: the current FC Bayern München crest, blue and white diamonds in a red ring, on red" } },
        { span: 6, picture: { src: after, alt: "After: the concept logo in white on red" } },
      ],
    },
    {
      kind: "board",
      theme: white,
      heading: {
        eyebrow: "Graphic elements",
        title: "Mia san mia",
        body: "“Mia san mia”, we are who we are, is the club’s philosophy. It becomes a graphic element, redrawn so it can be stacked, repeated and framed by the mark for many uses.",
      },
      tiles: [
        { label: "Before", span: 12, cutout: true, picture: { src: elementsOld, alt: "The previous Mia san mia lettering: a grey script and a stacked grey block" } },
        {
          label: "After",
          span: 12,
          cutout: true,
          picture: { src: elementsNew, alt: "The new Mia san mia lettering in red: stacked between two marks, stacked alone, as a block and as a repeating line" },
        },
        {
          label: "Pattern, from the Bavarian diamonds of the old crest",
          span: 12,
          cutout: true,
          picture: { src: pattern, alt: "Two rows of red diamonds, the Bavarian diamond pattern" },
        },
      ],
    },
    {
      kind: "strip",
      theme: light,
      heading: {
        eyebrow: "Instagram stories",
        title: "Match day, every day",
        body: "Stories for signings, line-ups, the player of the match and the fans, in red, grey and black.",
      },
      duration: 6000,
      // In the Figma strip's order, left to right.
      pictures: [
        { src: story7, alt: "Story: Player of the match, Joshua Kimmich, on red diamonds" },
        { src: story1, alt: "Story: Mia san ein Verein in red lettering on grey, with rays of repeated text" },
        { src: story2, alt: "Story: the mark glowing red over a repeated Mia san mia on black" },
        { src: story3, alt: "Story: Mia san familia, with photos of fans in red" },
        { src: story4, alt: "Story: Welcome Leroy Sané, number 10, on red" },
        { src: story5, alt: "Story: Mia san mia between two marks, over grey diamonds" },
        { src: story6, alt: "Story: the line-ups for a match, in white on black" },
      ],
    },
    {
      kind: "staggered",
      theme: white,
      heading: {
        eyebrow: "Instagram feed",
        title: "Goals, wins and the fans",
        body: "Posts for goals, results and the community, with the lettering and mark as the constant.",
      },
      left: [
        { src: post1, alt: "Post: GOAL!!! over a player sliding on his knees in celebration" },
        { src: post4, alt: "Post: Full time 6–1, players celebrating together" },
      ],
      right: [
        { src: post2, alt: "Post: Miasanmia over a crowd of fans in red" },
        { src: post3, alt: "Post: Mia san ein Verein beside the red mark, on black" },
      ],
    },
    {
      kind: "full",
      theme: white,
      heading: {
        eyebrow: "Team bus",
        title: "On the road",
        body: "The team bus carries the mark large, and the wordmark along its side.",
      },
      picture: { src: bus, alt: "Red team bus with BAYERN MUNCHEN along the side and a large white mark at the back" },
    },
    {
      kind: "board",
      theme: white,
      heading: {
        eyebrow: "Apparel",
        title: "Made to be worn",
        body: "Hoodies and tees use the mark, the lettering and the repeating Mia san mia as a print.",
      },
      tiles: [
        { span: 6, picture: { src: clothes1, alt: "Red hoodie with the lettering down the sleeve" } },
        { span: 6, picture: { src: clothes2, alt: "Grey tee with a small stacked Mia san mia on the chest" } },
        { span: 6, picture: { src: clothes3, alt: "Black tee with the mark over a repeating Mia san mia print" } },
        { span: 6, picture: { src: clothes4, alt: "Grey hoodie with a large black mark" } },
      ],
    },
    {
      kind: "board",
      theme: white,
      heading: {
        eyebrow: "Merchandise",
        title: "From the shirt to the socks",
        body: "Kits, mugs, scarves, bags, hats and socks, with the profile on Instagram tying it all together.",
      },
      tiles: [
        {
          span: 6,
          picture: {
            src: mockup1,
            alt: "Collage: the mark embroidered on the red kit, a red mug, a player in the dressing room, wristbands, a scarf and a drawstring bag",
          },
        },
        {
          span: 6,
          picture: { src: mockup2, alt: "Collage: white and black bucket hats, the Instagram profile and a post on two phones, and white and red socks" },
        },
      ],
    },
    {
      kind: "full",
      theme: white,
      heading: {
        eyebrow: "In public",
        title: "Seen across the city",
        body: "The stadium, the walls around it and the ticket in every fan’s hand.",
      },
      picture: { src: stadium, alt: "The stadium bowl with the mark on the seats" },
    },
    {
      kind: "full",
      picture: { src: posters, alt: "A man walking past wall posters reading Mia san ein Verein" },
    },
    {
      kind: "full",
      picture: { src: tickets, alt: "Red match tickets for FC Bayern München against SC Freiburg" },
    },
    {
      kind: "full",
      picture: { src: merch, alt: "Merchandise set: a red ball, bottle, red tee and black hoodie, all with the mark" },
    },
  ],

  outro: {
    theme: red,
    logo: { src: logo, alt: "Bayern Munchen concept logo" },
  },
};

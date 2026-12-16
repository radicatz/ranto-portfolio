import type { StaticImageData } from "next/image";
import type { CaseStudy, Motif, Theme } from "./types";

import cover from "@/assets/images/work/mcm/cover.jpg";
import logo from "@/assets/images/work/mcm/logo.svg";
import constructionPoster from "@/assets/images/work/mcm/logo-construction.jpg";
import animationPoster from "@/assets/images/work/mcm/logo-animation.jpg";
import wordmarkOrange from "@/assets/images/work/mcm/wordmark-orange.svg";
import wordmarkGreen from "@/assets/images/work/mcm/wordmark-green.svg";
import partM from "@/assets/images/work/mcm/part-m.svg";
import partC from "@/assets/images/work/mcm/part-c.svg";
import partCentral from "@/assets/images/work/mcm/part-central.svg";
import variation1 from "@/assets/images/work/mcm/variation-1.svg";
import variation2 from "@/assets/images/work/mcm/variation-2.svg";
import variation3 from "@/assets/images/work/mcm/variation-3.svg";
import variation4 from "@/assets/images/work/mcm/variation-4.svg";
import variation5 from "@/assets/images/work/mcm/variation-5.svg";
import variation6 from "@/assets/images/work/mcm/variation-6.svg";
import pattern1 from "@/assets/images/work/mcm/pattern-1.svg";
import pattern2 from "@/assets/images/work/mcm/pattern-2.svg";
import pattern3 from "@/assets/images/work/mcm/pattern-3.svg";
import pattern4 from "@/assets/images/work/mcm/pattern-4.svg";
import pattern5 from "@/assets/images/work/mcm/pattern-5.svg";
import pattern6 from "@/assets/images/work/mcm/pattern-6.svg";
import merch from "@/assets/images/work/mcm/merch.jpg";
import billboard from "@/assets/images/work/mcm/billboard.jpg";
import posters from "@/assets/images/work/mcm/posters.jpg";
import wall1 from "@/assets/images/work/mcm/wall-1.jpg";
import wall2 from "@/assets/images/work/mcm/wall-2.jpg";
import wall3 from "@/assets/images/work/mcm/wall-3.jpg";
import wall4 from "@/assets/images/work/mcm/wall-4.jpg";

import tobaPhoto1 from "@/assets/images/work/mcm/motif-toba-1.webp";
import tobaPhoto2 from "@/assets/images/work/mcm/motif-toba-2.webp";
import mandailingPhoto1 from "@/assets/images/work/mcm/motif-mandailing-1.webp";
import simalungunPhoto1 from "@/assets/images/work/mcm/motif-simalungun-1.webp";
import simalungunPhoto2 from "@/assets/images/work/mcm/motif-simalungun-2.webp";
import pakpakPhoto1 from "@/assets/images/work/mcm/motif-pakpak-1.webp";
import pakpakPhoto2 from "@/assets/images/work/mcm/motif-pakpak-2.webp";
import pakpakPhoto3 from "@/assets/images/work/mcm/motif-pakpak-3.webp";
import karoPhoto1 from "@/assets/images/work/mcm/motif-karo-1.webp";
import melayuPhoto1 from "@/assets/images/work/mcm/motif-melayu-1.webp";
import melayuPhoto2 from "@/assets/images/work/mcm/motif-melayu-2.webp";
import niasPhoto1 from "@/assets/images/work/mcm/motif-nias-1.webp";
import niasPhoto2 from "@/assets/images/work/mcm/motif-nias-2.webp";
import banjarPhoto1 from "@/assets/images/work/mcm/motif-banjar-1.webp";
import acehPhoto1 from "@/assets/images/work/mcm/motif-aceh-1.webp";
import acehPhoto2 from "@/assets/images/work/mcm/motif-aceh-2.webp";
import indiaPhoto1 from "@/assets/images/work/mcm/motif-india-1.webp";
import indiaPhoto2 from "@/assets/images/work/mcm/motif-india-2.webp";
import minangPhoto1 from "@/assets/images/work/mcm/motif-minang-1.webp";
import arabPhoto1 from "@/assets/images/work/mcm/motif-arab-1.webp";
import arabPhoto2 from "@/assets/images/work/mcm/motif-arab-2.webp";
import jawaPhoto1 from "@/assets/images/work/mcm/motif-jawa-1.webp";
import jawaPhoto2 from "@/assets/images/work/mcm/motif-jawa-2.webp";
import jawaPhoto3 from "@/assets/images/work/mcm/motif-jawa-3.webp";
import tionghoaPhoto1 from "@/assets/images/work/mcm/motif-tionghoa-1.webp";
import tionghoaPhoto2 from "@/assets/images/work/mcm/motif-tionghoa-2.webp";
import tionghoaPhoto3 from "@/assets/images/work/mcm/motif-tionghoa-3.webp";

import tobaIcon1 from "@/assets/images/work/mcm/icon-toba-1.svg";
import tobaIcon2 from "@/assets/images/work/mcm/icon-toba-2.svg";
import mandailingIcon1 from "@/assets/images/work/mcm/icon-mandailing-1.svg";
import simalungunIcon1 from "@/assets/images/work/mcm/icon-simalungun-1.svg";
import simalungunIcon2 from "@/assets/images/work/mcm/icon-simalungun-2.svg";
import pakpakIcon1 from "@/assets/images/work/mcm/icon-pakpak-1.svg";
import pakpakIcon2 from "@/assets/images/work/mcm/icon-pakpak-2.svg";
import pakpakIcon3 from "@/assets/images/work/mcm/icon-pakpak-3.svg";
import karoIcon1 from "@/assets/images/work/mcm/icon-karo-1.svg";
import melayuIcon1 from "@/assets/images/work/mcm/icon-melayu-1.svg";
import melayuIcon2 from "@/assets/images/work/mcm/icon-melayu-2.svg";
import niasIcon1 from "@/assets/images/work/mcm/icon-nias-1.svg";
import niasIcon2 from "@/assets/images/work/mcm/icon-nias-2.svg";
import banjarIcon1 from "@/assets/images/work/mcm/icon-banjar-1.svg";
import acehIcon1 from "@/assets/images/work/mcm/icon-aceh-1.svg";
import acehIcon2 from "@/assets/images/work/mcm/icon-aceh-2.svg";
import indiaIcon1 from "@/assets/images/work/mcm/icon-india-1.svg";
import indiaIcon2 from "@/assets/images/work/mcm/icon-india-2.svg";
import minangIcon1 from "@/assets/images/work/mcm/icon-minang-1.svg";
import arabIcon1 from "@/assets/images/work/mcm/icon-arab-1.svg";
import arabIcon2 from "@/assets/images/work/mcm/icon-arab-2.svg";
import jawaIcon1 from "@/assets/images/work/mcm/icon-jawa-1.svg";
import jawaIcon2 from "@/assets/images/work/mcm/icon-jawa-2.svg";
import jawaIcon3 from "@/assets/images/work/mcm/icon-jawa-3.svg";
import tionghoaIcon1 from "@/assets/images/work/mcm/icon-tionghoa-1.svg";
import tionghoaIcon2 from "@/assets/images/work/mcm/icon-tionghoa-2.svg";
import tionghoaIcon3 from "@/assets/images/work/mcm/icon-tionghoa-3.svg";

// Source: Figma "Projects" page, component "MCM" (212:2457).
// Copy is a draft based on the original Figma text; check it before launch.

const white: Theme = { bg: "#ffffff", text: "#101023", accent: "#12552c" };
const cream: Theme = { bg: "#f0eaae", text: "#101023", accent: "#12552c" };
const light: Theme = { bg: "#f4f4f4", text: "#101023", accent: "#12552c" };
const night: Theme = { bg: "#101023", text: "#ffffff", accent: "#ede717" };

/** A motif photo with its alt text, and the icon drawn from it. */
const m = (photo: StaticImageData, alt: string, icon: StaticImageData): Motif => ({ photo: { src: photo, alt }, icon });

export const mcm: CaseStudy = {
  cover: {
    src: cover,
    alt: "Medan Central Market logo, a three-petal mark in green, orange and yellow, framed by colourful pattern tiles on cream",
  },

  intro: {
    lead: [
      "Medan Central Market is a fun market where you can find everything: food, souvenirs, music, a playground and a mini zoo. It is a flea market in a refurbished building in Medan, so it needed a look bright enough to shake off the feel of an old, used building.",
      "Fun, modern and cultural are the three words behind the brand. For the cultural part, each ethnic group that calls North Sumatra home became a modern icon in vibrant colours, and those icons became the pattern that covers the market, from tote bags to walls.",
    ],
    facts: [
      { label: "Client", value: "Medan Central Market" },
      { label: "Place", value: "Medan, North Sumatra" },
      { label: "Scope", value: "Logo, motion, pattern system, merchandise, signage" },
      { label: "Keywords", value: "Fun, modern, cultural" },
    ],
  },

  sections: [
    {
      kind: "film",
      theme: white,
      heading: {
        eyebrow: "Logo",
        title: "Drawn from circles",
        body: "The mark is built on a grid of circles. Three petals in green, orange and yellow meet at one point, like a flower opening, and the same rounded curves shape the wordmark.",
      },
      clip: {
        src: "/videos/mcm/logo-construction.mp4",
        poster: constructionPoster,
        alt: "Logo construction: guide circles are drawn, the three petals fill in, then the wordmark Medan Central Market appears",
      },
      // The Figma frame is mostly white around the logo; 2:1 keeps the whole drawing.
      crop: 2,
    },
    {
      kind: "emblem",
      theme: cream,
      heading: {
        eyebrow: "Logo animation",
        title: "A mark that won’t sit still",
        body: "In motion, the petals swing in from the edges, meet in the middle and bloom through the brand colours, as lively as the market itself.",
      },
      clip: {
        src: "/videos/mcm/logo-animation.mp4",
        poster: animationPoster,
        alt: "Logo animation: petals fly in and gather into the mark, which then blooms in orange, green and yellow",
      },
      sides: [
        { src: wordmarkOrange, alt: "Medan Central Market wordmark in orange" },
        { src: wordmarkGreen, alt: "Medan Central Market wordmark in dark green" },
      ],
    },
    {
      kind: "parts",
      theme: night,
      heading: {
        eyebrow: "Meaning",
        title: "M, C and the centre",
        body: "Look closer and the mark spells its own name.",
      },
      parts: [
        { picture: { src: partM, alt: "The mark with a yellow M traced across its petals" }, label: "Letter M", text: "The petals trace an M, for Medan and for Market." },
        { picture: { src: partC, alt: "The mark with a yellow C traced along its orange petal" }, label: "Letter C", text: "The orange petal curls into the C of Central." },
        { picture: { src: partCentral, alt: "The mark with yellow arrows pointing from every petal to its centre" }, label: "Central", text: "Every petal points to one centre: a place where everyone meets." },
      ],
    },
    {
      kind: "logos",
      theme: light,
      heading: {
        eyebrow: "Logo variations",
        title: "Six ways to sign",
        body: "Side by side, stacked, as initials or set in a ring of type, the logo fits a signboard, a stamp or a profile picture.",
      },
      logos: [
        // In the Figma frame's order: top row, then bottom row.
        { src: variation1, alt: "Horizontal logo: the mark beside the three-line wordmark" },
        { src: variation2, alt: "Mark above the initials MCM" },
        { src: variation5, alt: "Mark above the two-line wordmark" },
        { src: variation4, alt: "Mark above a stacked three-line wordmark" },
        { src: variation3, alt: "Mark inside a ring of type reading Medan Central Market" },
        { src: variation6, alt: "Mark at the top right, with the wordmark below it to the left" },
      ],
    },
    {
      kind: "palette",
      theme: white,
      heading: {
        eyebrow: "Coloring style",
        title: "Vibrant on purpose",
        body: "Deep navy and electric yellow lead, with soft creams for breathing room. Four families, green, pink, purple and orange, each give one zone of the market its colour. Click a colour to copy its code.",
      },
      main: [
        { hex: "#101023", name: "Navy" },
        { hex: "#ede717", name: "Yellow" },
        { hex: "#f0eaae", name: "Cream" },
        { hex: "#f0ec7f", name: "Lemon" },
        { hex: "#f4f4f4", name: "Paper" },
      ],
      families: [
        { name: "Green · Playground", swatches: [{ hex: "#12552c" }, { hex: "#347b45" }, { hex: "#6a9d7b" }, { hex: "#f9f8e5" }] },
        { name: "Pink · Fruits & vegetables", swatches: [{ hex: "#d33292" }, { hex: "#e59bc3" }, { hex: "#eab3d1" }, { hex: "#f3d4e5" }] },
        { name: "Purple · Music lounge", swatches: [{ hex: "#894b9c" }, { hex: "#9d72b0" }, { hex: "#c1a4cd" }, { hex: "#f5f2f8" }] },
        { name: "Orange · Food area", swatches: [{ hex: "#f05623" }, { hex: "#eeac45" }, { hex: "#e9b72b" }, { hex: "#f8f5db" }] },
      ],
    },
    {
      kind: "motifs",
      theme: light,
      heading: {
        eyebrow: "Graphic elements",
        title: "Fourteen cultures, one set of shapes",
        body: "North Sumatra is home to many ethnic groups. From each, we took a traditional motif, from Toba gorga carvings to Javanese batik and Chinese coins, and pared it down to a bold, modern icon. Hover over a motif to see its icon in colour.",
      },
      colors: ["#f05623", "#347b45", "#d33292", "#894b9c", "#e9b72b", "#12552c", "#9d72b0"],
      groups: [
        {
          name: "Toba",
          motifs: [
            m(tobaPhoto1, "Toba Batak gorga carving: white and red spirals on black", tobaIcon1),
            m(tobaPhoto2, "Four rounded orange bosses from a Toba Batak carving", tobaIcon2),
          ],
        },
        { name: "Mandailing", motifs: [m(mandailingPhoto1, "Mandailing weave: a white chevron on black and red", mandailingIcon1)] },
        {
          name: "Simalungun",
          motifs: [
            m(simalungunPhoto1, "Simalungun carved scroll motif in grey", simalungunIcon1),
            m(simalungunPhoto2, "Simalungun diamonds in black, white and red", simalungunIcon2),
          ],
        },
        {
          name: "Pakpak",
          motifs: [
            m(pakpakPhoto1, "Pakpak ornament: a four-pointed star in orange, black and white", pakpakIcon1),
            m(pakpakPhoto2, "Pakpak ornament: four orange petals around a cross", pakpakIcon2),
            m(pakpakPhoto3, "Pakpak ornament: a black sun wheel with an orange centre", pakpakIcon3),
          ],
        },
        { name: "Karo", motifs: [m(karoPhoto1, "Karo ornament of interlaced lines", karoIcon1)] },
        {
          name: "Melayu",
          motifs: [
            m(melayuPhoto1, "Malay ornament outline: a scalloped shape around a bud", melayuIcon1),
            m(melayuPhoto2, "Malay five-petal flower in grey", melayuIcon2),
          ],
        },
        {
          name: "Nias",
          motifs: [
            m(niasPhoto1, "Nias weave in blue, white and green", niasIcon1),
            m(niasPhoto2, "Nias eight-petal yellow flower in a circle", niasIcon2),
          ],
        },
        { name: "Banjar", motifs: [m(banjarPhoto1, "Banjar knot pattern in grey and black", banjarIcon1)] },
        {
          name: "Aceh",
          motifs: [
            m(acehPhoto1, "Acehnese four-lobed shape in grey", acehIcon1),
            m(acehPhoto2, "Acehnese embroidery in green, black and cream", acehIcon2),
          ],
        },
        {
          name: "India",
          motifs: [
            m(indiaPhoto1, "Indian mandala in orange line work", indiaIcon1),
            m(indiaPhoto2, "Indian paisley in pink on purple", indiaIcon2),
          ],
        },
        { name: "Minang", motifs: [m(minangPhoto1, "Minangkabau flower carving in line work", minangIcon1)] },
        {
          name: "Arab",
          motifs: [
            m(arabPhoto1, "Arabic geometric star lattice in white", arabIcon1),
            m(arabPhoto2, "Arabic mosaic star in colourful tiles", arabIcon2),
          ],
        },
        {
          name: "Jawa",
          motifs: [
            m(jawaPhoto1, "Javanese mega mendung cloud batik in blue", jawaIcon1),
            m(jawaPhoto2, "Javanese batik in brown and cream", jawaIcon2),
            m(jawaPhoto3, "Javanese kawung batik with four petals", jawaIcon3),
          ],
        },
        {
          name: "Tionghoa",
          motifs: [
            m(tionghoaPhoto1, "Yin and yang symbol", tionghoaIcon1),
            m(tionghoaPhoto2, "Chinese gold coin with a square hole", tionghoaIcon2),
            m(tionghoaPhoto3, "Chinese bagua mirror", tionghoaIcon3),
          ],
        },
      ],
    },
    {
      kind: "flipbook",
      theme: cream,
      heading: {
        eyebrow: "Pattern",
        title: "Shuffle the market",
        body: "On a grid, the icons become a pattern that reshuffles itself, so no two bags, posters or walls look the same.",
      },
      // Figma: each variant holds 0.8 s, then changes instantly to the next (1 → 2 → 3 → 6 → 5 → 4).
      interval: 800,
      frames: [
        { src: pattern1, alt: "Pattern of brand icons on navy, yellow and cream tiles, reshuffling every moment" },
        { src: pattern2, alt: "" },
        { src: pattern3, alt: "" },
        { src: pattern4, alt: "" },
        { src: pattern5, alt: "" },
        { src: pattern6, alt: "" },
      ],
    },
    {
      kind: "full",
      theme: cream,
      heading: {
        eyebrow: "Merchandise",
        title: "Take a piece home",
        body: "Pins, tote bags, T-shirts and business cards carry the mark and the pattern in the market’s orange and yellow.",
      },
      picture: { src: merch, alt: "Merchandise: a patterned tote bag, business cards, two pins with the mark and an orange T-shirt" },
      // Laid out close to its edges: shown whole, without the parallax trim.
      whole: true,
    },
    {
      kind: "full",
      theme: white,
      heading: {
        eyebrow: "Billboard",
        title: "Langsung merapat",
        body: "The opening billboard pairs market life with the pattern and one call to action, “Langsung merapat, jangan ragu”: come on over, don’t hesitate.",
      },
      picture: { src: billboard, alt: "Billboard against a blue sky: a market photo beside the pattern and the lines Langsung Merapat, Jangan Ragu, 02 02 22" },
    },
    {
      kind: "full",
      theme: white,
      heading: {
        eyebrow: "Posters",
        title: "Icons, larger than life",
        body: "A poster series blows the icons up to giant scale: stools, fruit, a parasol and a coffee cup, each set in the colours of its zone.",
      },
      picture: { src: posters, alt: "A wall of posters in green, pink, orange and purple, each with a giant icon on the pattern" },
    },
    {
      kind: "zones",
      theme: cream,
      heading: {
        eyebrow: "Wayfinding",
        title: "A colour for every zone",
        body: "Murals mark the market’s four zones, each in its own colour family, so visitors know where they are at a glance. Pick a zone, or let the wall change on its own.",
      },
      // Figma cycles the wall every 0.8 s; slower here so each zone's name can be read.
      interval: 2400,
      zones: [
        { name: "Fruits & vegetables", color: "#d33292", picture: { src: wall1, alt: "Pink mural reading Fruits & Vegetables, with a watermelon, carrots, an apple and a pineapple, as a man walks past" } },
        { name: "Music lounge", color: "#894b9c", picture: { src: wall2, alt: "Purple mural reading Music Lounge, with a guitar, a saxophone and music notes" } },
        { name: "Food area", color: "#f05623", picture: { src: wall3, alt: "Orange mural reading Food Area, with a food stall, noodles, skewers and drinks" } },
        { name: "Playground", color: "#347b45", picture: { src: wall4, alt: "Green mural reading Playground, with a slide, a playhouse and a Ferris wheel" } },
      ],
    },
  ],

  // White, so it doesn't run into the cream wayfinding band above it.
  outro: {
    theme: white,
    logo: { src: logo, alt: "Medan Central Market logo" },
    decor: [{ src: pattern3, corner: "top-right", size: 560 }],
  },
};

import type { CaseStudy, Theme } from "./types";

import cover from "@/assets/images/work/vienna/cover.jpg";
import facade from "@/assets/images/work/vienna/facade.jpg";
import render1 from "@/assets/images/work/vienna/render-1.jpg";
import render2 from "@/assets/images/work/vienna/render-2.jpg";
import render3 from "@/assets/images/work/vienna/render-3.jpg";
import logo1 from "@/assets/images/work/vienna/logo-1.png";
import logo2 from "@/assets/images/work/vienna/logo-2.png";
import logo3 from "@/assets/images/work/vienna/logo-3.png";
import logoDark from "@/assets/images/work/vienna/logo-dark.png";
import flags from "@/assets/images/work/vienna/flags.jpg";
import aerial from "@/assets/images/work/vienna/social-aerial.jpg";
import environment from "@/assets/images/work/vienna/social-environment.jpg";
import sprinkler from "@/assets/images/work/vienna/social-sprinkler.jpg";
import yoga from "@/assets/images/work/vienna/social-yoga.jpg";
import heartOfNature from "@/assets/images/work/vienna/social-heart-of-nature.jpg";
import lanyard from "@/assets/images/work/vienna/lanyard.jpg";
import banners from "@/assets/images/work/vienna/banners.jpg";
import tshirt from "@/assets/images/work/vienna/tshirt.jpg";
import story1 from "@/assets/images/work/vienna/story-1.jpg";
import story2 from "@/assets/images/work/vienna/story-2.jpg";
import story3 from "@/assets/images/work/vienna/story-3.jpg";
import story4 from "@/assets/images/work/vienna/story-4.jpg";
import story5 from "@/assets/images/work/vienna/story-5.jpg";
import story6 from "@/assets/images/work/vienna/story-6.jpg";
import story7 from "@/assets/images/work/vienna/story-7.jpg";
import leaf from "@/assets/images/work/vienna/leaf.jpg";
import motion1 from "@/assets/images/work/vienna/motion-1.jpg";
import motion2 from "@/assets/images/work/vienna/motion-2.jpg";
import motion3 from "@/assets/images/work/vienna/motion-3.jpg";
import motion4 from "@/assets/images/work/vienna/motion-4.jpg";
import canopy from "@/assets/images/work/vienna/canopy.jpg";
import flyers from "@/assets/images/work/vienna/flyers.jpg";
import phoneFeed from "@/assets/images/work/vienna/phone-feed.webp";
import phoneProfile from "@/assets/images/work/vienna/phone-profile.webp";
import sun from "@/assets/images/work/vienna/sun.svg";

// Source: Figma "Projects" page, component "Vienna" (146:356).
// Copy is a draft based on the original Figma text; check it before launch.

const white: Theme = { bg: "#ffffff", text: "#1c1c1c", accent: "#285a28" };
const paper: Theme = { bg: "#f4efe3", text: "#1c1c1c", accent: "#285a28" };
const yellow: Theme = { bg: "#fad264", text: "#1c1c1c", accent: "#285a28", texture: true };
const green: Theme = { bg: "#285a28", text: "#ffffff", accent: "#fad264", texture: true };

// The sun pattern, whole, placed where each Figma frame has it; the band cuts off what falls outside.
const ORANGE = "#f05a2d";
const LEMON = "#faeb0f";

export const vienna: CaseStudy = {
  cover: { src: cover, alt: "Vienna logo, a tree inside an arch, on a deep green background" },

  intro: {
    lead: [
      "Vienna is the greenest urban residence in Medan. Under the tagline “The Green City of Dreams”, we built a brand identity that shows everything Vienna offers, rooted in a single word: growth.",
      "Fresh air, trees, open space, a lake, mountain views and smart-city living are what Vienna feels like. They became the source for every visual and every piece of content, across a scope that ran from collaterals to social media.",
    ],
    facts: [
      { label: "Client", value: "Vienna, Medan" },
      { label: "Sector", value: "Residential property" },
      { label: "Scope", value: "Brand identity, collaterals, social media, motion" },
      { label: "Tagline", value: "The Green City of Dreams" },
    ],
    feature: { src: facade, alt: "Architectural render of Vienna's two-storey houses with trees and a white car" },
    gallery: [
      { src: render1, alt: "Render of a Vienna house facade in grey stone, seen from below" },
      { src: render2, alt: "Render of a row of Vienna houses with carports" },
      { src: render3, alt: "Render of Vienna houses along a street lined with pink-blossom trees" },
    ],
  },

  sections: [
    {
      kind: "logos",
      theme: white,
      heading: {
        eyebrow: "Logo",
        title: "One tree, three lockups",
        body: "The tree emblem grows inside an arch, the shape that frames the whole identity. It comes as a stacked logo, a horizontal lockup and an arch-only version, so the brand holds together at any size.",
      },
      logos: [
        { src: logo1, alt: "Vienna stacked logo: tree emblem above the wordmark" },
        { src: logo2, alt: "Vienna horizontal logo with the tagline The Green City of Dreams" },
        { src: logo3, alt: "Vienna logo with the arch outline above the wordmark and tagline" },
      ],
    },
    {
      kind: "full",
      theme: white,
      heading: {
        eyebrow: "Environmental",
        title: "Flying the colours",
        body: "Flags take the sun pattern outdoors in Vienna orange and green, so the site is recognisable from the road.",
      },
      picture: { src: flags, alt: "Four Vienna flags in orange and green flying against a blue sky" },
    },
    {
      kind: "staggered",
      theme: yellow,
      heading: {
        eyebrow: "Social media",
        title: "A feed full of light",
        body: "Posts pair everyday moments with the arch and the sun pattern, mixing lifestyle photography, the masterplan and short reads on green living, so the feed feels open, green and warm.",
      },
      // Figma: behind the first post on the right, peeking out above it and to the right.
      decor: [{ src: sun, color: ORANGE, corner: "top-right", offset: [0.32, 0.18], spin: true }],
      left: [
        { src: aerial, alt: "Aerial render of the Vienna masterplan surrounded by forest" },
        { src: environment, alt: "Instagram post “Efek Lingkungan Terhadap Kehidupan Manusia” with a man reading inside an arch frame" },
        { src: sprinkler, alt: "Instagram post of a boy running through a garden sprinkler, framed by the arch and the sun pattern" },
      ],
      right: [
        { src: yoga, alt: "Instagram post of a woman meditating at home beside the Vienna arch" },
        { src: heartOfNature, alt: "Instagram post with green contour lines and the line “Bringing the Heart of Nature into the City”" },
      ],
    },
    {
      kind: "staggered",
      theme: white,
      heading: {
        eyebrow: "Collaterals",
        title: "From lanyards to launch banners",
        body: "Off screen, the identity carries onto staff lanyards, T-shirts and the banners for the grand launch, all in the same green, orange and sun motif.",
      },
      left: [
        { src: lanyard, alt: "Green Vienna lanyard with an ID card" },
        { src: banners, alt: "Two orange vertical banners announcing the Peluncuran Perdana launch" },
      ],
      right: [{ src: tshirt, alt: "Man wearing a green Vienna T-shirt with the contour-line graphic" }],
    },
    {
      kind: "carousel",
      theme: paper,
      heading: {
        eyebrow: "Instagram stories",
        title: "Facilities, one story at a time",
        body: "A stories series introduces Vienna's facilities, from the premium clubhouse to the jogging track. Each one pairs a photo with the arch and its own colour, so the set reads as a family. Drag or swipe to browse.",
      },
      slides: [
        { src: story1, alt: "Story: Premium Club House, on dark green" },
        { src: story2, alt: "Story: Fitness Centre, on orange" },
        { src: story3, alt: "Story: Swimming Pool, on blue" },
        { src: story4, alt: "Story: Meeting Area, on pink" },
        { src: story5, alt: "Story: Playground, on yellow" },
        { src: story6, alt: "Story: Jogging Track, on turquoise" },
        { src: story7, alt: "Story: Gowes Terpanjang cycling track, on green" },
      ],
    },
    {
      kind: "spotlight",
      theme: white,
      heading: {
        eyebrow: "Imagery",
        title: "Nature, up close",
        body: "Even the nature photography carries the brand: a thin arch outline set among dew-covered leaves, as calm and green as the place itself.",
      },
      picture: { src: leaf, alt: "Round green leaves covered in dew, with a thin arch outline in the middle" },
    },
    {
      kind: "clips",
      theme: green,
      heading: {
        eyebrow: "Motion",
        title: "Moments that move",
        body: "Short loops for social media: a brand film that travels through forest, mist and water before the logo grows into place, the sun pattern spinning up around the emblem, and quiet cinemagraphs like steam rising from a morning coffee.",
      },
      // Figma centres it on the frame's top-left corner; here that corner holds the heading, so it sits
      // on the bottom-left one instead. On phones that crowds the clip list, so it goes behind the clip.
      decor: [{ src: sun, color: LEMON, corner: "bottom-left", offset: [0, 0], rotate: 31, spin: true, phoneBehindClip: true }],
      // Shown one at a time as a slideshow, so each clip gets its own moment.
      clips: [
        {
          src: "/videos/vienna/motion-1.mp4",
          poster: motion1,
          alt: "Brand film: forest, mist and water footage ending on the Vienna logo",
          title: "Brand film",
          note: "Forest, mist and water, then the logo grows into place.",
        },
        // Built from Ranto's frame sequence (Vienna/PNG/Gif); replaces the bubbles loop, whose source isn't available.
        {
          src: "/videos/vienna/motion-2.mp4",
          poster: motion2,
          alt: "A boy in a red cape and boxing gloves throws a punch as his shadow moves on the wall, with the line “Live by the Dream”",
          title: "Live by the Dream",
          note: "A boy in a red cape throws a punch while his shadow fights on the wall.",
        },
        {
          src: "/videos/vienna/motion-3.mp4",
          poster: motion3,
          alt: "Orange sun pattern turning around the Vienna emblem, which settles into the logo",
          title: "The sun emblem",
          note: "The sun pattern spins up around the emblem and settles into the logo.",
        },
        {
          src: "/videos/vienna/motion-4.mp4",
          poster: motion4,
          alt: "Cinemagraph of steam rising from a coffee cup, with the line “an Inspiring Morning”",
          title: "An Inspiring Morning",
          note: "A cinemagraph: steam rising from the morning coffee.",
        },
      ],
    },
    {
      kind: "quote",
      quote: "Bringing the heart of nature into the city.",
      cite: "Vienna campaign line",
      picture: { src: canopy, alt: "Looking up through a forest canopy to an arch of open sky" },
    },
    {
      kind: "full",
      theme: white,
      heading: {
        eyebrow: "Print",
        title: "Pre-launch flyers",
        body: "For the pre-launch, the sun pattern goes full scale on flyers in orange, yellow and green, each carrying the date, the venue and the tagline.",
      },
      picture: { src: flyers, alt: "Vienna pre-launch flyers in orange, yellow and green laid out in a grid" },
    },
  ],

  outro: {
    theme: green,
    logo: { src: logoDark, alt: "Vienna tree emblem" },
    devices: [
      { src: phoneFeed, alt: "Phone showing a Vienna Instagram post of a forest canopy" },
      { src: phoneProfile, alt: "Phone showing the Vienna Instagram profile grid and highlights" },
    ],
    // Behind the phones, as in the Figma "Thank you" frame.
    decor: [{ src: sun, color: LEMON, corner: "bottom-left", at: { x: "56%", y: "64%" }, spin: true }],
  },
};

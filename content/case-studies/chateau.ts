import type { CaseStudy, Theme } from "./types";

import cover from "@/assets/images/work/chateau/cover.jpg";
import logo from "@/assets/images/work/chateau/logo.svg";
import interior1 from "@/assets/images/work/chateau/interior-1.jpg";
import interior2 from "@/assets/images/work/chateau/interior-2.jpg";
import interior3 from "@/assets/images/work/chateau/interior-3.jpg";
import variation1 from "@/assets/images/work/chateau/variation-1.svg";
import variation2 from "@/assets/images/work/chateau/variation-2.svg";
import variation3 from "@/assets/images/work/chateau/variation-3.svg";
import variation4 from "@/assets/images/work/chateau/variation-4.svg";
import patternHeavy from "@/assets/images/work/chateau/pattern-heavy.webp";
import patternSoft from "@/assets/images/work/chateau/pattern-soft.webp";
import food1 from "@/assets/images/work/chateau/food-1.jpg";
import food2 from "@/assets/images/work/chateau/food-2.jpg";
import billboard from "@/assets/images/work/chateau/billboard.jpg";
import apron1 from "@/assets/images/work/chateau/apron-1.jpg";
import apron2 from "@/assets/images/work/chateau/apron-2.jpg";
import menu from "@/assets/images/work/chateau/menu.jpg";
import bags from "@/assets/images/work/chateau/bags.jpg";
import wrap from "@/assets/images/work/chateau/wrap.jpg";
import placemat from "@/assets/images/work/chateau/placemat.jpg";

// Source: Figma "Projects" page, component "Chateau" (165:16104).
// Copy is a draft based on the original Figma text; check it before launch.

const white: Theme = { bg: "#ffffff", text: "#141a26", accent: "#1e4559" };
const ivory: Theme = { bg: "#fff3c8", text: "#141a26", accent: "#1e4559" };
const navy: Theme = { bg: "#1e4559", text: "#ffffff", accent: "#f2b705" };

export const chateau: CaseStudy = {
  cover: { src: cover, alt: "Chateau logo in gold and ivory on deep blue" },

  intro: {
    lead: [
      "Chateau is a fusion restaurant serving Asian and European food. Château means castle, so the identity brings a royal feeling to every visit.",
      "The challenge: the interior was already designed, and the client had already chosen their colour, blue. The identity had to match the room while keeping that sense of royalty.",
    ],
    facts: [
      { label: "Client", value: "Chateau" },
      { label: "Sector", value: "Restaurant, Asian and European fusion" },
      { label: "Scope", value: "Logo, pattern, signage, uniform, menu, packaging" },
      { label: "Brief", value: "Royal, and true to the interior" },
    ],
    feature: { src: interior1, alt: "Render of the Chateau dining room: blue banquettes and chairs, warm wood, gold trim and a backlit marble wall" },
  },

  sections: [
    {
      kind: "spotlight",
      theme: ivory,
      heading: {
        eyebrow: "Interior",
        title: "Made for the room",
        body: "The identity starts from the space: deep blue upholstery, warm wood, gold trim and a marbled stone wall. Every piece of the brand had to feel at home in it.",
      },
      picture: { src: interior2, alt: "Render of the Chateau entrance corridor, with the open kitchen behind dark tiles" },
    },
    {
      kind: "logos",
      theme: white,
      heading: {
        eyebrow: "Logo",
        title: "The â of château",
        body: "The mark is the â of château, its circumflex sitting like a crown over a castle arch. It comes stacked, as a monogram, as a wordmark and side by side.",
      },
      // In the Figma frame's order: top row, then bottom row.
      logos: [
        { src: variation1, alt: "Stacked logo: the gold mark above the navy wordmark chateau" },
        { src: variation2, alt: "The mark alone: a gold â in a circle" },
        { src: variation4, alt: "Horizontal logo: the gold mark beside the navy wordmark" },
        { src: variation3, alt: "Wordmark in gold, with the â's crown" },
      ],
    },
    {
      kind: "full",
      picture: { src: interior3, alt: "Render of the Chateau dining room by the window, with blue chairs and the marble wall" },
    },
    {
      kind: "palette",
      theme: white,
      heading: {
        eyebrow: "Colors",
        title: "Blue, gold and ivory",
        body: "The client’s blue leads, gold adds the crown and ivory keeps it warm, all taken from the room itself. Click a colour to copy its code.",
      },
      main: [
        { hex: "#1e4559", name: "Azure Dream" },
        { hex: "#f2b705", name: "Amber Crown" },
        { hex: "#fff3c8", name: "Ivory Chiffon" },
        // Figma labels this one "Ivory Chiffon" too, which looks like a copy-paste slip; check the name.
        { hex: "#141a26", name: "Midnight" },
      ],
    },
    {
      kind: "board",
      theme: navy,
      heading: {
        eyebrow: "Pattern",
        title: "Marble, two ways",
        body: "A marbled pattern, like the veins in the restaurant’s stone wall, comes in two weights: heavy in ivory for big surfaces, soft in gold for a lighter touch.",
      },
      tiles: [
        { label: "Heavy", span: 6, cutout: true, picture: { src: patternHeavy, alt: "Heavy pattern: wide ivory marble veins" } },
        { label: "Soft", span: 6, cutout: true, picture: { src: patternSoft, alt: "Soft pattern: fine gold marble veins" } },
      ],
    },
    {
      kind: "staggered",
      theme: white,
      heading: {
        eyebrow: "Photography",
        title: "Plated with care",
        body: "The photography direction keeps food on clean white plates and soft light, so the plating and the gold details do the talking.",
      },
      left: [{ src: food1, alt: "Sliced bone-in steak on a white plate, beside a bowl of roasted vegetables" }],
      right: [{ src: food2, alt: "A fine-dining plate: meat on greens with mushrooms and a swoosh of dark sauce" }],
    },
    {
      kind: "full",
      theme: white,
      heading: {
        eyebrow: "Signage",
        title: "Bon appétit",
        body: "A screen at the entrance greets guests in blue and gold, with the marble pattern framing each message.",
      },
      picture: { src: billboard, alt: "Wall screen reading Bon Appétit, with a photo of a waiter lifting a cloche beside the gold pattern and a blue panel" },
    },
    {
      kind: "board",
      theme: white,
      heading: {
        eyebrow: "Uniform",
        title: "Dressed for service",
        body: "Navy aprons with gold straps and an ivory pocket carry the wordmark, so the staff look the part from the kitchen to the table.",
      },
      tiles: [
        { span: 6, cutout: true, picture: { src: apron1, alt: "Navy apron with gold straps and an ivory pocket, worn over an ivory shirt" } },
        { span: 6, cutout: true, picture: { src: apron2, alt: "The same navy apron on its own, with the gold wordmark on the pocket" } },
      ],
    },
    {
      kind: "full",
      theme: white,
      heading: {
        eyebrow: "Menu",
        title: "A menu in the house colours",
        body: "A slim menu folds the gold pattern into navy and ivory panels.",
      },
      picture: { src: menu, alt: "Slim Chateau menu in navy, ivory and gold, lying on white marble" },
    },
    {
      kind: "full",
      theme: ivory,
      heading: {
        eyebrow: "Packaging",
        title: "Take-away, the royal way",
        body: "Shopping bags and food wrap carry the pattern in navy and ivory, finished with gold handles and a gold seal.",
      },
      picture: { src: bags, alt: "Three Chateau shopping bags in navy and ivory with the marble pattern and gold handles" },
    },
    {
      kind: "full",
      picture: { src: wrap, alt: "Food wrapped in paper with the navy marble pattern, sealed with a gold sticker" },
    },
    {
      kind: "full",
      theme: white,
      heading: {
        eyebrow: "Table setting",
        title: "Set for a royal visit",
        body: "A placemat, napkin band, menu and coaster bring the identity all the way to the table.",
      },
      picture: { src: placemat, alt: "Table setting on marble: a white plate on a Chateau placemat, cutlery in a navy napkin band, the menu and a gold coaster" },
    },
  ],

  outro: {
    theme: navy,
    logo: { src: logo, alt: "Chateau logo" },
    decor: [{ src: patternSoft, corner: "top-right", size: 620 }],
  },
};

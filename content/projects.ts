import type { StaticImageData } from "next/image";
import enine from "@/assets/images/covers/enine.jpg";
import vienna from "@/assets/images/covers/vienna.jpg";
import chateau from "@/assets/images/covers/chateau.jpg";
import medanCentralMarket from "@/assets/images/covers/medan-central-market.jpg";
import smf from "@/assets/images/covers/smf.jpg";
import bayernMunchen from "@/assets/images/covers/bayern-munchen.jpg";
import enineHover from "@/assets/images/hover/enine.jpg";
import viennaHover from "@/assets/images/hover/vienna.jpg";
import chateauHover from "@/assets/images/hover/chateau.jpg";
import medanCentralMarketHover from "@/assets/images/hover/medan-central-market.jpg";
import smfHover from "@/assets/images/hover/smf.jpg";
import bayernMunchenHover from "@/assets/images/hover/bayern-munchen.jpg";

export type Project = {
  slug: string;
  name: string;
  /** Industry or client type. Placeholder values, to confirm in Phase 1. */
  sector: string;
  /** Scope of work. Placeholder values, to confirm in Phase 1. */
  tags: string[];
  /** Cover image. When missing, a coloured name tile is shown instead. */
  cover?: StaticImageData;
  /** Fallback tile colour when there is no cover yet. */
  tint: string;
  /**
   * Photo shown in the home page circle on hover (Figma component set
   * "Image Placeholder", 279:3600). `opacity` matches the photo layer there.
   */
  hover?: { src: StaticImageData; opacity: number };
};

/** Newest first. The home page circles, the work list and "Next project" all follow this order. */
export const projects: Project[] = [
  {
    slug: "smf",
    name: "SMF",
    sector: "Modest fashion",
    tags: ["Brand Design", "Social Media"],
    cover: smf,
    tint: "#ffffff",
    hover: { src: smfHover, opacity: 1 },
  },
  {
    slug: "enine",
    name: "Enine",
    sector: "Electric vehicles",
    tags: ["Visual Identity", "Social Media", "Photography", "Website"],
    cover: enine,
    tint: "#e4252b",
    hover: { src: enineHover, opacity: 1 },
  },
  {
    slug: "medan-central-market",
    name: "Medan Central Market",
    sector: "Food & beverage",
    tags: ["Brand Identity", "Pattern System"],
    cover: medanCentralMarket,
    tint: "#efe7b5",
    hover: { src: medanCentralMarketHover, opacity: 0.2 },
  },
  {
    slug: "vienna",
    name: "Vienna",
    sector: "Residential",
    tags: ["Brand Identity", "Collaterals", "Social Media", "Motion"],
    cover: vienna,
    tint: "#0f3b2c",
    hover: { src: viennaHover, opacity: 0.2 },
  },
  {
    slug: "chateau",
    name: "Chateau",
    sector: "Residential",
    tags: ["Brand Identity"],
    cover: chateau,
    tint: "#1d4253",
    hover: { src: chateauHover, opacity: 0.2 },
  },
  {
    slug: "bayern-munchen",
    name: "Bayern Munchen",
    sector: "Rebranding concept",
    tags: ["Logo", "Visual Identity", "Social Media"],
    // Last frame of the logo animation GIF; the animation is in public/videos/bayern-logo-animation.mp4
    cover: bayernMunchen,
    tint: "#dc052d",
    hover: { src: bayernMunchenHover, opacity: 0.2 },
  },
];

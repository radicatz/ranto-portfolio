import {
  Bricolage_Grotesque,
  Fraunces,
  Instrument_Serif,
  Plus_Jakarta_Sans,
} from "next/font/google";

// Body text in every direction. Also used in the current Figma design.
export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--nf-jakarta",
});

// Direction A: free stand-in for PP Editorial New Italic (the Figma font is a paid licence for web use).
export const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-instrument",
});

// Direction B: editorial serif.
export const fraunces = Fraunces({
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-fraunces",
});

// Direction C: bold grotesque.
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--nf-bricolage",
});

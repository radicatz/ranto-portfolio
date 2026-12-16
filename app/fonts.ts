import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";

// Body text. Same as the Figma design.
export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--nf-jakarta",
});

// Display text: free stand-in for PP Editorial New Italic (the Figma font needs a paid licence for web use).
export const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-instrument",
});

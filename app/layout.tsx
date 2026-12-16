import type { Metadata } from "next";
import { bricolage, fraunces, instrument, jakarta } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ranto Paskawan Lubis — Graphic Designer",
  description:
    "Graphic designer helping businesses stand out through branding, visual identity, packaging, social media and UI design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${instrument.variable} ${fraunces.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}

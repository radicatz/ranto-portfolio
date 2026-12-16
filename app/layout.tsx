import type { Metadata } from "next";
import { instrument, jakarta } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ranto Paskawan Lubis — Graphic Designer",
  description:
    "Graphic designer helping businesses stand out through branding, visual identity, packaging, social media and UI design.",
  // Work in progress: keep out of search results until launch (Phase 6).
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${instrument.variable} h-full antialiased`}>
      <body className="min-h-full bg-ink font-sans">{children}</body>
    </html>
  );
}

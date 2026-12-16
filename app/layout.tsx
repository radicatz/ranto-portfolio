import type { Metadata } from "next";
import { site } from "@/lib/site";
import { instrument, jakarta } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.description,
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

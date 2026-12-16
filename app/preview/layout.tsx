import type { Metadata } from "next";
import { PreviewBar } from "@/components/preview/PreviewBar";

// Previews are work in progress: keep them out of search results.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: LayoutProps<"/preview">) {
  return (
    <>
      {children}
      <PreviewBar />
    </>
  );
}

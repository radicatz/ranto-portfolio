import Link from "next/link";
import { SLIDE_OUT } from "@/components/motion/PageTransition";

/**
 * Figma: the Home / Back to Top buttons pinned top-left on every case study
 * (64px white circles, 16px from the edge, orange line icons).
 * Icons are simple stand-ins until the Streamline icons are exported from Figma.
 */
export function FloatingNav({ homeHref }: { homeHref: string }) {
  const button =
    "flex size-12 items-center justify-center rounded-full bg-white text-orange shadow-[0_2px_14px_rgb(0_0_0/0.18)] transition-transform duration-300 ease-out hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange md:size-16";

  return (
    <nav aria-label="Page" className="fixed left-3 top-3 z-40 flex flex-col gap-3 md:left-4 md:top-4 md:gap-4">
      <Link href={homeHref} transitionTypes={[SLIDE_OUT]} aria-label="Home" className={button}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9v11h5v-6h4v6h5V9" />
        </svg>
      </Link>
      <a href="#top" aria-label="Back to top" className={button}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20V4" />
          <path d="m5 11 7-7 7 7" />
        </svg>
      </a>
    </nav>
  );
}

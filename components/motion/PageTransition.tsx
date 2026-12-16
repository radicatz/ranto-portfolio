import { ViewTransition } from "react";

/** Link transition types used across the site. Pass one to `<Link transitionTypes={[...]}>`. */
export const SLIDE_IN = "slide-in-top"; // opening a project: new page slides down from the top
export const SLIDE_OUT = "slide-out-top"; // going back: current page slides up and away

/**
 * Wrap each page's content (in page.tsx, not a layout) so it takes part in the
 * slide transitions. Classes are styled in app/globals.css.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ [SLIDE_IN]: "vt-slide-in-top", [SLIDE_OUT]: "vt-stay", default: "none" }}
      exit={{ [SLIDE_IN]: "vt-stay", [SLIDE_OUT]: "vt-slide-out-top", default: "none" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

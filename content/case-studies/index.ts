import type { CaseStudy } from "./types";
import { smf } from "./smf";
import { vienna } from "./vienna";

/** Finished case studies by project slug. Projects without one show a short placeholder page. */
export const caseStudies: Partial<Record<string, CaseStudy>> = {
  smf,
  vienna,
};

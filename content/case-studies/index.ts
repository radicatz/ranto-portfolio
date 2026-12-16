import type { CaseStudy } from "./types";
import { chateau } from "./chateau";
import { enine } from "./enine";
import { mcm } from "./mcm";
import { smf } from "./smf";
import { vienna } from "./vienna";

/** Finished case studies by project slug. Projects without one show a short placeholder page. */
export const caseStudies: Partial<Record<string, CaseStudy>> = {
  smf,
  enine,
  "medan-central-market": mcm,
  vienna,
  chateau,
};

/**
 * The npm packages and their dist-tags.
 *
 * CI also uses this file before any dependency is installed. So only use Node.js built-ins here, and only TypeScript syntax
 * that Node.js can strip.
 */

import { normalizeBranchName } from "./branch-name.mts";

export const packageNames = ["dso-toolkit", "@dso-toolkit/react", "@dso-toolkit/angular"];

/** The dist-tags of branch releases whose branch no longer exists. */
export function getObsoleteDistTags(distTags: string[], branchNames: string[]) {
  const currentDistTags = branchNames.map(normalizeBranchName);

  return distTags.filter((distTag) => distTag.startsWith("ghi-") && !currentDistTags.includes(distTag));
}

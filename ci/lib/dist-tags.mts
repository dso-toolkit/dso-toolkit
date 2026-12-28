/**
 * The npm packages and their dist-tags.
 *
 * CI also uses this file before any dependency is installed. So only use Node.js built-ins here, and only TypeScript syntax
 * that Node.js can strip.
 */

import { normalizeBranchName } from "./branch-name.mts";

export const packageNames = ["dso-toolkit", "@dso-toolkit/react", "@dso-toolkit/angular"];

/** A maintenance release only has this dist-tag because npm requires one. The next build removes it. */
export const maintenanceReleaseDistTag = "maintenance-release";

/** The same version is not a maintenance release: that is a second run of a release that failed halfway. */
export function getOfficialDistTag(version: string, latestVersion: string) {
  const parts = parseVersion(version);
  const latestParts = parseVersion(latestVersion);
  const index = parts.findIndex((part, i) => part !== latestParts[i]);

  return index !== -1 && parts[index] < latestParts[index] ? maintenanceReleaseDistTag : "latest";
}

function parseVersion(version: string) {
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`Version "${version}" is not the version of an official release.`);
  }

  return version.split(".").map(Number);
}

/** `dso-toolkit` is published first, so its version is never behind the other packages. */
export async function getLatestVersion() {
  const response = await fetch("https://registry.npmjs.org/-/package/dso-toolkit/dist-tags");

  if (!response.ok) {
    throw new Error(`npm returned status ${response.status} for the dist-tags of dso-toolkit.`);
  }

  const { latest } = (await response.json()) as { latest: string };

  return latest;
}

/** The dist-tags of branch releases whose branch no longer exists, and the dist-tag of a maintenance release. */
export function getObsoleteDistTags(distTags: string[], branchNames: string[]) {
  const currentDistTags = branchNames.map(normalizeBranchName);

  return distTags.filter(
    (distTag) =>
      distTag === maintenanceReleaseDistTag || (distTag.startsWith("ghi-") && !currentDistTags.includes(distTag)),
  );
}

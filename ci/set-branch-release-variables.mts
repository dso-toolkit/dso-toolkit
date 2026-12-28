/**
 * Determines the version of a branch release and writes the environment variables for `branch-release.yml` to stdout.
 *
 * CI runs this file directly with Node.js, before any dependency is installed. So only use Node.js built-ins here, and
 * only TypeScript syntax that Node.js can strip.
 */

import { readFile } from "node:fs/promises";

import { normalizeBranchName } from "./lib/branch-name.mts";
import { getImage } from "./lib/docker-image.mts";
import { getBranchReleaseVersion } from "./lib/version.mts";

await main(process.env.GITHUB_REF_TYPE, process.env.GITHUB_REF_NAME, process.env.GITHUB_RUN_NUMBER);

async function main(refType: string | undefined, refName: string | undefined, runNumber: string | undefined) {
  if (refType !== "branch" || !refName) {
    throw new Error("A branch release can only be started from a branch.");
  }

  if (!runNumber) {
    throw new Error("No run number provided.");
  }

  const { version: packageVersion } = JSON.parse(await readFile("packages/dso-toolkit/package.json", "utf-8"));
  const version = getBranchReleaseVersion(refName, packageVersion, runNumber);

  console.info(`DT_VERSION=${version}`);
  console.info("DT_BRANCH_RELEASE=true");
  console.info(`DT_DIST_TAG=${normalizeBranchName(refName)}`);
  console.info(`DT_IMAGE=${getImage(version)}`);
}

/**
 * Determines the environment variables of a build and writes them for `ci.yml` to stdout.
 *
 * CI runs this file directly with Node.js, before any dependency is installed. So only use Node.js built-ins here, and
 * only TypeScript syntax that Node.js can strip.
 */

import { getBranchDeployPath } from "./lib/branch-name.mts";
import { getImage } from "./lib/docker-image.mts";
import { getOfficialVersion } from "./lib/version.mts";

main(process.env.GITHUB_REF_TYPE, process.env.GITHUB_REF_NAME);

function main(refType: string | undefined, refName: string | undefined) {
  if (!refType || !refName) {
    throw new Error("No branch or tag provided.");
  }

  const version = refType === "tag" ? getOfficialVersion(refName) : undefined;
  const deployPath = version ?? getBranchDeployPath(refName);

  if (version) {
    console.info(`DT_VERSION=${version}`);
    console.info("DT_DIST_TAG=latest");
  }

  console.info(`DT_DEPLOY_PATH=${deployPath}`);
  console.info(`DT_IMAGE=${getImage(deployPath)}`);
  console.info(
    `DT_CYPRESS_SNAPSHOT_MODE=${refName === "master" ? "CYPRESS_updateSnapshots=true" : "CYPRESS_requireSnapshots=true"}`,
  );
}

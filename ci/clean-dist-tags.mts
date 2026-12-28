/**
 * Removes the npm dist-tags of branch releases whose git branch is deleted, and of maintenance releases. The versions stay
 * available on npm.
 */

import { execFileSync } from "node:child_process";

import { Octokit } from "@octokit/rest";
import minimist from "minimist";

import { getObsoleteDistTags, packageNames } from "./lib/dist-tags.mts";

interface Args {
  githubToken: string | undefined;
}

const args = minimist<Args>(process.argv.slice(2));

main(args.githubToken).catch((error) => {
  // Cleaning up must not block a release, so this is a warning. The next deploy tries again.
  console.error(error);
  console.info("::warning::Could not clean up the dist-tags");
});

async function main(githubToken: string | undefined) {
  if (!githubToken) {
    throw new Error("No GitHub token provided");
  }

  const branchNames = await getIssueBranchNames(githubToken);

  for (const packageName of packageNames) {
    for (const distTag of getObsoleteDistTags(await getDistTags(packageName), branchNames)) {
      console.info(`Removing dist-tag ${distTag} from ${packageName}`);

      try {
        execFileSync("pnpm", ["dist-tag", "rm", packageName, distTag], { stdio: "inherit" });
      } catch {
        // The next deploy tries again. A simultaneous deploy may also have removed the dist-tag already.
        console.info(`::warning::Could not remove dist-tag ${distTag} from ${packageName}`);
      }
    }
  }
}

async function getIssueBranchNames(githubToken: string) {
  const octokit = new Octokit({ auth: githubToken });

  const branches = await octokit.paginate(octokit.repos.listBranches, {
    owner: "dso-toolkit",
    repo: "dso-toolkit",
    per_page: 100,
  });

  return branches.map((branch) => branch.name);
}

async function getDistTags(packageName: string) {
  const response = await fetch(`https://registry.npmjs.org/-/package/${packageName}/dist-tags`);

  if (!response.ok) {
    throw new Error(`npm returned status ${response.status} for the dist-tags of ${packageName}.`);
  }

  return Object.keys((await response.json()) as Record<string, string>);
}

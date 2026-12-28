/**
 * The names that are derived from the name of a branch.
 *
 * CI also uses this file before any dependency is installed. So only use Node.js built-ins here, and only TypeScript syntax
 * that Node.js can strip.
 */

/**
 * `#2345-Some description` becomes `ghi-2345-some-description`. This is the path of the branch deploy, the dist-tag of the
 * branch release and the tag of the Docker image. So only use characters that are safe in all of them. A Docker tag has a
 * maximum of 128 characters.
 */
export function normalizeBranchName(branchName: string) {
  return branchName
    .replace(/^#/, "ghi-")
    .normalize("NFD")
    .replace(/\p{Mark}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 100)
    .replace(/-$/, "");
}

/** The path of the website, Storybook and the CDN for a branch. An official release uses its version as path. */
export function getBranchDeployPath(branchName: string) {
  if (branchName === "master" || branchName === "test") {
    return branchName;
  }

  if (!branchName.startsWith("#")) {
    throw new Error(`Branch "${branchName}" does not start with an issue number, like "#2345-some-description".`);
  }

  return normalizeBranchName(branchName);
}

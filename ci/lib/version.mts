/**
 * The version of an official release and of a branch release.
 *
 * CI also uses this file before any dependency is installed. So only use Node.js built-ins here, and only TypeScript syntax
 * that Node.js can strip.
 */

/** The version of an official release: the tag `v67.0.0` releases version `67.0.0`. */
export function getOfficialVersion(tagName: string) {
  if (!/^v\d+\.\d+\.\d+$/.test(tagName)) {
    throw new Error(
      `Tag "${tagName}" is not an official release, like "v67.0.0". Use the "Branch release" workflow for a branch release.`,
    );
  }

  return tagName.slice(1);
}

/** `67.0.0-ghi-2345.12` is published by run 12 of the workflow "Branch release". */
export function getBranchReleaseVersion(branchName: string, packageVersion: string, runNumber: string) {
  const issueId = /^#(\d+)(?:-|$)/.exec(branchName)?.[1];

  if (!issueId) {
    throw new Error(`Branch "${branchName}" does not start with an issue number, like "#2345-some-description".`);
  }

  if (!/^\d+\.\d+\.\d+$/.test(packageVersion)) {
    throw new Error(`Version "${packageVersion}" in package.json is not the version of an official release.`);
  }

  return `${packageVersion}-ghi-${issueId}.${runNumber}`;
}

export interface VersionLink {
  label: string;
  url: string;
}

export interface VersionMenu {
  current: VersionLink | undefined;
  /** The main branch, followed by the latest releases */
  versions: VersionLink[];
  branches: VersionLink[];
  allVersions: VersionLink | undefined;
}

interface Version {
  version: string;
  branch?: string;
  label?: string;
}

const mainBranches = ["main", "master"];
const numberOfReleases = 5;

/**
 * Creates the menu from the contents of `versions.json`.
 *
 * @param versionsJson The parsed contents of `versions.json`
 * @param versionsUrl The absolute URL of `versions.json`. Each version is a directory next to this file.
 * @param pathname The path of the current page
 */
export function getVersionMenu(versionsJson: unknown, versionsUrl: string, pathname: string): VersionMenu {
  if (!isObject(versionsJson) || !Array.isArray(versionsJson["versions"])) {
    throw new Error(`${versionsUrl} has no list of versions`);
  }

  const versions = versionsJson["versions"].filter(isVersion);
  const toLink = ({ version, label }: Version) => ({
    label: label ?? version,
    url: new URL(`${version}/`, versionsUrl).href,
  });

  return {
    current: versions.map(toLink).find(({ url }) => pathname.startsWith(new URL(url).pathname)),
    versions: [
      ...versions.filter(({ branch }) => branch !== undefined && mainBranches.includes(branch)),
      ...versions.filter(isRelease).reverse().slice(0, numberOfReleases),
    ].map(toLink),
    branches: versions.filter(({ branch }) => branch === "topic").map(toLink),
    allVersions: getAllVersions(versionsJson["allVersions"], versionsUrl),
  };
}

function getAllVersions(allVersions: unknown, versionsUrl: string): VersionLink | undefined {
  if (!isObject(allVersions) || typeof allVersions["label"] !== "string" || typeof allVersions["url"] !== "string") {
    return undefined;
  }

  return { label: allVersions["label"], url: new URL(allVersions["url"], versionsUrl).href };
}

/** A pre-release, like `1.2.0-alpha.0`, is not a release. */
function isRelease({ version, branch }: Version) {
  return branch === undefined && /^\d+\.\d+\.\d+$/.test(version);
}

function isVersion(value: unknown): value is Version {
  return (
    isObject(value) &&
    typeof value["version"] === "string" &&
    ["string", "undefined"].includes(typeof value["branch"]) &&
    ["string", "undefined"].includes(typeof value["label"])
  );
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

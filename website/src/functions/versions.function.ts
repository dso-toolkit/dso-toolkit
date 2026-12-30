const versionsUrl = "https://www.dso-toolkit.nl/versions.json";

let releases: Promise<string[]> | undefined;

/** The versions of all releases, the latest first. */
export function getReleases() {
  releases ??= fetchReleases();

  return releases;
}

/** A pre-release, like `1.2.0-alpha.0`, is never the latest release. */
export async function getLatestRelease() {
  return (await getReleases()).find((version) => !version.includes("-"));
}

export function getReleaseUrl(version: string) {
  return new URL(`${version}/`, versionsUrl).href;
}

async function fetchReleases() {
  const response = await fetch(versionsUrl, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${versionsUrl}: ${response.status}`);
  }

  const { versions } = (await response.json()) as { versions: Array<{ version: string; branch?: string }> };

  return versions
    .filter(({ branch }) => branch === undefined)
    .map(({ version }) => version)
    .reverse();
}

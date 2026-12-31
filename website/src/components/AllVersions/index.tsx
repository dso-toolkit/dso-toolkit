import Link from "@docusaurus/Link";
import React, { useEffect, useState } from "react";

import { getLatestRelease, getReleaseUrl, getReleases } from "@site/src/functions/versions.function";
import Details from "@theme/Details";

const numberOfMajors = 10;

export function AllVersions() {
  const [releases, setReleases] = useState<string[]>([]);
  const [latest, setLatest] = useState<string>();

  useEffect(() => {
    async function fetchData() {
      setReleases(await getReleases());
      setLatest(await getLatestRelease());
    }

    fetchData().catch(console.error);
  }, []);

  if (!latest) {
    return null;
  }

  const majors = groupByMajor(releases);

  return (
    <>
      <p>
        <strong>Nieuwste release:</strong> <ReleaseLink version={latest} />
      </p>
      <Majors majors={majors.slice(0, numberOfMajors)} />
      <Details summary="Oudere versies">
        <Majors majors={majors.slice(numberOfMajors)} />
      </Details>
    </>
  );
}

function Majors({ majors }: { majors: string[][] }) {
  return (
    <ul>
      {majors.map((releases) => (
        <li key={releases[0]}>
          {releases.map((version, index) => (
            <React.Fragment key={version}>
              {index > 0 && ", "}
              <ReleaseLink version={version} />
            </React.Fragment>
          ))}
        </li>
      ))}
    </ul>
  );
}

function ReleaseLink({ version }: { version: string }) {
  return <Link href={getReleaseUrl(version)}>{version}</Link>;
}

function groupByMajor(releases: string[]) {
  const majors = new Map<string, string[]>();

  for (const version of releases) {
    const major = version.slice(0, version.indexOf("."));

    majors.set(major, [...(majors.get(major) ?? []), version]);
  }

  return [...majors.values()];
}

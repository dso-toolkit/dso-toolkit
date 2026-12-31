import React, { useEffect, useState } from "react";

import { getLatestRelease, getReleaseUrl } from "@site/src/functions/versions.function";
import DefaultNavbarItem, { Props } from "@theme/NavbarItem/DefaultNavbarItem";

export function LatestStorybook(props: Props) {
  const [version, setVersion] = useState<string>();

  useEffect(() => {
    getLatestRelease().then(setVersion).catch(console.error);
  }, []);

  if (!version) {
    return null;
  }

  return (
    <DefaultNavbarItem
      {...props}
      href={getReleaseUrl(version)}
      label={`📄 ${version}`}
      aria-label={`Storybook ${version}`}
    />
  );
}

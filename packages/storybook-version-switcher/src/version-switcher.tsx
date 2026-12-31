import React, { useEffect, useState } from "react";
import { ActionList, Button, PopoverProvider } from "storybook/internal/components";
import { addons } from "storybook/manager-api";

import { VersionLink, VersionMenu, getVersionMenu } from "./version-menu.js";

export function VersionSwitcher() {
  const [menu, setMenu] = useState<VersionMenu>();

  useEffect(() => {
    fetchVersionMenu().then(setMenu).catch(console.error);
  }, []);

  if (!menu) {
    return null;
  }

  return (
    <PopoverProvider ariaLabel="Versies" padding={0} placement="bottom-end" popover={() => <Menu menu={menu} />}>
      <Button
        variant="ghost"
        size="small"
        ariaLabel={menu.current ? `Versie ${menu.current.label}, kies een andere versie` : "Versies, kies een versie"}
      >
        <span style={{ maxInlineSize: "16ch", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {menu.current?.label ?? "Versies"}
        </span>
      </Button>
    </PopoverProvider>
  );
}

function Menu({ menu: { current, versions, branches, allVersions } }: { menu: VersionMenu }) {
  return (
    <nav aria-label="Versies" style={{ minInlineSize: 180 }}>
      <Links links={versions} current={current} />
      {branches.length > 0 && (
        <>
          <div style={{ paddingBlockStart: 8, paddingInline: 20, fontWeight: "bold" }}>Branches</div>
          <Links links={branches} current={current} />
        </>
      )}
      {allVersions && <Links links={[allVersions]} />}
    </nav>
  );
}

function Links({ links, current }: { links: VersionLink[]; current?: VersionLink }) {
  return (
    <ActionList>
      {links.map(({ label, url }) => {
        const isCurrent = url === current?.url;

        return (
          <ActionList.Item key={url} active={isCurrent}>
            <ActionList.Link href={url} ariaLabel={false} aria-current={isCurrent ? "page" : undefined}>
              <ActionList.Text>{label}</ActionList.Text>
            </ActionList.Link>
          </ActionList.Item>
        );
      })}
    </ActionList>
  );
}

async function fetchVersionMenu() {
  const versionsUrl = addons.getConfig()["versionSwitcher"]?.versionsUrl;
  if (!versionsUrl) {
    throw new Error("The version switcher needs `versionSwitcher.versionsUrl` in the config of the Storybook manager.");
  }

  const url = new URL(versionsUrl, window.location.href).href;
  const response = await fetch(url, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }

  return getVersionMenu(await response.json(), url, window.location.pathname);
}

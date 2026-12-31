import { describe, expect, it } from "vitest";

import { getVersionMenu } from "./version-menu.js";

const versionsUrl = "https://www.example.com/storybook/versions.json";

const versionsJson = {
  versions: [
    { version: "1.0.0" },
    { version: "1.1.0" },
    { version: "2.0.0-alpha.0" },
    { version: "2.0.0" },
    { version: "3.0.0" },
    { version: "4.0.0" },
    { version: "10.0.0" },
    { version: "master", branch: "master" },
    { version: "latest", branch: "latest" },
    { version: "ghi-12-description", branch: "topic", label: "#12-description" },
  ],
  allVersions: { label: "Alle versies", url: "https://www.example.com/all-versions" },
};

function getLabels(links: Array<{ label: string }>) {
  return links.map(({ label }) => label);
}

describe("getVersionMenu", () => {
  it("shows the main branch and the latest five releases", () => {
    const { versions } = getVersionMenu(versionsJson, versionsUrl, "/");

    expect(getLabels(versions)).toEqual(["master", "10.0.0", "4.0.0", "3.0.0", "2.0.0", "1.1.0"]);
  });

  it("supports a main branch with the name main", () => {
    const { versions } = getVersionMenu(
      { versions: [{ version: "1.0.0" }, { version: "main", branch: "main" }] },
      versionsUrl,
      "/",
    );

    expect(getLabels(versions)).toEqual(["main", "1.0.0"]);
  });

  it("shows the branches", () => {
    const { branches } = getVersionMenu(versionsJson, versionsUrl, "/");

    expect(branches).toEqual([
      { label: "#12-description", url: "https://www.example.com/storybook/ghi-12-description/" },
    ]);
  });

  it("shows the link to all versions", () => {
    const { allVersions } = getVersionMenu(versionsJson, versionsUrl, "/");

    expect(allVersions).toEqual({ label: "Alle versies", url: "https://www.example.com/all-versions" });
  });

  it("supports a relative link to all versions", () => {
    const { allVersions } = getVersionMenu(
      { versions: [], allVersions: { label: "All", url: "/all" } },
      versionsUrl,
      "/",
    );

    expect(allVersions).toEqual({ label: "All", url: "https://www.example.com/all" });
  });

  it("omits the link to all versions when the field is missing or incomplete", () => {
    for (const allVersions of [undefined, null, "Alle versies", {}, { label: "Alle versies" }, { url: "/all" }]) {
      expect(getVersionMenu({ versions: [], allVersions }, versionsUrl, "/").allVersions).toBeUndefined();
    }
  });

  it("detects the current version from the path", () => {
    const getCurrent = (pathname: string) => getVersionMenu(versionsJson, versionsUrl, pathname).current?.label;

    expect(getCurrent("/storybook/1.0.0/")).toBe("1.0.0");
    expect(getCurrent("/storybook/1.0.0/index.html")).toBe("1.0.0");
    expect(getCurrent("/storybook/2.0.0-alpha.0/")).toBe("2.0.0-alpha.0");
    expect(getCurrent("/storybook/ghi-12-description/")).toBe("#12-description");
    expect(getCurrent("/")).toBeUndefined();
    expect(getCurrent("/storybook/9.0.0/")).toBeUndefined();
  });

  it("ignores invalid versions", () => {
    const { versions } = getVersionMenu(
      { versions: [null, "1.0.0", {}, { version: 1 }, { version: "1.0.0", label: 1 }, { version: "2.0.0" }] },
      versionsUrl,
      "/",
    );

    expect(getLabels(versions)).toEqual(["2.0.0"]);
  });

  it("rejects a file without versions", () => {
    for (const invalid of [undefined, null, [], {}, { versions: "1.0.0" }]) {
      expect(() => getVersionMenu(invalid, versionsUrl, "/")).toThrow("has no list of versions");
    }
  });
});

import { dirname, resolve } from "node:path";

const USE_PARAMS = /^["'](?<url>[^"']+)["'](?:\s+as\s+(?<alias>\*|[\w-]+))?/;
const COMPONENT_PATH = /\/(?:functional-)?components\/(?<component>[^/]+)(?:\/(?<file>.+))?$/;

export interface SassUse {
  url: string;
  alias: string | undefined;
  /**
   * De bestandsnaam tot de eerste punt: "../grid/grid.variables" heeft name "grid" en kind "variables".
   * De name is ook de namespace die Sass zelf kiest, want Sass negeert alles vanaf de eerste punt.
   */
  name: string;
  kind: string | undefined;
}

export interface ComponentPath {
  /** De map onder `components`. */
  component: string;
  /** Het bestand daarbinnen, of `undefined` als het pad naar de map zelf wijst. */
  file: string | undefined;
}

export function parseUse(params: string): SassUse | undefined {
  const { url, alias } = USE_PARAMS.exec(params)?.groups ?? {};

  if (!url) {
    return undefined;
  }

  const [name, kind] = url
    .replace(/^.*[/:]/, "")
    .replace(/^_/, "")
    .replace(/\.scss$/, "")
    .split(".") as [string, string?];

  return { url, alias, name, kind };
}

/** Geeft het component van een bestand, of `undefined` buiten een component. */
export function parseComponentPath(path: string): ComponentPath | undefined {
  const { component, file } = COMPONENT_PATH.exec(path.replaceAll("\\", "/"))?.groups ?? {};

  return component ? { component, file } : undefined;
}

/** Geeft het component waaruit `file` met deze url laadt, of `undefined` als dat geen component is. */
export function parseTarget(url: string, file: string): ComponentPath | undefined {
  return url.startsWith("sass:") ? undefined : parseComponentPath(resolve(dirname(file), url));
}

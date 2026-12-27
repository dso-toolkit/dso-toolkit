import { readFileSync } from "fs";
import { join } from "path";

import { SassString, types } from "sass-embedded";

const iconsDir = join(__dirname, "../src/icons");

/**
 * `@stencil/sass` gebruikt de oude `render()`-API van Sass. Elk argument komt los binnen, en de waarde lees je met
 * `getValue()`. Is `$color` niet meegegeven, dan is het argument een `types.Null`.
 */
export function inlineIcon(name: types.String, color: types.String | types.Null): SassString {
  let svg = readFileSync(join(iconsDir, `${name.getValue()}.svg`), "utf8");

  if (!(color instanceof types.Null)) {
    svg = svg.replaceAll("currentColor", color.getValue());
  }

  return new SassString(`url("data:image/svg+xml,${encodeSvg(svg)}")`, { quotes: false });
}

export function dsoToolkitVersion(): SassString {
  return new SassString(`"${getVersion()}"`, { quotes: false });
}

function encodeSvg(svg: string): string {
  return svg
    .replace(/>\s+</g, "><")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/"/g, "'")
    .replace(/%/g, "%25")
    .replace(/#/g, "%23")
    .replace(/{/g, "%7B")
    .replace(/}/g, "%7D")
    .replace(/</g, "%3C")
    .replace(/>/g, "%3E");
}

function getVersion(): string | undefined {
  if (process.env.DT_VERSION) {
    return process.env.DT_VERSION;
  }

  if (process.env.CI && process.env.DT_REF) {
    return process.env.DT_REF;
  }

  return undefined;
}

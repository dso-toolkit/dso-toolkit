import { readFileSync } from "fs";
import { join } from "path";

import { SassString, types } from "sass-embedded";

const iconsDir = join(__dirname, "../src/icons");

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

/** A build that is not published, like `master` or a branch, has no version. Then use the path of the deploy. */
function getVersion(): string | undefined {
  return process.env.DT_VERSION || process.env.DT_DEPLOY_PATH || undefined;
}

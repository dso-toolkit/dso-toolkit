import { readFile, readdir, writeFile } from "fs/promises";
import path from "node:path";

import minimist from "minimist";
import * as prettier from "prettier";
import { XastElement, optimize } from "svgo";

interface Args {
  newIconsDir: string | undefined;
}

const camelize = (s: string) => s.replace(/-./g, (x) => x[1].toUpperCase());

async function format(source: string, filepath: string) {
  return await prettier.format(source, {
    ...(await prettier.resolveConfig(filepath)),
    filepath,
  });
}

const getAliases = (icons: string[]) => {
  const aliases = icons.map((icon) => path.basename(icon.replace(prefix, "").toLowerCase(), ".svg"));
  // TODO: Volgende regel verwijderen via #3525
  aliases.splice(aliases.indexOf("favicon"), 1);
  return aliases;
};

// De uit Figma gedownloade svg-bestanden hebben een prefix. Voorbeeld: Icon=asterisk.svg
const prefix = "Icon=";

// spinner is een speciale svg met een animatie erin, die niet overschreven moet worden.
// favicon is voorlopig nog als icon in FIGMA aanwezig, maar willen we niet als icon aanbieden.
// favicon zal via issue #3525 worden verwijderd
// TODO: #3525
const ignoreIcons = ["favicon", "spinner"];

const args = minimist<Args>(process.argv.slice(1));

main(args.newIconsDir).catch((error) => {
  console.error(error);

  process.exit(1);
});

async function main(newIconsDir = "./packages/dso-toolkit/src/icons-new") {
  const icons = await readdir(newIconsDir);

  await optimizeSVGs(icons, newIconsDir);

  await generateTypeIconAlias(icons);

  await updateIconTsx(icons);

  await generateIconsJson(icons);
}

async function optimizeSVGs(icons: string[], newIconsDir: string) {
  const iconsDir = "./packages/dso-toolkit/src/icons";

  for (const icon of icons) {
    const newIconPath = `${newIconsDir}/${icon}`;
    const iconPath = `${iconsDir}/${icon.replace(prefix, "").toLowerCase()}`;
    const iconName = path.basename(iconPath, ".svg");

    if (!ignoreIcons.includes(iconName)) {
      const svgString = await readFile(newIconPath, "utf8");
      const result = optimize(svgString, {
        path: iconPath,
        js2svg: { indent: 4, pretty: true },
        multipass: true,
        plugins: [
          "removeDimensions",
          {
            name: "addAttributesToSVGElement",
            params: {
              attribute: {
                id: iconName,
              },
            },
          },
          {
            name: "sortAttrs",
            params: {
              order: ["fill", "id", "viewBox"],
              xmlnsOrder: "alphabetical",
            },
          },
          {
            name: "removeAttrs",
            params: {
              attrs: ["svg:fill"],
              elemSeparator: ":",
              preserveCurrentColor: true,
            },
          },
          setFillCurrentColor(),
        ],
      });

      await writeFile(iconPath, result.data);
    }
  }
}

async function generateTypeIconAlias(icons: string[]) {
  const aliases = getAliases(icons);

  const contents = `export type IconAlias = "${aliases.join('"|"')}"`;

  const filepath = "packages/dso-toolkit/src/components/icon/icon.interfaces.ts";
  await writeFile(filepath, await format(contents, filepath));
}

async function updateIconTsx(icons: string[]) {
  const filepath = "packages/dso-toolkit/src/components/icon/icon.tsx";
  const aliases: string[] = getAliases(icons);

  const iconTsx = await readFile(filepath, "utf-8");

  // Filter out svg import statements
  let iconTsxLines = iconTsx.split("\r\n").filter((line) => !(line.startsWith("import ") && line.endsWith('.svg";')));

  // Insert new svg import statements
  aliases.forEach((alias, index) => {
    iconTsxLines.splice(
      iconTsxLines.indexOf("// Start: import svg") + 1 + index,
      0,
      `import ${camelize(alias)} from "../../icons/${alias}.svg";`,
    );
  });

  // Filter out svg alias objects
  iconTsxLines = iconTsxLines.filter((line) => !(line.includes('{ alias: "') && line.endsWith(" },")));

  // Insert new svg alias objects
  aliases.forEach((alias, index) => {
    iconTsxLines.splice(
      iconTsxLines.findIndex((l) => l.includes("// Start: alias object")) + 1 + index,
      0,
      `{ alias: "${alias}", svg: ${camelize(alias)} },`,
    );
  });

  await writeFile(filepath, await format(iconTsxLines.join("\r\n"), filepath));
}

async function generateIconsJson(icons: string[]) {
  const aliases = getAliases(icons);

  const filepath = "storybook/assets/icons.json";

  await writeFile(filepath, await format(JSON.stringify(aliases), filepath));
}

function setFillCurrentColor() {
  const multiColorIcons = [
    "status-success",
    "status-error",
    "status-info-solid",
    "status-warning",
    "status-warning-red-solid",
    "status-forbidden",
    "pin-outline",
    "location-orange",
    "status-warning-red-outline",
  ];

  const grasgroen = "#39870c";

  return {
    name: "setFillCurrentColor",
    description: "Set the fill attribute on the path-element of all Single Color icons to currentColor.",
    fn: () => {
      let currentSVG: string;
      return {
        element: {
          enter: (node: XastElement) => {
            if (node.name === "svg") {
              currentSVG = node.attributes.id;
            }

            if (
              !multiColorIcons.includes(currentSVG) &&
              node.attributes.fill &&
              node.attributes.fill.toLowerCase() === grasgroen
            ) {
              node.attributes.fill = "currentColor";
            }
          },
        },
      };
    },
  };
}

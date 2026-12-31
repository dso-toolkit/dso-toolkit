import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { StorybookConfig } from "@storybook/web-components-vite";

const config: StorybookConfig = {
  typescript: { check: true },
  staticDirs: ["../assets", { from: `${getAbsolutePath("dso-toolkit")}/assets/graphics`, to: "/graphics" }],
  addons: [
    getAbsolutePath("@storybook/addon-a11y"),
    getAbsolutePath("@storybook/addon-docs"),
    getAbsolutePath("@dso-toolkit/storybook-version-switcher"),
  ],
  stories: [
    "../src/components/**/*.stories.ts",
    "../src/components/**/*.mdx",
    "../src/developers/**/*.mdx",
    "../src/example-pages/**/*.stories.ts",
    "../src/example-pages/**/*.mdx",
  ],
  previewHead: (head) =>
    process.env.CI
      ? `
      ${head}
      <link
        rel="preload"
        href="/assets/fonts/Asap/Asap-Italic-VariableFont_wdth,wght.ttf"
        as="font"
        type="font/ttf"
        crossorigin
        data-dt-postbuild-href
      >
      <link
        rel="preload"
        href="/assets/fonts/Asap/Asap-VariableFont_wdth,wght.ttf"
        as="font"
        type="font/ttf"
        crossorigin
        data-dt-postbuild-href
      >
    `
      : head,
  // Onderstaande method is uitgezet in #2241, gaan we verder onderzoeken in #2302
  // previewBody: (body) =>
  //   !process.env.CI
  //     ? `
  //     ${body}
  //     <iframe title="Stencil Dev Server Connector ⚡" src="/~dev-server" style="display:block;width:0;height:0;border:0;visibility:hidden" aria-hidden="true"></iframe>
  //   `
  //     : body,
  async viteFinal(config) {
    // Merge custom configuration into the default config
    const { mergeConfig } = await import("vite");

    return mergeConfig(config, {
      // Add dependencies to pre-optimization
    });
  },
  core: {
    builder: getAbsolutePath("@storybook/builder-vite"),
    disableTelemetry: true,
  },
  framework: getAbsolutePath("@storybook/web-components-vite"),
  storySorts: [
    { method: "alphabetically", order: ["HTML|CSS", "Core", "Patronen", "Voor developers", ["Web Components"]] },
  ],
};

export default config;

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that are set up within a monorepo.
 */
function getAbsolutePath(value: string): string {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}

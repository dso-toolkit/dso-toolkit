import assert from "node:assert/strict";
import { test } from "node:test";

import { build } from "esbuild";

for (const component of ["dso-icon", "dso-accordion", "dso-dropdown-menu"]) {
  test(`${component} bundles without an empty-glob warning`, async () => {
    const result = await build({
      entryPoints: [`packages/core/dist/components/${component}.js`],
      bundle: true,
      format: "esm",
      write: false,
    });

    assert.deepEqual(
      result.warnings.filter((warning) => warning.id === "empty-glob"),
      [],
    );
  });
}

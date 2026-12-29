import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      // De map van het package, zodat Vitest net als een afnemer via package.json bij dist/ uitkomt.
      "@dso-toolkit/react": import.meta.dirname,
    },
    // De Node-variant van @lit/react geeft geen properties en events door.
    conditions: ["browser"],
  },
  test: {
    environment: "jsdom",
    include: ["test/**/*.spec.ts"],
    setupFiles: ["../dso-toolkit/scripts/bindings-test-setup.ts"],
    server: {
      deps: {
        inline: [/@lit[\\/+]react/, /react-output-target/],
      },
    },
  },
});

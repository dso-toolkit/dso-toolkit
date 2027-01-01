# Angular workspace

This workspace builds `@dso-toolkit/angular`, the Angular bindings for the Web Components of the DSO Toolkit. The library is in `projects/component-library`.

Stencil generates the bindings in `projects/component-library/src/lib/stencil-generated`, so build `dso-toolkit` first. Run this in the root of the repository:

```sh
pnpm --filter dso-toolkit build
pnpm --filter angular-workspace build
pnpm --filter angular-workspace test
```

The documentation for consumers is in Storybook, on the page "Angular bindings" under "Voor developers".

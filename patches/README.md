# Patches

Aanpassingen op dependencies, toegepast door pnpm. De koppeling staat bij `patchedDependencies` in `pnpm-workspace.yaml`.

Een patch hoort bij één versie. Bij een nieuwe versie zet je de patch opnieuw, zie de
[procedure voor dependencies](../website/docs/voor-maintainers/dependencies-update-procedure.md). Werk dan ook dit bestand
bij.

## `@stencil/core`

- **Waarom**: Stencil heeft geen output target dat alleen de globale stylesheet bouwt. De patch voegt `dist-global-styles`
  toe aan de output targets die Stencil accepteert. Daarmee bouwen we `dist/dso.css`.
- **Issue**: [#3931](https://github.com/dso-toolkit/dso-toolkit/issues/3931)
- **Weg als**: Stencil `dist-global-styles` zelf accepteert in `stencil.config.ts`.

## `@stencil/store`

- **Waarom**: Afnemers van `@dso-toolkit/angular` kregen bij elke build een waarschuwing over een import in de runtime van
  Stencil. Met de patch kan de bundler die ongebruikte code weglaten.
- **Issue**: [#4112](https://github.com/dso-toolkit/dso-toolkit/issues/4112)
- **Weg als**: [stenciljs/store#761](https://github.com/stenciljs/store/pull/761) is uitgebracht.

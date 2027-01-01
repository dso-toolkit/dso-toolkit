<p align="center">
  <a href="https://www.dso-toolkit.nl"><img src="https://www.dso-toolkit.nl/img/logo.png" alt="Website van de DSO Toolkit" width="120" /></a>
</p>

<h1 align="center">DSO Toolkit</h1>

<p align="center">
  Het design system van de landelijke voorziening van het Digitaal Stelsel Omgevingswet (DSO-LV).
</p>

<p align="center">
  <a href="https://www.dso-toolkit.nl"><strong>Documentatie</strong></a>
</p>

<p align="center">
  <a href="https://www.dso-toolkit.nl/all-versions">Storybook per versie</a>
  ·
  <a href="https://www.dso-toolkit.nl/blog">Blog</a>
  ·
  <a href="https://dso-toolkit.slack.com/">Slack</a>
  ·
  <a href="https://github.com/dso-toolkit/dso-toolkit/issues/new/choose">Issue maken</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dso-toolkit"><img src="https://img.shields.io/npm/v/dso-toolkit?label=npm&color=275937" alt="dso-toolkit op npm" /></a>
  <a href="https://github.com/dso-toolkit/dso-toolkit/actions/workflows/ci.yml?query=branch%3Amaster"><img src="https://img.shields.io/github/actions/workflow/status/dso-toolkit/dso-toolkit/ci.yml?branch=master&label=build" alt="Status van de build" /></a>
</p>

## Aan de slag

| Je applicatie               | Installeer                                     | Uitleg                                                                           |
| --------------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------- |
| HTML of een ander framework | `npm install dso-toolkit`                      | [`dso-toolkit`](packages/dso-toolkit/README.md)                                  |
| React                       | `npm install dso-toolkit @dso-toolkit/react`   | [`@dso-toolkit/react`](packages/react/readme.md)                                 |
| Angular                     | `npm install dso-toolkit @dso-toolkit/angular` | [`@dso-toolkit/angular`](angular-workspace/projects/component-library/README.md) |

Liever zonder npm? Gebruik dan het [CDN](https://www.dso-toolkit.nl/voor-developers/cdn).

## Ontwikkelen

Je hebt Node 24 en pnpm nodig.

```sh
pnpm install
pnpm start   # Stencil, Storybook op http://localhost:45000 en Cypress
pnpm website # de website op http://localhost:43300
```

Lees de [architectuur](ARCHITECTURE.md) en de [werkafspraken](https://www.dso-toolkit.nl/voor-maintainers/werk-afspraken).

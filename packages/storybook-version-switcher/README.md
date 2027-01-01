<p align="center">
  <a href="https://www.dso-toolkit.nl"><img src="https://www.dso-toolkit.nl/img/logo.png" alt="Website van de DSO Toolkit" width="96" /></a>
</p>

<h1 align="center">Storybook Version Switcher</h1>

<p align="center">Een addon voor Storybook om van versie te wisselen, vanuit de werkbalk.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@dso-toolkit/storybook-version-switcher"><img src="https://img.shields.io/npm/v/@dso-toolkit/storybook-version-switcher?label=npm&color=275937" alt="@dso-toolkit/storybook-version-switcher op npm" /></a>
</p>

In de werkbalk staat de huidige versie, met een menu om naar een andere versie te gaan. De addon werkt met Storybook 10.6 en 11.

## Gebruik

Installeer het package als dev dependency:

```bash
npm install --save-dev @dso-toolkit/storybook-version-switcher
```

Voeg de addon toe in `.storybook/main.ts`:

```ts
addons: ["@dso-toolkit/storybook-version-switcher"],
```

Stel in `.storybook/manager.ts` het adres van `versions.json` in:

```ts
import { addons } from "storybook/manager-api";

addons.setConfig({
  versionSwitcher: { versionsUrl: "https://www.example.com/versions.json" },
});
```

Staat `versions.json` op een ander domein dan de Storybook, dan is een CORS-header nodig.

## `versions.json`

Elke versie is een map naast `versions.json`. De versies staan op volgorde, met de nieuwste onderaan.

```json
{
  "versions": [
    { "version": "1.0.0" },
    { "version": "1.1.0" },
    { "version": "master", "branch": "master" },
    { "version": "ghi-12-omschrijving", "branch": "topic", "label": "#12-omschrijving" }
  ],
  "allVersions": { "label": "Alle versies", "url": "https://www.example.com/all-versions" }
}
```

- Het menu toont de hoofdbranch (`"branch": "master"` of `"branch": "main"`), de laatste vijf releases en alle versies met `"branch": "topic"`. Een prerelease, zoals `1.2.0-alpha.0`, staat niet bij de releases.
- `label` is optioneel. Zonder `label` toont het menu `version`.
- `allVersions` is optioneel. Zonder dit veld vervalt de link onderaan het menu.

### De indeling ligt vast

Verander de indeling van `versions.json` niet. Een gepubliceerde Storybook houdt de versie van de addon waarmee die is gebouwd, maar leest wel steeds de actuele `versions.json`. Past de indeling niet meer, dan werkt het menu in al die Storybooks niet meer. Een nieuwe versie van dit package lost dat niet op.

- Dit ligt vast: het adres van `versions.json`, de namen en de betekenis van de bestaande velden, de volgorde van de versies, en dat elke versie een map naast `versions.json` is.
- Een nieuw veld toevoegen kan wel, als het optioneel is. Bestaande Storybooks negeren dat veld.

## Een nieuwe versie uitbrengen

Dit package heeft een eigen versienummer en staat los van een release van DSO Toolkit. De buildstraat publiceert het niet, dat doe je lokaal. Je hebt daarvoor een npm-account nodig dat packages van `@dso-toolkit` mag publiceren.

1. Verhoog `version` in `package.json`, volgens [SemVer](https://www.semver.org/), en merge dat naar `master`.
2. Haal `master` op en publiceer het package:

   ```bash
   git switch master
   git pull
   pnpm install
   npm login
   cd packages/storybook-version-switcher
   pnpm build
   pnpm test
   pnpm publish --access public
   ```

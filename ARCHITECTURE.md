# DSO Toolkit architecture

Dit document beschrijft de visie en architectuur van het DSO Toolkit Design System.

Het begint met een samenvatting waarna per onderdeel een uitgebreide beschrijving volgt.

## Synopsis

De DSO Toolkit is een Design System en bestaat uit de volgende NPM packages:

- `dso-toolkit` - HTML/CSS componenten, styling en Web Components, met Stencil als fundament.
- `@dso-toolkit/react`
- `@dso-toolkit/angular`
- `@dso-toolkit/storybook-version-switcher` - Storybook-addon om van versie te wisselen, met een eigen versienummer.

```mermaid
flowchart BT
  dso-toolkit["<b>dso-toolkit</b><br/>Basis package: SCSS, CSS, HTML/CSS componenten,<br/>Web Components, icons en assets"]
  react["<b>@dso-toolkit/react</b><br/>React bindings voor de Web Components"]
  angular["<b>@dso-toolkit/angular</b><br/>Angular bindings voor de Web Components"]
  storybook["<b>dso-storybook</b> (niet gepubliceerd)<br/>www.dso-toolkit.nl/&lt;versie&gt;/"]
  version-switcher["<b>@dso-toolkit/storybook-version-switcher</b><br/>Storybook-addon om van versie te wisselen"]
  website["<b>website</b> (niet gepubliceerd)<br/>Docusaurus, www.dso-toolkit.nl"]

  react -- "peerDependency" --> dso-toolkit
  angular -- "peerDependency" --> dso-toolkit
  storybook -- "dependency" --> dso-toolkit
  storybook -- "dependency" --> version-switcher
```

## Termen

- **implementatie**: Binnen de context van de toolkit bedoelen we hier een _type uitvoering_: Een component heeft één of meerdere implementaties: HTML/CSS component, Web Component, React Component, Angular Component. Buiten de context van de toolkit kan een afnemer van de toolkit een component binnen zijn applicatie implementeren.
- **maintainer**: Een maintainer beheert de codebase van de DSO Toolkit.
- **component**: De DSO Toolkit maakt geen gebruik van een methode zoals Atomic Design: Binnen de toolkit is alles een component. Van een heading zoals `h1` tot een complexe werkvorm zoals Accordion.
- **afnemer**: Een applicatie / developer die componenten / onderdelen van de toolkit gebruikt.

### Implementatie details

De documentatie van een component staat in een MDX-pagina in Storybook, zie Storybook definities.

### Styling

De styling van de toolkit wordt in SCSS geschreven. Vanuit `dso-toolkit` bieden we de globale (basis) en component styling aan.

### Mappen in `packages/dso-toolkit/src`

- `components/<component>/`: alles van één component, dus de `.tsx` van het Web Component en alle SCSS.
  - `<component>.scss`: de styling. Bij een Web Component is dat de styling in de shadow DOM.
  - `<component>.global.scss`: de globale styling die een Web Component daarnaast nodig heeft.
  - `<component>.variables.scss` en `<component>.mixins.scss`: de variables en mixins van het component.
  - `_index.scss`: geeft door wat andere componenten mogen gebruiken.
  - `<component>.interfaces.ts`: de types van het Web Component, ook de interne. Of een type voor afnemers is, bepaalt de export uit de root, niet het bestand.
- `styles/global/`: bestanden die direct globale styling maken.
- `styles/shared/`: hulpbestanden, zoals mixins, functions en `di`. Deze maken zelf geen styling.
- `variables/`: de variables die ook voor afnemers zijn. De overige SCSS is intern. Deze map staat bewust niet in `styles/`: afnemers importeren `dso-toolkit/src/variables/...`, en met een ander pad breken hun imports.
- `index.ts`: de types en functies die afnemers uit `dso-toolkit` importeren.

Shopping Cart heeft een HTML/CSS component en een Web Component. De styling van het HTML/CSS component staat in `shopping-cart.html-css.scss`. Het Web Component `dso-table` staat in `components/responsive-table/`, omdat `components/table/` van het HTML/CSS component Table is.

### Controle van het package

`pnpm package-check` pakt `dso-toolkit` in en controleert het zoals een afnemer het gebruikt: de bestanden, de importpaden uit `exports`, Sass en de types. De controle draait in de CI bij elke push. Lokaal is eerst `pnpm build` nodig.

### Tests van de bindings

`pnpm test` controleert of `@dso-toolkit/react` en `@dso-toolkit/angular` werken met de gebouwde bestanden in `dist/`. De tests draaien in de CI bij elke push.

- De opstarttest rendert elk component uit `docs.json` en controleert het custom element, de properties en de events. Nieuwe componenten doen vanzelf mee. Hoe een component werkt, testen we in Storybook met Cypress.
- De typetest compileert een klein voorbeeld met `moduleResolution` `bundler` en `nodenext`.

Is een verplichte property een object of een array, zet dan een voorbeeldwaarde in `packages/dso-toolkit/scripts/bindings-test-samples.ts`.

### Component model

Per component is er een model (TypeScript interface) waar de functionaliteit in code wordt vastgelegd. Dit model is het contract waar implementaties aan moeten voldoen. Dit is een implementatie- en Storybook agnostisch model.

Is er een Web Component, dan komen de types van de props en events uit `dso-toolkit`. Het model importeert ze en schrijft ze niet opnieuw uit:

```ts
import { AlertCloseEvent, AlertStatus, DsoAlertCustomEvent } from "dso-toolkit";

export interface Alert {
  status: AlertStatus;
  dsoClose?: (e: DsoAlertCustomEvent<AlertCloseEvent>) => void;
}
```

De types van een HTML/CSS component staan in het model zelf. Geef een set waarden een eigen naam, zoals `ButtonVariant`. Andere bestanden importeren die naam, en gebruiken niet `Button["variant"]`.

Componenten waarvan een web component aanwezig is hanteren de `dso` prefix voor events. Bijvoorbeeld `dsoRemove` of `dsoChange`.

### Storybook definities

Per component staat de Storybook definitie in `storybook/src/components/<component>/`, geschreven in native CSF:

- `<component>.models.ts`: het component model.
- `<component>.args.ts`: de args en argTypes, plus de mapper die args naar het model vertaalt.
- `<component>.content.ts`: demo- en dummy content. Content is altijd een functie, ook zonder parameter, zodat elke story en elke render verse objecten krijgt. Id's in content zijn vaste, leesbare strings.
- `<component>.template.ts`: de lit-html template. Heeft een template een ander component nodig, dan importeert die de template daarvan, zodat er per component één bron blijft.
- `<component>.stories.ts`: de meta met titel, argTypes, args en render, en per story een named export met alleen wat afwijkt.
- `<component>.mdx`: de documentatiepagina. Bij een Web Component toont die ook de API uit de `readme.md` die Stencil genereert.

Een klik op een link mag de story niet vervangen. De template houdt zo'n klik tegen met `preventDefault()`, zodat dit ook werkt waar een ander component of een voorbeeldpagina de template gebruikt. Een klik die een nieuw tabblad opent, zoals Ctrl+klik of een externe link, houdt de template niet tegen. Een link die binnen de pagina springt, zoals Skiplink, ook niet.

Een nieuw component genereer je met `npx plop new-stencil-component`.

### Storybook args

Vanuit Storybook kan een component worden bediend en content worden aangeboden. Deze functie is het koppelvlak tussen demo/dummy content uit `<component>.content.ts` en Storybook Controls. De mapper `function componentArgsMapper(args: ComponentArgs)` kan voor simpele werkvormen soms overbodig voelen. Mochten de `ComponentModel` en `ComponentArgs` overeenkomen kan er gebruik gemaakt worden van de object spread shorthand `return { ...args };`. De signature wordt dan: `function componentArgsMapper(args: ComponentArgs): Required<ComponentModel>`.

De template geeft het hele event door. De mapper haalt daar `e.detail` uit en geeft dat aan de Action, bijvoorbeeld `dsoClose: (e) => args.dsoClose(e.detail)`.

## Storybook

De componenten staan in één Storybook (`storybook/`). De HTML/CSS-componenten en de Web Components staan daar naast elkaar. De React- en Angular-bindings hebben geen eigen Storybook.

### HTML/CSS components

De HTML/CSS componenten worden met `lit-html` gedocumenteerd.

### Web Components

Web Components schrijven we in TypeScript met [Stencil](https://stenciljs.com/).

### React Components

React Components worden gegenereerd door Stencil. Voor elke Web Component wordt er een binding component gegenereerd waarmee de React developer (afnemer) op een vertrouwde manier met de DSO Toolkit Web Components kan werken.

### Angular Components

Angular Components worden, net als de React Components, gegenereerd door Stencil. Het package `@dso-toolkit/angular` bevat voor elke Web Component een proxy-component, zodat de Angular developer (afnemer) de Web Components met Angular-bindings kan gebruiken.

## Docusaurus

Docusaurus bevat de documentatie die niet bij één component hoort, zoals de fundamenten en de pagina's voor maintainers. De documentatie van de componenten staat in Storybook. Voor Docusaurus zijn drie eigen componenten geschreven: `VersionSelector`, `AllVersions` en `ColorSwatch`.

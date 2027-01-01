# Werkafspraken

In dit document staan de werkafspraken die niet passen in linters, codecheckers, build configuraties of andere automatische tooling.

Het is niet de bedoeling dat werkafspraken óók als automatische check bestaan. Hiermee willen we voorkomen dat de werkafspraken uit de pas lopen met automatische checks.

## Voertaal

Tussen de diverse communicatiekanalen (Slack, code, GitHub) en gebruikers (Afnemers, maintainers) heerst een spanningsveld mbt. de voertaal.

Uitgangspunt is: De voertaal van de DSO Toolkit is Nederlands, tenzij:

- Namen van componenten zijn Engels.
- (Lokale) code is Engels, uitgezonderd domeinspecifieke termen (zoals Renvooi).
- Teksten (voor de eindgebruiker) in code worden vertaald met i18n-files. Zie [Internationalization](./internationalization) voor meer informatie.

## Namen van componenten

- In documentatie, issues en de CHANGELOG schrijven we de naam van een component of variant met spaties, en elk woord met een hoofdletter: Accordion Section.
- Een variant staat tussen haakjes achter de naam van het component: Card Container (List).
- In code volgen we de schrijfwijze van de taal: `dso-accordion-section` in HTML, `DsoAccordionSection` in React.

## Branch namen

- Gebruik geen speciale tekens in branch namen. Gebruik alleen letters, cijfers en koppeltekens (`-`).
- Verwijder branches na het mergen van een PR.

## Pull Requests

- Alle UX feedback moet worden verwerkt in de PR van de betreffende story.

## Change Management Notatie

Zie [Change Management Notatie](./change-management-notatie).

## Resolven van een conversation in Pull Requests

Een reviewer plaatst een opmerking of vraag over 1 of meer regels code in een PR.
Dit is de start van een conversation.
De eigenaar van de PR reageert altijd op de opmerking of vraag van de reviewer in de betreffende conversation.
Als de conversatie is afgerond is het uiteindelijk de reviewer die de conversation resolved.

## Stencil componenten

### State

- Gebruik geen werkwoorden in state-namen. Bijvoorbeeld: `modalVisible` in plaats van `showModal`.

### Props

- Voeg `| undefined` toe aan verplichte props.
  Zo blijft Stencil ze als verplicht zien, maar dwingt onze code rekening te houden met `undefined` wanneer een element zonder verplichte attributen wordt gebruikt. Zonder dit kan een exceptie het component breken.
- Primitive props (`boolean`, `string`, `number`) altijd `reflect: true` meegeven. Dit maakt debuggen makkelijker en is transparanter voor afnemers. Dit geldt ook voor types die uit primitives bestaan.

### Stijlen op attributen

- Stijl het host element op een attribuut, en laat een component geen classes op de eigen host zetten. Het attribuut `class` is van de afnemer. Zie [Custom element best practices](https://web.dev/articles/custom-elements-best-practices).
- Gebruik alleen attributen die bij een `@Prop()` horen, of die het component zelf op `<Host>` zet.
- Houd bij een boolean rekening met de waarde `"false"`. Stencil leest `available="false"` als `false`, maar de selector `[available]` past dan wel.

```scss
/* ✅ */
:host([available]:not([available="false"])) {
  background-color: green;
}

/* ❌ Past ook op available="false" */
:host([available]) {
  background-color: green;
}
```

### Types

- Een type is voor afnemers als de root van `dso-toolkit` het exporteert. Zit een type alleen in een ander type, exporteer het dan zelf in `src/index.ts`.
- De naam van een type begint met de naam van het component waar het bij hoort. Bij een subcomponent is dat de naam van het subcomponent: `AccordionSectionStatus`. Delen meerdere subcomponenten een type, dan is het de naam van het hoofdcomponent: `AnnotationWijzigactie`.
- Componenten delen geen type, ook niet als de waarden gelijk zijn. `MapLayerWijzigactie` en `PlekinfoCardWijzigactie` zijn dus twee types.
  - Een afnemer ziet aan de import bij welk component een type hoort.
  - Een component kan een waarde krijgen zonder dat andere componenten veranderen. `DocumentComponentWijzigactie` heeft bijvoorbeeld ook `nieuweContainer`.
- Geeft een component een waarde door aan een ander component, of krijgt het er een van, dan gebruikt het wel het type van dat component. Accordion Section gebruikt `RenvooiValue`, omdat het de titel doorgeeft aan Renvooi.

## HTML/CSS componenten

We introduceren geen nieuwe HTML/CSS componenten meer omdat deze een groot koppelvlak hebben. Onderhoud verrichten we nog wel. We kiezen voor Web componenten omdat deze duurzamer zijn en er een duidelijke abstractie tussen koppelvlak en implementatie is. Het koppelvlak van een HTML/CSS component is voor een groot deel ook de implementatie. De enige beweegruimte die we als maintainers hebben is de CSS. Daarnaast kan je met een Web Component ook gedrag meeleveren, d.m.v scripting, i.p.v. documenteren.

## Sass modules

Bij `@use` volgt de namespace altijd uit het bestand dat je laadt:

- Variables, mixins en functions van een component krijgen de volledige naam: `<naam>-variables`, `<naam>-mixins` of
  `<naam>-functions`. Bij een subcomponent is dat de naam van het subcomponent.
- Al het andere krijgt de naam die Sass zelf kiest, zonder `as`. Sass negeert daarbij alles vanaf de eerste punt:
  `set-colors.mixins` heet `set-colors`.
- Van buiten een component laad je alleen bestanden van dat component zelf, niet van een subcomponent.
- Binnen een component laad je de losse bestanden, niet de eigen `_index.scss`.

```scss
/* ✅ Variables van een component en van een subcomponent, binnen Action List */
@use "action-list.variables" as action-list-variables;
@use "components/action-list-item.variables" as action-list-item-variables;

/* ✅ Vanuit een ander component */
@use "../action-list/action-list.variables" as action-list-variables;

/* ✅ Vanuit een ander component, alle mixins en variables samen via _index.scss */
@use "../button";

/* ✅ Geen component */
@use "../../variables/colors";
@use "../../styles/shared/mixins/set-colors.mixins";

/* ❌ De namespace zegt niet wat er in het bestand staat */
@use "action-list.variables" as action-list;

/* ❌ Dubbelop, de namespace is al set-colors */
@use "../../styles/shared/mixins/set-colors.mixins" as set-colors;

/* ❌ De eigen _index.scss, binnen Button */
@use "../button";

/* ❌ Een subcomponent van een ander component */
@use "../action-list/components/action-list-item.variables" as action-list-item-variables;
```

- Zonder `as` heten `grid.variables` en `grid.mixins` allebei `grid`. Sass geeft dan een fout als één bestand ze allebei
  laadt.
- De eigen `_index.scss` laden we niet, om drie redenen:
  - Het kan een kringverwijzing geven. `_index.scss` laadt de losse bestanden. Laadt een los bestand `_index.scss`, dan
    stopt Sass met `Module loop`.
  - `_index.scss` is bedoeld voor andere componenten en geeft niet altijd alles door. Een component heeft zelf vaak meer
    nodig.
  - De namespace vertelt in welk bestand iets staat: `table-variables.$cell-padding` staat in `table.variables.scss`.
- De Stylelint-regel `local/sass-use-namespace` borgt deze afspraak.

## CSS media queries

We nesten media queries altijd in de selector waarop ze van toepassing zijn en gebruiken geen losse media-queryblokken met meerdere selectors erin. Dat geeft een duidelijk verwachtingspatroon: als je een selector leest, vind je de responsive varianten op dezelfde plek.

```scss
/* ✅ Media query genest in de selector */
.dso-modal {
  inline-size: 40rem;

  @media screen and (max-width: 48rem) {
    inline-size: 100%;
  }
}

/* ❌ Los media-queryblok met meerdere selectors */
@media screen and (max-width: 48rem) {
  .dso-modal {
    inline-size: 100%;
  }

  .dso-modal__footer {
    padding: 0.5rem;
  }
}
```

- Stijlen blijven zo beter gegroepeerd per componentdeel
- De kans op regressies bij refactors wordt kleiner en wordt onderhoud en review eenvoudiger omdat alle varianten van een selector bij elkaar staan
- Dit maakt het eenvoudiger om selectors te verplaatsen of te verwijderen zonder responsive regels te missen
- Conflicten in pull requests worden kleiner omdat aanpassingen vaker in hetzelfde, lokale selectorblok blijven

### Events

- @Event() voorzien we altijd van \{ bubbles: false \}
  - Onze events melden iets over het component zelf, zoals `dsoClose`, `dsoActiveChange` en `dsoToggle`. Net als native
    `close` van `<dialog>` en `toggle` van `<details>` geldt zo'n event niet voor de ancestors. Zonder opties zet Stencil
    `bubbles` op `true`: een Info in een Modal zou dan bij sluiten ook de `dsoClose` van de Modal triggeren.
  - Wie toch op een ancestor wil luisteren (event delegation), gebruikt een capture-listener:
    `@Listen("dsoClick", { capture: true })` of `addEventListener("dsoClick", handler, { capture: true })`.
  - De ESLint-regel `no-restricted-syntax` in `eslint.config.mjs` borgt deze afspraak.
  - Alleen als een component in de shadow DOM van een ander component wordt gebruikt dat een event met dezelfde naam
    emit, gebruiken we daarnaast `composed: false`. Zo komt het interne event niet (retargeted) op de shadow host
    terecht. Voorbeeld: `dsoActiveChange` van `dso-slide-toggle` binnen o.a. `dso-legend-item` en `dso-map-layer`.
- We namespacen event names van custom elements niet met de naam van de component, alleen met de prefix dso
- De event interface is altijd genamespaced met de naam van het component (en niet met Dso)
- Native events die door onze custom elements worden gemaakt laten we niet uit het custom element "ontsnappen", dmv.
  stopPropagation.

### Cypress tests

Elk Core Web component heeft een dedicated Cypress test file in `storybook/cypress/e2e`. De test file bevat minimaal een visuele test (`matchImageSnapshot`) en een toegankelijkheidstest (`dsoCheckA11y`).

## Blogposts

De blogpost van de volgende release staat in `website/blog/next.mdx`. Voeg in je PR toe wat afnemers over je
wijziging moeten weten, net als bij `## Next` in de `CHANGELOG.md`.

- Zet je naam bij `authors`.
- Laat `draft: true` staan. De post staat dan nog niet online, maar je ziet hem wel als je de website lokaal draait.
- Vul geen versie, datum of emoji in. Dat doet `pnpm release`, en dat hernoemt ook het bestand.
- Link niet naar `next.mdx`. De post staat nog niet online, dus de build faalt daarop.
- Link naar een oudere post met het webadres, en niet met de bestandsnaam. Het bestand verhuist bij de release
  naar de map van het jaar, en dan klopt een bestandsnaam niet meer.

  ❌ `[v100.2.0](./2026/08-24-dso-toolkit-100.2.0.mdx)`

  ✅ `[v100.2.0](/blog/2026/08/24/dso-toolkit-100.2.0)`

### Migratiepad bij deprecated en removed

In de blogpost van de deprecation én in de blogpost van de removed van één van de twee implementaties (HTML/CSS of Core) van dubbel geïmplementeerde componenten tonen we altijd het volledige migratiepad. Dit betekent dat binnen één HTML markup codeblock de deprecated/removed code én de voorgeschreven code worden getoond. Boven de deprecated/removed code staat binnen het codeblock een ❌ en boven de voorgeschreven code een ✅.

Voorbeeld:

```html
❌
<span class="dso-badge badge-attention">Attention</span>

✅
<dso-badge status="attention">Attention</dso-badge>
```

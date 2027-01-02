# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/) and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## Next

### Docs
* Architectuur: Update ARCHITECTURE.md ([#3759](https://github.com/dso-toolkit/dso-toolkit/issues/3759))
* Documentatie: Afronding Platform versimpelen ([#3935](https://github.com/dso-toolkit/dso-toolkit/issues/3935))

### Task
* Storybook: Pagina herladen na een wijziging in een component ([#2302](https://github.com/dso-toolkit/dso-toolkit/issues/2302))
* CICD: Lege mappen verwijderen na een deploy ([#4200](https://github.com/dso-toolkit/dso-toolkit/issues/4200))

## 🧹 Release 107.0.1 - 2026-12-31

### Docs
* Accordion: Recepten voor state beheren op een hoger niveau ([#4186](https://github.com/dso-toolkit/dso-toolkit/issues/4186))

### Fixed
* Accordion: Onzichtbaar bij het laden vanaf de CDN ([#4187](https://github.com/dso-toolkit/dso-toolkit/issues/4187))
* Packages: Registerfuncties hebben geen types bij een import uit `dso-toolkit` ([#4185](https://github.com/dso-toolkit/dso-toolkit/issues/4185))
* Packages: `@dso-toolkit/react` is niet te bundelen met webpack ([#4192](https://github.com/dso-toolkit/dso-toolkit/issues/4192))
* Selectable: Foutstijl ontbreekt als `invalid` als property is gezet ([#4196](https://github.com/dso-toolkit/dso-toolkit/issues/4196))

### Task
* Storybook: Leesbare namen voor stories in de zijbalk ([#4183](https://github.com/dso-toolkit/dso-toolkit/issues/4183))
* Build: publiceren van branch-release voorzien van dist-tag `ghi-ISSUE_ID` ([#2565](https://github.com/dso-toolkit/dso-toolkit/issues/2565))
* CICD: Tussenreleases met de buildstraat ([#3613](https://github.com/dso-toolkit/dso-toolkit/issues/3613))
* Bindings: Geautomatiseerd valideren dat de React en Angular bindings opstarten ([#3938](https://github.com/dso-toolkit/dso-toolkit/issues/3938))
* Platform: Nx verwijderen ([#4195](https://github.com/dso-toolkit/dso-toolkit/issues/4195))
* Website: Herpositioneer Docusaurus als versieloos documentatieplatform ([#3934](https://github.com/dso-toolkit/dso-toolkit/issues/3934))

## 👋 Release 107.0.0 - 2026-12-27

### Changed
* **BREAKING** Packages: `@dso-toolkit/core` samenvoegen met `dso-toolkit` ([#3931](https://github.com/dso-toolkit/dso-toolkit/issues/3931))

### Task
* Website: toon alle blogposts in de zijbalk ([#4180](https://github.com/dso-toolkit/dso-toolkit/issues/4180))

## 🔗 Release 106.1.0 - 2026-12-27

### Changed
* Link: Visuele aanpassingen + state toegevoegd ([#3858](https://github.com/dso-toolkit/dso-toolkit/issues/3858))
* Link List: Aanpassingen + state toegevoegd ([#3859](https://github.com/dso-toolkit/dso-toolkit/issues/3859))

### Fixed
* Navbar: Uitlijning ([#4168](https://github.com/dso-toolkit/dso-toolkit/issues/4168))
* Badge: Toggletip sluit bij een klik op de eigen inhoud ([#4130](https://github.com/dso-toolkit/dso-toolkit/issues/4130))

### Task
* Core: Gedeelde helper isEventInside in utils ([#4129](https://github.com/dso-toolkit/dso-toolkit/issues/4129))
* Packages: Dependencies updates ([#4035](https://github.com/dso-toolkit/dso-toolkit/issues/4035))

## 🌲 Release 106.0.0 - 2026-12-14

### Changed
* Navbar: Icon button toevoegen ([#4019](https://github.com/dso-toolkit/dso-toolkit/issues/4019))
* **BREAKING** Form Group: Static legt geen relatie tussen label en waarde ([#4022](https://github.com/dso-toolkit/dso-toolkit/issues/4022))

### Fixed
* Header: Meer-knop is dikgedrukt, waardoor hij op een actief menu-item lijkt ([#4116](https://github.com/dso-toolkit/dso-toolkit/issues/4116))
* Core: Stencil importwaarschuwing ([#4112](https://github.com/dso-toolkit/dso-toolkit/issues/4112))

### Removed
* **BREAKING** Button: Remove "icon-only" werkvorm ([#3565](https://github.com/dso-toolkit/dso-toolkit/issues/3565))

### Task
* Platform: Verborgen type-fouten in Storybook oplossen (alert onClick, button-group import) ([#3823](https://github.com/dso-toolkit/dso-toolkit/issues/3823))
* Tree View: Fix 2 e2e testen ([#3298](https://github.com/dso-toolkit/dso-toolkit/issues/3298))
* Deploy: 404's op assets na overlappende CI-runs ([#4135](https://github.com/dso-toolkit/dso-toolkit/issues/4135))
* Stylelint: Root media-queries verbieden ([#3749](https://github.com/dso-toolkit/dso-toolkit/issues/3749))
* Date Picker: Fix e2e test ([#3299](https://github.com/dso-toolkit/dso-toolkit/issues/3299))
* Autosuggest: Flaky test(s) ([#3213](https://github.com/dso-toolkit/dso-toolkit/issues/3213))
* SCSS: Bestaande root-level media queries nesten ([#4125](https://github.com/dso-toolkit/dso-toolkit/issues/4125))

## 😶‍🌫️ Release 105.0.1 - 2026-11-30

### Fixed
* Date Picker: Op mobiel is de ingevulde datum niet in het midden uitgelijnd ([#3649](https://github.com/dso-toolkit/dso-toolkit/issues/3649))

### Task
* Deploy: Trusted publishing for npm packages ([#3807](https://github.com/dso-toolkit/dso-toolkit/issues/3807))

## 🐣 Release 105.0.0 - 2026-11-26

### Added
* Shopping Cart: Animatie van inkomend vinkje ([#4051](https://github.com/dso-toolkit/dso-toolkit/issues/4051))
* Core: Events niet meer bubblen ([#4094](https://github.com/dso-toolkit/dso-toolkit/issues/4094))

### Changed
* **BREAKING** Highlight Box: With Banner Image aanpassen ([#3924](https://github.com/dso-toolkit/dso-toolkit/issues/3924))
* Packages: Update axe-core naar 4.14.0 en los WCAG-fouten op ([#4040](https://github.com/dso-toolkit/dso-toolkit/issues/4040))
* Legend: Uitlijning H3 en iconbutton moet in het midden ([#3695](https://github.com/dso-toolkit/dso-toolkit/issues/3695))

### Deprecated
* Shopping Cart: Deprecate HTML/CSS implementatie ([#4009](https://github.com/dso-toolkit/dso-toolkit/issues/4009))

### Docs
* Deprecation Policy: Borgen oude features ([#3803](https://github.com/dso-toolkit/dso-toolkit/issues/3803))

### Fixed
* Ozon Content: Lege alt-tekst meegegeven aan Image Overlay ([#4080](https://github.com/dso-toolkit/dso-toolkit/issues/4080))
* Header & Dropdown Menu: Menu sluit al bij mousedown, waardoor de klik op een menu-item verloren gaat ([#4093](https://github.com/dso-toolkit/dso-toolkit/issues/4093))

### Removed
* **BREAKING** List: Remove `ol.dso-list-ordered-action` selector ([#3954](https://github.com/dso-toolkit/dso-toolkit/issues/3954))

### Task
* Label: Flaky test `must truncate label` ([#3522](https://github.com/dso-toolkit/dso-toolkit/issues/3522))
* Scrollable: Flaky test ([#3775](https://github.com/dso-toolkit/dso-toolkit/issues/3775))
* Voorbeeldpagina: Fix snapshot-diff footer van Vergunningscheck - Resultaat ([#3944](https://github.com/dso-toolkit/dso-toolkit/issues/3944))
* Map Message: Flaky test ([#3776](https://github.com/dso-toolkit/dso-toolkit/issues/3776))
* Modal: Flaky test ([#3454](https://github.com/dso-toolkit/dso-toolkit/issues/3454))
* Cypress: afhandelen van `uncaught:exceptions` ([#3288](https://github.com/dso-toolkit/dso-toolkit/issues/3288))
* Label: Baseline snapshots varianten in master kloppen niet ([#3452](https://github.com/dso-toolkit/dso-toolkit/issues/3452))
* Skiplink: E2E-test toetst niet langer of de link verborgen is ([#3999](https://github.com/dso-toolkit/dso-toolkit/issues/3999))
* Deprecation Policy: E2E snapshots borgen bij deprecations ([#3763](https://github.com/dso-toolkit/dso-toolkit/issues/3763))

## 🔦 Release 104.0.0 - 2026-11-12

### Added
* **BREAKING** Toelichting: label en lost focus ([#3986](https://github.com/dso-toolkit/dso-toolkit/issues/3986))
* Icon Button: Toegankelijke naam los van de tooltip kunnen instellen ([#3966](https://github.com/dso-toolkit/dso-toolkit/issues/3966))

### Changed
* Dropdown Menu: Focus op eerste item ([#4034](https://github.com/dso-toolkit/dso-toolkit/issues/4034))

### Docs
* Documentatie: Verhuis componentendocumentatie van Docusaurus naar Storybook ([#3932](https://github.com/dso-toolkit/dso-toolkit/issues/3932))

### Fixed
* Image Overlay: Positie van onderschrift klopt niet ([#4076](https://github.com/dso-toolkit/dso-toolkit/issues/4076))
* Link: Mailto-link toont onbedoelde rechterpadding ([#4052](https://github.com/dso-toolkit/dso-toolkit/issues/4052))
* Voorbeeldpagina's: Zoeken in lijst cards heeft dubbele scheidingslijnen ([#4044](https://github.com/dso-toolkit/dso-toolkit/issues/4044))
* Header: Mobile dropdown kapt tekst af ([#4070](https://github.com/dso-toolkit/dso-toolkit/issues/4070))
* Plekinfo Card: Wijzig actie ziet er 'vreemd' uit ([#4074](https://github.com/dso-toolkit/dso-toolkit/issues/4074))
* Voorbeeldpagina's: Overlappende hit areas Lees meer en Bijlage toevoegen ([#3988](https://github.com/dso-toolkit/dso-toolkit/issues/3988))
* Button: Inconsistente hover- en focusstijlen bij meerdere varianten ([#4028](https://github.com/dso-toolkit/dso-toolkit/issues/4028))

### Removed
* **BREAKING** Grid System: Remove selector `.dso-banner` ([#3923](https://github.com/dso-toolkit/dso-toolkit/issues/3923))

## ⛳️ Release 103.0.0 - 2026-11-03

### Changed
* **BREAKING** Annotation: Label moet kunnen worden aangepast ([#4033](https://github.com/dso-toolkit/dso-toolkit/issues/4033))
* Ozon Content: Scrollen naar `IntRef` element ipv parent document component ([#3425](https://github.com/dso-toolkit/dso-toolkit/issues/3425))
* Viewer Grid: Aanpassing breedtes ([#3555](https://github.com/dso-toolkit/dso-toolkit/issues/3555))
* Image Overlay: Titel en sluiten-knop van vergrote afbeelding vallen over afbeelding heen ([#3491](https://github.com/dso-toolkit/dso-toolkit/issues/3491))

### Fixed
* Expandable: Maakt alle inhoud zo breed als het breedste element ([#4039](https://github.com/dso-toolkit/dso-toolkit/issues/4039))
* Info Button: Screenreader feedback op open- of dichtgeklapt ([#3985](https://github.com/dso-toolkit/dso-toolkit/issues/3985))
* Card: Default variant plakt de chevron niet aan het laatste woord als de titel lang is ([#3755](https://github.com/dso-toolkit/dso-toolkit/issues/3755))
* Selectable: Onzichtbare checkbox valt over de suggesties van de Autosuggest heen ([#4054](https://github.com/dso-toolkit/dso-toolkit/issues/4054))

### Task
* Packages: Dependencies updates ([#3965](https://github.com/dso-toolkit/dso-toolkit/issues/3965))
* Angular Workspace: Vitest globals niet gevonden in spec-bestanden in de editor ([#4064](https://github.com/dso-toolkit/dso-toolkit/issues/4064))

## 🏋️‍♀️ Release 102.0.0 - 2026-10-20

### Changed
* **BREAKING** Shopping Cart Item: missende sublevel modus voor titel ([#4015](https://github.com/dso-toolkit/dso-toolkit/issues/4015))
* **BREAKING** Shopping Cart: optionele knop Alles verwijderen ([#3990](https://github.com/dso-toolkit/dso-toolkit/issues/3990))
* Dropdown Menu: States zijn niet te onderscheiden ([#3918](https://github.com/dso-toolkit/dso-toolkit/issues/3918))

### Deprecated
* Grid: Deprecate selector `.dso-banner` ([#4000](https://github.com/dso-toolkit/dso-toolkit/issues/4000))

### Fixed
* Button: Icon van secondary variant active state heeft onjuiste kleur ([#3847](https://github.com/dso-toolkit/dso-toolkit/issues/3847))
* Plekinfo Card: Diverse afwijkingen ten opzichte van het ontwerp ([#4036](https://github.com/dso-toolkit/dso-toolkit/issues/4036))
* Truncate: Maakt de omgeving breder in plaats van de tekst in te korten ([#4038](https://github.com/dso-toolkit/dso-toolkit/issues/4038))

## 🪀 Release 101.2.0 - 2026-10-12

### Changed
* Autosuggest: Reflow ([#3980](https://github.com/dso-toolkit/dso-toolkit/issues/3980))

### Task
* Icons: Vervang de di.svg-sprite door di-inline ([#3939](https://github.com/dso-toolkit/dso-toolkit/issues/3939))
* Packages: Update Stencil naar 4.45.2 ([#4026](https://github.com/dso-toolkit/dso-toolkit/issues/4026))

## 🚨 Release 101.1.0 - 2026-10-08

### Changed
* Document Component: `dsoOzonContentClick` ook afvuren voor externe links ([#3913](https://github.com/dso-toolkit/dso-toolkit/issues/3913))

### Deprecated
* Button: Deprecate "icon-only" werkvorm ([#3950](https://github.com/dso-toolkit/dso-toolkit/issues/3950))

### Fixed
* Angular Package: Typering signal Forms adapter Date Picker geeft build error ([#4016](https://github.com/dso-toolkit/dso-toolkit/issues/4016))

## 😺 Release 101.0.0 - 2026-10-07

### Changed
* **BREAKING** Form Group: vervang `icon-only` button door Icon Button ([#3569](https://github.com/dso-toolkit/dso-toolkit/issues/3569))
* **BREAKING** Document Header: vervang `icon-only` Button door Icon Button ([#3568](https://github.com/dso-toolkit/dso-toolkit/issues/3568))
* **BREAKING** Angular: Signal Forms-ondersteuning voor Date Picker en Selectable ([#3993](https://github.com/dso-toolkit/dso-toolkit/issues/3993))
* Header: Weergave ingeklapt menu aanpassen ([#3800](https://github.com/dso-toolkit/dso-toolkit/issues/3800))
* Plekinfo Card + Accordion: Verbeelding op een lager niveau kunnen weergeven ([#3833](https://github.com/dso-toolkit/dso-toolkit/issues/3833))

### Fixed
* Dropdown Menu: Menu sluit niet bij click op interactief element buiten Dropdown Menu ([#4003](https://github.com/dso-toolkit/dso-toolkit/issues/4003))
* Map Message: Onterechte inline padding bij instruction variant ([#3857](https://github.com/dso-toolkit/dso-toolkit/issues/3857))

### Task
* Voorbeeldpagina's: Vervangen `icon-only` Button's ([#3383](https://github.com/dso-toolkit/dso-toolkit/issues/3383))
* Visueel Regressietesten: Nieuwe snapshot zonder baseline laat een branch-build niet meer falen ([#4001](https://github.com/dso-toolkit/dso-toolkit/issues/4001))
* Storybook: Migreer stories naar native CSF ([#3323](https://github.com/dso-toolkit/dso-toolkit/issues/3323))

## 🥬 Release 100.4.0 - 2026-09-23

### Changed
* Accordion: Optionele Badge in handle van Accordion Section ([#3936](https://github.com/dso-toolkit/dso-toolkit/issues/3936))
* Header: Help-knop in menu bij mobiele viewport ([#3017](https://github.com/dso-toolkit/dso-toolkit/issues/3017))
* Functional Component Tooltip: Implementatie refactor ([#3667](https://github.com/dso-toolkit/dso-toolkit/issues/3667))

### Fixed
* Grid Column: DsoClose event wordt tweemaal verzonden bij indrukken Escape ([#3982](https://github.com/dso-toolkit/dso-toolkit/issues/3982))

### Task
* Packages: Dependencies updates ([#3937](https://github.com/dso-toolkit/dso-toolkit/issues/3937))

## 🧧 Release 100.3.1 - 2026-09-08

### Fixed
* Header: Menu klapt niet open in Safari ([#3963](https://github.com/dso-toolkit/dso-toolkit/issues/3963))
* Alert & Icon: Geen exceptie bij ontbrekende of onbekende input ([#3970](https://github.com/dso-toolkit/dso-toolkit/issues/3970))
* Grid: `.row.dso-featured` direct na `dso-hero-image` krijgt margin-block-start ([#3972](https://github.com/dso-toolkit/dso-toolkit/issues/3972))
* Shopping Cart: Sluiten knop met cross ipv. chevron-right ([#3976](https://github.com/dso-toolkit/dso-toolkit/issues/3976))

## 🕵 Release 100.3.0 - 2026-08-31

### Added
* List: Selector `ol.dso-list-ordered-action` terugzetten ([#3956](https://github.com/dso-toolkit/dso-toolkit/issues/3956))

### Changed
* Viewer Grid: Document-tab conditioneel kunnen verbergen ([#3925](https://github.com/dso-toolkit/dso-toolkit/issues/3925))
* Document Card: Toevoeging label row ([#3716](https://github.com/dso-toolkit/dso-toolkit/issues/3716))
* Advanced Select: Meerdere aanpassingen ([#3917](https://github.com/dso-toolkit/dso-toolkit/issues/3917))

### Deprecated
* List: Deprecate `ol.dso-list-ordered-action` selector ([#3955](https://github.com/dso-toolkit/dso-toolkit/issues/3955))

### Fixed
* Map Message: NVDA leest niet voor bij verschijnen ([#3943](https://github.com/dso-toolkit/dso-toolkit/issues/3943))

### Task
* Storybook: Verwijder Angular Storybook ([#3930](https://github.com/dso-toolkit/dso-toolkit/issues/3930))

## 🪅 Release 100.2.0 - 2026-08-25

### Added
* Hero Image: Nieuw component ([#3797](https://github.com/dso-toolkit/dso-toolkit/issues/3797))
* Shopping Cart: Herontwerp en Web Component ([#3853](https://github.com/dso-toolkit/dso-toolkit/issues/3853))

### Task
* Storybook: Verwijder React Storybook ([#3929](https://github.com/dso-toolkit/dso-toolkit/issues/3929))

## 🍍 Release 100.1.0 - 2026-08-17

### Added
* Table: Koppel knop vergroten aan tabel ([#3905](https://github.com/dso-toolkit/dso-toolkit/issues/3905))

### Fixed
* Packages: Patch Stencil runtime tegen Null is not an object (evaluating 'e.__insertBefore') in Safari ([#3826](https://github.com/dso-toolkit/dso-toolkit/issues/3826))

### Task
* Packages: Dependencies updates ([#3891](https://github.com/dso-toolkit/dso-toolkit/issues/3891))

## 💯 Release 100.0.0 - 2026-08-10

### Added
* **BREAKING** Document Component: Meer dan 5 heading levels ondersteunen ([#3897](https://github.com/dso-toolkit/dso-toolkit/issues/3897))

### Changed
* Document Component: `markFn` markeert onterecht tekst in tooltip ([#3865](https://github.com/dso-toolkit/dso-toolkit/issues/3865))
* Advanced Select: Truncate verwijderen en multiline aanbieden ([#3910](https://github.com/dso-toolkit/dso-toolkit/issues/3910))

### Removed
* **BREAKING** Info: Remove HTML/CSS implementatie ([#3679](https://github.com/dso-toolkit/dso-toolkit/issues/3679))
* **BREAKING** List: Remove `ol.dso-list-ordered-action` selector ([#3655](https://github.com/dso-toolkit/dso-toolkit/issues/3655))
* **BREAKING** Tooltip: Remove ([#3377](https://github.com/dso-toolkit/dso-toolkit/issues/3377))

### Fixed
* Header: ResizeObserver loop completed with undelivered notifications bij openen dropdown menu ([#3915](https://github.com/dso-toolkit/dso-toolkit/issues/3915))

## 🫆 Release 99.5.0 - 2026-08-05

### Changed
* Document Component: WCAG bevinding inhoudsopgave gebruik headings ([#3874](https://github.com/dso-toolkit/dso-toolkit/issues/3874))
* Document Header: WCAG bevindingen ([#3899](https://github.com/dso-toolkit/dso-toolkit/issues/3899))

### Fixed
* Viewer Grid: Filterpaneel wordt niet getoond op smalle viewport ([#3906](https://github.com/dso-toolkit/dso-toolkit/issues/3906))

## 🚌 Release 99.4.0 - 2026-08-03

### Added
* Autosuggest: Statusbericht "Een moment geduld" tijdens laden van suggesties toegankelijk maken ([#3854](https://github.com/dso-toolkit/dso-toolkit/issues/3854))
* Info Button: Het tonen of verbergen van de toelichting wordt niet voorgelezen ([#3848](https://github.com/dso-toolkit/dso-toolkit/issues/3848))

### Changed
* Advanced Select: Visuele aanpassingen ([#3432](https://github.com/dso-toolkit/dso-toolkit/issues/3432))
* Onboarding Tip: WCAG icon "light-bulb" voorzien van aria-hidden="true" ([#3880](https://github.com/dso-toolkit/dso-toolkit/issues/3880))
* Selectable: API uitbreiden met Errormessage ([#3895](https://github.com/dso-toolkit/dso-toolkit/issues/3895))
* Button: Spacing tussen de icon en het label van de tertiary button moet 4px worden ([#3742](https://github.com/dso-toolkit/dso-toolkit/issues/3742))

### Fixed
* Modal: Positionering in "brievenbus" viewport klopt niet ([#3881](https://github.com/dso-toolkit/dso-toolkit/issues/3881))

### Task
* Packages: Dependencies updates ([#3862](https://github.com/dso-toolkit/dso-toolkit/issues/3862))

## 🍖 Release 99.3.0 - 2026-07-27

### Added
* Legend: Kaartlagen bewerken knop na Slide Toggle plaatsen ([#3849](https://github.com/dso-toolkit/dso-toolkit/issues/3849))
* Viewer Grid: Actief item submenu WCAG proof maken ([#3852](https://github.com/dso-toolkit/dso-toolkit/issues/3852))

### Fixed
* Header: Tekstkleur van visited menu item link bij focus incorrect ([#3887](https://github.com/dso-toolkit/dso-toolkit/issues/3887))
* Font: WCAG Letter spacing schaalt niet mee ([#3886](https://github.com/dso-toolkit/dso-toolkit/issues/3886))

## 🧩 Release 99.2.0 - 2026-07-17

### Changed
* Modal: Header-Content-Buttons in 1 container na breakpoint ([#3863](https://github.com/dso-toolkit/dso-toolkit/issues/3863))

### Fixed
* List Button: Voorlezen bij focus werkt niet ([#3811](https://github.com/dso-toolkit/dso-toolkit/issues/3811))
* Search Bar: Focus verdwijnt bij TAB vanuit text input van Autosuggest ([#3813](https://github.com/dso-toolkit/dso-toolkit/issues/3813))

## 🚑 Release 99.1.0 - 2026-07-13

### Changed
* Header: WCAG bevinding Op 400% Zoom tab focus verdwijnt uit beeld in het dropdown menu ([#3844](https://github.com/dso-toolkit/dso-toolkit/issues/3844))

### Fixed
* Table: Grijze titel niet voldoende contrast op gekleurde achtergrond ([#3801](https://github.com/dso-toolkit/dso-toolkit/issues/3801))
* Highlight Box: Stepcounter wordt niet voorgelezen met inhoud ([#3757](https://github.com/dso-toolkit/dso-toolkit/issues/3757))
* Font Size: Teksten gebaseerd op px omzetten naar rem ([#3851](https://github.com/dso-toolkit/dso-toolkit/issues/3851))
* Autosuggest: focus element via keyboard loopt uit beeld bij veel items ([#3812](https://github.com/dso-toolkit/dso-toolkit/issues/3812))

## 🍑 Release 99.0.0 - 2026-07-07

### Changed
* Pagination: WCAG bevinding Paginanummering heeft geen toegankelijke naam ([#3843](https://github.com/dso-toolkit/dso-toolkit/issues/3843))
* Viewer Grid: Print bevindingen ([#3825](https://github.com/dso-toolkit/dso-toolkit/issues/3825))

### Fixed
* Action List: Lijst nummer is niet gekoppeld aan inhoud ([#3756](https://github.com/dso-toolkit/dso-toolkit/issues/3756))
* Dropdown Menu: Focus naar eerste menu-item bij openen ([#3637](https://github.com/dso-toolkit/dso-toolkit/issues/3637))

### Removed
* **BREAKING** Highlight Box: Remove HTML/CSS implementatie ([#3677](https://github.com/dso-toolkit/dso-toolkit/issues/3677))
* **BREAKING** Dropdown Menu: Remove HTML/CSS implementatie ([#3316](https://github.com/dso-toolkit/dso-toolkit/issues/3316))

### Task
* Build: pnpm catalogs and strict-peer-dependencies ([#3778](https://github.com/dso-toolkit/dso-toolkit/issues/3778))
* Github: Node.js 20 actions are deprecated ([#3625](https://github.com/dso-toolkit/dso-toolkit/issues/3625))
* Packages: Dependencies updates ([#3832](https://github.com/dso-toolkit/dso-toolkit/issues/3832))

## 🥅 Release 98.0.0 - 2026-06-26

### Changed
* **BREAKING** Dropdown Menu: Aanpassen markup voorschrift ([#3493](https://github.com/dso-toolkit/dso-toolkit/issues/3493))

### Fixed
* ResizeObserver: ResizeObserver loop completed with undelivered notifications ([#3767](https://github.com/dso-toolkit/dso-toolkit/issues/3767))
* Modal: Witte achtergrond breder dan dialog ([#3798](https://github.com/dso-toolkit/dso-toolkit/issues/3798))

### Removed
* **BREAKING** Info Button: Remove HTML/CSS implementatie ([#3570](https://github.com/dso-toolkit/dso-toolkit/issues/3570))
* **BREAKING** Alert: Remove HTML/CSS implementatie ([#3669](https://github.com/dso-toolkit/dso-toolkit/issues/3669))

### Task
* CSS: Private custom properties namespace aanpassen ([#3515](https://github.com/dso-toolkit/dso-toolkit/issues/3515))
* Packages: Dependencies updates (ook eslint & prettier) ([#3750](https://github.com/dso-toolkit/dso-toolkit/issues/3750))

## 👝 Release 97.1.1 - 2026-06-23

### Task
* Viewer Grid: Fix test ([#3828](https://github.com/dso-toolkit/dso-toolkit/issues/3828))

## 🏛️ Release 97.1.0 - 2026-06-18

### Changed
* Map Controls: WCAG keyboard focus zetten na openen en sluiten ([#3731](https://github.com/dso-toolkit/dso-toolkit/issues/3731))
* Document Component: Accessible name aanpassen "oogje" ([#3688](https://github.com/dso-toolkit/dso-toolkit/issues/3688))
* Viewer Grid: Toegankelijk maken voor printfunctie ([#3769](https://github.com/dso-toolkit/dso-toolkit/issues/3769))

## 🏴󠁧󠁢󠁳󠁣󠁴󠁿 Release 97.0.0 - 2026-06-08

### Changed
* Map Controls: WCAG Region met kaartlagen moet een duidelijke naam krijgen ([#3732](https://github.com/dso-toolkit/dso-toolkit/issues/3732))

### Deprecated
* Info: Deprecate HTML/CSS Implementatie ([#3571](https://github.com/dso-toolkit/dso-toolkit/issues/3571))

### Fixed
* Autosuggest: Click drukt door de suggesties heen op onderliggende interactieve elementen ([#3804](https://github.com/dso-toolkit/dso-toolkit/issues/3804))
* Info Button: Safari op tablet, mobiel en desktop geeft problemen ([#3643](https://github.com/dso-toolkit/dso-toolkit/issues/3643))

### Removed
* **BREAKING** Banner: Remove HTML/CSS implementatie ([#3673](https://github.com/dso-toolkit/dso-toolkit/issues/3673))

## 🪁 Release 96.0.0 - 2026-06-01

### Added
* Advanced Select: delegatesFocus ([#3683](https://github.com/dso-toolkit/dso-toolkit/issues/3683))
* Icon Button: Toggled state toevoegen ([#3658](https://github.com/dso-toolkit/dso-toolkit/issues/3658))

### Changed
* Header: Eigen implementatie Dropdown Menu ([#3517](https://github.com/dso-toolkit/dso-toolkit/issues/3517))
* Map Layer: Visuele aanpassingen ([#3772](https://github.com/dso-toolkit/dso-toolkit/issues/3772))

### Deprecated
* Info Button: Deprecate HTML/CSS implementatie ([#3678](https://github.com/dso-toolkit/dso-toolkit/issues/3678))

### Fixed
* Modal: geen role="document" ([#3783](https://github.com/dso-toolkit/dso-toolkit/issues/3783))

### Removed
* **BREAKING** Card Grid & Card List: Remove ([#3675](https://github.com/dso-toolkit/dso-toolkit/issues/3675))
* **BREAKING** Attachments Counter: Remove HTML/CSS implementatie ([#3671](https://github.com/dso-toolkit/dso-toolkit/issues/3671))

## 🥕 Release 95.2.0 - 2026-05-19

### Deprecated
* Alert: Deprecate HTML/CSS implementatie ([#3668](https://github.com/dso-toolkit/dso-toolkit/issues/3668))
* Attachments Counter: Deprecate HTML/CSS implementatie ([#3670](https://github.com/dso-toolkit/dso-toolkit/issues/3670))

## 🩵 Release 95.1.0 - 2026-05-18

### Changed
* Viewer Grid: Main panel op tablet te groot ([#3645](https://github.com/dso-toolkit/dso-toolkit/issues/3645))

### Docs
* Image Overlay: Kleine afbeelding kan toch vergroot worden ([#3506](https://github.com/dso-toolkit/dso-toolkit/issues/3506))

### Fixed
* Button: Variant `tertiary` heeft onterecht `margin-inline-start: -8px;` ([#3747](https://github.com/dso-toolkit/dso-toolkit/issues/3747))
* Modal: Mouseup buiten modal na Mousedown binnen de modal sluit de modal onverwacht ([#3509](https://github.com/dso-toolkit/dso-toolkit/issues/3509))

## ⌚ Release 95.0.0 - 2026-05-05

### Changed
* **BREAKING** Banner: Vervang `icon-only` Button door Icon Button ([#3554](https://github.com/dso-toolkit/dso-toolkit/issues/3554))
* Selectable: `value` optioneel en SelectableChangeEvent uitbreidingen ([#3689](https://github.com/dso-toolkit/dso-toolkit/issues/3689))

### Deprecated
* Banner: Deprecate HTML/CSS implementatie ([#3672](https://github.com/dso-toolkit/dso-toolkit/issues/3672))

### Fixed
* Ozon Content: Tip bij begrip met veel tekst valt deels buiten beeld ([#3644](https://github.com/dso-toolkit/dso-toolkit/issues/3644))
* Mark Bar: Uitspreken van `current` en `totalCount` bij verandering ([#3660](https://github.com/dso-toolkit/dso-toolkit/issues/3660))

### Task
* Packages: Dependencies updates ([#3664](https://github.com/dso-toolkit/dso-toolkit/issues/3664))

## 🧨 Release 93.0.1 - 2026-05-04

### Fixed
* List: Class `dso-list-ordered-action` toont geen visual op ordered-list variant ([#3762](https://github.com/dso-toolkit/dso-toolkit/issues/3762))

## 🦈 Release 94.0.0 - 2026-04-29

### Deprecated
* Card Grid & Card List: Deprecate ([#3674](https://github.com/dso-toolkit/dso-toolkit/issues/3674))

### Fixed
* Link: Deel inhoud wordt buiten container geplaatst door lange content ([#3591](https://github.com/dso-toolkit/dso-toolkit/issues/3591))
* Icon Button: ResizeObserver loop completed with undelivered notifications ([#3567](https://github.com/dso-toolkit/dso-toolkit/issues/3567))
* Scrollable: Scrollbar niet zichtbaar ([#3738](https://github.com/dso-toolkit/dso-toolkit/issues/3738))
* Ozon Content: Toggletip bij IntRef Begrip en IntIoRef wordt niet voorgelezen ([#3592](https://github.com/dso-toolkit/dso-toolkit/issues/3592))
* Label: Tooltip soms niet goed zichtbaar (bv in `document-panel` in Viewer Grid) ([#3600](https://github.com/dso-toolkit/dso-toolkit/issues/3600))
* Document Component: Tooltip bij noot wordt verplaatst tijdens scrollen ([#3659](https://github.com/dso-toolkit/dso-toolkit/issues/3659))

### Removed
* **BREAKING** Modal: Remove HTML/CSS implementatie ([#3320](https://github.com/dso-toolkit/dso-toolkit/issues/3320))

### Task
* Package Manager: Gebruik pnpm ipv Yarn ([#3717](https://github.com/dso-toolkit/dso-toolkit/issues/3717))

## 🦺 Release 93.0.0 - 2026-04-20

### Changed
* Document Component: Kenmerken en kaart paneel - Heading structuur kloppend maken ([#3636](https://github.com/dso-toolkit/dso-toolkit/issues/3636))
* Document Component: Link van artikel bij mode="table-of-contents" grasgroen ([#3514](https://github.com/dso-toolkit/dso-toolkit/issues/3514))
* Advanced Select: Op tablet is de huidige versie blauw ipv grijs-90 ([#3641](https://github.com/dso-toolkit/dso-toolkit/issues/3641))
* **BREAKING** Alert: Core implementatie styling en slotted content wijzigen ([#3696](https://github.com/dso-toolkit/dso-toolkit/issues/3696))

### Fixed
* Info Button: WCAG - toggletip content wordt niet voorgelezen bij openen van de tooltip ([#3638](https://github.com/dso-toolkit/dso-toolkit/issues/3638))

### Removed
* **BREAKING** Badge: Remove HTML/CSS implementatie ([#3314](https://github.com/dso-toolkit/dso-toolkit/issues/3314))

## 🚚 Release 92.0.0 - 2026-04-13

### Changed
* Advanced Select: Notificaties indicatoren buiten de advanced select weergeven als Badge met toggletip ([#3302](https://github.com/dso-toolkit/dso-toolkit/issues/3302))
* Project Item: Baseline en uitlijning klopt niet meer ([#3607](https://github.com/dso-toolkit/dso-toolkit/issues/3607))

### Deprecated
* Highlight Box: Deprecate HTML/CSS implementatie ([#3676](https://github.com/dso-toolkit/dso-toolkit/issues/3676))

### Fixed
* Viewer Grid: Screenreader spreekt titel van `filter-panel` niet juist uit ([#3583](https://github.com/dso-toolkit/dso-toolkit/issues/3583))
* Advanced Select: Type `AdvancedSelectOption<...>` is not assignable to type `AdvancedSelectOption<never>` ([#3632](https://github.com/dso-toolkit/dso-toolkit/issues/3632))
* Viewer Grid: Overlay op mobile valt links buiten viewport ([#3647](https://github.com/dso-toolkit/dso-toolkit/issues/3647))

### Removed
* **BREAKING** Toggletip: Remove ([#3399](https://github.com/dso-toolkit/dso-toolkit/issues/3399))

## 🥞 Release 91.1.0 - 2026-04-07

### Changed
* Document Header: Vervangen icon `pencil` door `document-pencil` ([#3434](https://github.com/dso-toolkit/dso-toolkit/issues/3434))

### Fixed
* Button: Anchor element een onterecht underline ([#3476](https://github.com/dso-toolkit/dso-toolkit/issues/3476))
* Plekinfo Card: Chevron valt over tekst in Firefox ([#3616](https://github.com/dso-toolkit/dso-toolkit/issues/3616))

## 🧱 Release 91.0.0 - 2026-03-30

### Added
* Typografie Headings: Aanpassing kleur in context van Accordion compact ([#3561](https://github.com/dso-toolkit/dso-toolkit/issues/3561))

### Changed
* History Item: Current state toevoegen + kopkleur aanpassen en chevron ([#3423](https://github.com/dso-toolkit/dso-toolkit/issues/3423))
* List: Variant unordered-action toevoegen ([#3511](https://github.com/dso-toolkit/dso-toolkit/issues/3511))

### Deprecated
* Toggletip: Deprecate ([#3398](https://github.com/dso-toolkit/dso-toolkit/issues/3398))

### Fixed
* Input Range: Default values worden niet aan control doorgegeven ([#3360](https://github.com/dso-toolkit/dso-toolkit/issues/3360))

### Removed
* **BREAKING** Info Button: `secondary` verwijderen ([#3350](https://github.com/dso-toolkit/dso-toolkit/issues/3350))

### Task
* Packages: Dependencies updates ([#3559](https://github.com/dso-toolkit/dso-toolkit/issues/3559))

## 🧞‍♀️ Release 90.2.0 - 2026-03-25

### Added
* Map Layer: Renvooi en wijzigingen ([#3595](https://github.com/dso-toolkit/dso-toolkit/issues/3595))
* Document Component: Annotation Toggle emit gewenste staat ([#3505](https://github.com/dso-toolkit/dso-toolkit/issues/3505))

### Fixed
* Table: Bij vergroten van een tabel wordt de titel niet voorgelezen ([#3585](https://github.com/dso-toolkit/dso-toolkit/issues/3585))
* Ozon Content: IntIoRef toggletip icon niet op juiste positie in Firefox ([#3586](https://github.com/dso-toolkit/dso-toolkit/issues/3586))

### Task
* Segmented Button: Control `activeOption` werkt niet in Storybook ([#3639](https://github.com/dso-toolkit/dso-toolkit/issues/3639))

## 🦡 Release 90.1.0 - 2026-03-18

### Added
* Badge: Toggletip functionaliteit ([#3396](https://github.com/dso-toolkit/dso-toolkit/issues/3396))
* Map Message: Nieuw component ([#3365](https://github.com/dso-toolkit/dso-toolkit/issues/3365))

### Docs
* Docs: Vermeldingen van "Aan de slag met de Omgevingswet" weghalen ([#3542](https://github.com/dso-toolkit/dso-toolkit/issues/3542))

## 🧞‍♂️ Release 90.0.0 - 2026-03-13

### Added
* Angular Output: ngModel toevoegen aan form web components ([#3447](https://github.com/dso-toolkit/dso-toolkit/issues/3447))
* Segmented Button: Nieuw component ([#3397](https://github.com/dso-toolkit/dso-toolkit/issues/3397))

### Changed
* Icon: Nieuwe iconenset ([#2542](https://github.com/dso-toolkit/dso-toolkit/issues/2542))
* Form Group: Browser native focus styling toepassen voor upload ([#3226](https://github.com/dso-toolkit/dso-toolkit/issues/3226))

### Fixed
* Icon Button: HidePopover alleen aanroepen als de tooltip connected is met de DOM ([#3503](https://github.com/dso-toolkit/dso-toolkit/issues/3503))
* Angular: Build faalt niet bij niet kloppende prop van angular-output-target componenten ([#3403](https://github.com/dso-toolkit/dso-toolkit/issues/3403))

### Removed
* **BREAKING** Label: Remove HTML/CSS implementatie ([#3318](https://github.com/dso-toolkit/dso-toolkit/issues/3318))

### Task
* Document Component: types toevoegen ([#3500](https://github.com/dso-toolkit/dso-toolkit/issues/3500))
* Visueel Regressietesten: Optimaliseer `failureThreshold` ([#3201](https://github.com/dso-toolkit/dso-toolkit/issues/3201))

## ✂️ Release 88.1.1 - 2026-03-06

### Fixed
* Button Tertiary: Min-inline-size breekt de layout ([#3606](https://github.com/dso-toolkit/dso-toolkit/issues/3606))

## 🌹 Release 89.0.0 - 2026-03-02

### Changed
* **BREAKING** Legend: Legend en Legend Item fuseren tot één component Legend ([#3490](https://github.com/dso-toolkit/dso-toolkit/issues/3490))
* Ozon Content: i-tje verwijderen bij verwijzing naar begrip (IntRef naar `<Begrip>`) ([#3562](https://github.com/dso-toolkit/dso-toolkit/issues/3562))

### Fixed
* Viewer Grid: Gesloten Filter Panel kan focus krijgen ([#3546](https://github.com/dso-toolkit/dso-toolkit/issues/3546))
* Autosuggest: Onterechte scrollbar ([#3284](https://github.com/dso-toolkit/dso-toolkit/issues/3284))
* Ozon Content: Toggletip focus out handler verwerkt interactieve element niet goed ([#3560](https://github.com/dso-toolkit/dso-toolkit/issues/3560))

### Task
* Packages: Dependencies updates ([#3495](https://github.com/dso-toolkit/dso-toolkit/issues/3495))

## 🧑‍🔧 Release 88.1.0 - 2026-02-23

### Added
* Button: Mode "on light" en "on dark" toevoegen aan de button varianten ([#3381](https://github.com/dso-toolkit/dso-toolkit/issues/3381))

### Fixed
* Info Button: Dependency van dso-toolkit naar dso-toolkit-core ([#3576](https://github.com/dso-toolkit/dso-toolkit/issues/3576))
* Info Button: Toggle geeft onverwachte resultaten ([#3578](https://github.com/dso-toolkit/dso-toolkit/issues/3578))

### Task
* CICD: addnab/docker-run-action verouderd ([#3557](https://github.com/dso-toolkit/dso-toolkit/issues/3557))

## 🤧 Release 88.0.0 - 2026-02-11

### Added
* **BREAKING** Info Button: Toggletip functionaliteit ([#3395](https://github.com/dso-toolkit/dso-toolkit/issues/3395))

### Changed
* Legend: Visuele aanpassingen ([#3496](https://github.com/dso-toolkit/dso-toolkit/issues/3496))

## 🦉 Release 87.0.0 - 2026-02-06

### Added
* **BREAKING** Document Component: Uitbreidingen voor Besluitversies ([#3516](https://github.com/dso-toolkit/dso-toolkit/issues/3516))
* Cursor Tooltip: Nieuw component ([#3366](https://github.com/dso-toolkit/dso-toolkit/issues/3366))
* Highlight Box: Extra optie "green" ([#3256](https://github.com/dso-toolkit/dso-toolkit/issues/3256))

### Changed
* Input Range: Diverse verbeteringen ([#3148](https://github.com/dso-toolkit/dso-toolkit/issues/3148))

### Task
* Storybook: React Storybook toont geen JSX voorschriften ([#2856](https://github.com/dso-toolkit/dso-toolkit/issues/2856))

## 🐉 Release 86.0.0 - 2026-01-29

### Added
* Onboarding Tip: WCAG verbeteringen ([#3301](https://github.com/dso-toolkit/dso-toolkit/issues/3301))

### Changed
* **BREAKING** Document Card: Label positie aanpassen ([#3347](https://github.com/dso-toolkit/dso-toolkit/issues/3347))
* Map Controls: Icon Button integratie ([#3362](https://github.com/dso-toolkit/dso-toolkit/issues/3362))

### Fixed
* Ozon Content: IntIoRef tooltip content uitlijning ([#3459](https://github.com/dso-toolkit/dso-toolkit/issues/3459))

### Task
* Angular Storybook: Vervang `*ngIf` door `@if` block ([#3304](https://github.com/dso-toolkit/dso-toolkit/issues/3304))

## 🎇 Release 85.0.0 - 2026-01-13

### Changed
* Ozon Content: voorkom markeren `figuur-titel` in Image Overlay ([#3461](https://github.com/dso-toolkit/dso-toolkit/issues/3461))

### Fixed
* **BREAKING** Legend Item: accessible name van Slide Toggle niet gekoppeld met het zichtbare label ([#3487](https://github.com/dso-toolkit/dso-toolkit/issues/3487))
* Ozon Content: IntIoRef en IntRef Begrip afbreking ([#3470](https://github.com/dso-toolkit/dso-toolkit/issues/3470))

### Task
* Packages: Sass updaten ([#3421](https://github.com/dso-toolkit/dso-toolkit/issues/3421))
* **BREAKING** Packages: Dependencies updates ([#3480](https://github.com/dso-toolkit/dso-toolkit/issues/3480))

## 🧑‍🎤 Release 84.1.0 - 2025-12-22

### Added
* Icon: Nieuw icoon - Document Pencil ([#3433](https://github.com/dso-toolkit/dso-toolkit/issues/3433))
* Legend: Nieuw component ([#3186](https://github.com/dso-toolkit/dso-toolkit/issues/3186))

### Fixed
* Document Component: Informatieobject-tooltip toont kenmerken-knop als er geen kenmerken zijn ([#3465](https://github.com/dso-toolkit/dso-toolkit/issues/3465))

## 🎠 Release 84.0.0 - 2025-12-12

### Added
* Map Layer: Nieuw component ([#3109](https://github.com/dso-toolkit/dso-toolkit/issues/3109))

### Changed
* **BREAKING** Autosuggest: bij herfocus suggesties alleen tonen bij meerdere opties of één optie zonder exacte match ([#3244](https://github.com/dso-toolkit/dso-toolkit/issues/3244))
* Legend Item: Meer opties niet weergeven bij uitstaan toggleslider ([#3424](https://github.com/dso-toolkit/dso-toolkit/issues/3424))

### Fixed
* Search Bar: Zoek knop uitlijning en vormgeving is kapot ([#3462](https://github.com/dso-toolkit/dso-toolkit/issues/3462))
* Document Component: Label verkeerd gepositioneerd achter titel in table-of-contents mode ([#3457](https://github.com/dso-toolkit/dso-toolkit/issues/3457))
* Ozon Content: Toggletip van Begrip wordt niet getoond ([#3468](https://github.com/dso-toolkit/dso-toolkit/issues/3468))
* Document Component: `not-applicable` toont ingezoomde onderdelen ook transparant ([#3402](https://github.com/dso-toolkit/dso-toolkit/issues/3402))

### Task
* Packages: Stencil core update naar laatste versie ([#3437](https://github.com/dso-toolkit/dso-toolkit/issues/3437))

## 🏸 Release 83.1.0 - 2025-12-03

### Changed
* Ozon Content: `ref` van `OzonContentBegripResolver` en `value` van `OzonContentUrlResolver` heeft `null` type ([#3441](https://github.com/dso-toolkit/dso-toolkit/issues/3441))
* Ozon Content: IntRef begrip via doelelement ([#3456](https://github.com/dso-toolkit/dso-toolkit/issues/3456))

## 🏝️ Release 83.0.0 - 2025-11-27

### Deprecated
* Dropdown Menu: Deprecate HTML/CSS implementatie ([#3315](https://github.com/dso-toolkit/dso-toolkit/issues/3315))

### Fixed
* Icon Button: Failed to execute 'showPopover' on 'HTMLElement': Invalid on disconnected popover elements ([#3426](https://github.com/dso-toolkit/dso-toolkit/issues/3426))

### Removed
* **BREAKING** Progress Bar: Remove ([#3265](https://github.com/dso-toolkit/dso-toolkit/issues/3265))
* **BREAKING** Document List: Remove ([#3388](https://github.com/dso-toolkit/dso-toolkit/issues/3388))
* **BREAKING** Progress Indicator: Remove HTML/CSS implementatie ([#3322](https://github.com/dso-toolkit/dso-toolkit/issues/3322))
* **BREAKING** Card: Remove HTML/CSS implementatie ([#3312](https://github.com/dso-toolkit/dso-toolkit/issues/3312))

### Task
* Packages: Dependencies updates ([#3306](https://github.com/dso-toolkit/dso-toolkit/issues/3306))

## 🍔 Release 82.0.0 - 2025-11-17

### Added
* History Item: Nieuwe variant 'Tijdelijk Regelingdeel Besluit' ([#3378](https://github.com/dso-toolkit/dso-toolkit/issues/3378))
* Ozon Content: `figuur-titel` markeerbaar maken ([#3418](https://github.com/dso-toolkit/dso-toolkit/issues/3418))

### Deprecated
* Modal: Deprecate HTML/CSS implementatie ([#3319](https://github.com/dso-toolkit/dso-toolkit/issues/3319))

### Docs
* DSO Toolkit Documentatie: Design Principes toevoegen aan documentatie Design System ([#3251](https://github.com/dso-toolkit/dso-toolkit/issues/3251))

### Removed
* **BREAKING** Selectable: Remove HTML/CSS implementatie ([#3204](https://github.com/dso-toolkit/dso-toolkit/issues/3204))
* **BREAKING** Accordion: Remove HTML/CSS implementatie ([#3267](https://github.com/dso-toolkit/dso-toolkit/issues/3267))

## 🕶️ Release 81.1.0 - 2025-11-10

### Added
* Ozon Content: Renvooi op `tekst:row` ([#3382](https://github.com/dso-toolkit/dso-toolkit/issues/3382))
* Ozon Content: Begrip, Term en Definitie incl. renvooi ([#3412](https://github.com/dso-toolkit/dso-toolkit/issues/3412))
* Document Component: `alternativeTitle` markeerbaar maken ([#3411](https://github.com/dso-toolkit/dso-toolkit/issues/3411))

### Fixed
* Ozon Content: `wijzigactie` van `opschrift` in `kop` toont geen renvooi ([#3413](https://github.com/dso-toolkit/dso-toolkit/issues/3413))
* Document Component: alternativeTitle met `href` niet zichtbaar interactief ([#3417](https://github.com/dso-toolkit/dso-toolkit/issues/3417))

## 💃 Release 81.0.0 - 2025-11-04

### Added
* **BREAKING** Ozon Content: Ondersteuning voor IntIoRef, IntRef, ExtRef ([#3150](https://github.com/dso-toolkit/dso-toolkit/issues/3150))

### Changed
* Form Group (Search Bar): Component uitvullen ([#3296](https://github.com/dso-toolkit/dso-toolkit/issues/3296))

### Deprecated
* Badge: Deprecate HTML/CSS implementatie ([#3313](https://github.com/dso-toolkit/dso-toolkit/issues/3313))
* Progress Indicator: Deprecate HTML/CSS implementatie ([#3321](https://github.com/dso-toolkit/dso-toolkit/issues/3321))

### Removed
* **BREAKING** Date Picker (Legacy): Remove ([#3262](https://github.com/dso-toolkit/dso-toolkit/issues/3262))
* **BREAKING** Icon: Remove HTML/CSS Implementatie ([#3260](https://github.com/dso-toolkit/dso-toolkit/issues/3260))

## 🍟 Release 80.0.0 - 2025-10-30

### Added
* **BREAKING** Document Component: `gereserveerd` en `vervallen` als XML ([#3254](https://github.com/dso-toolkit/dso-toolkit/issues/3254))

### Changed
* Alert: On Color varianten ([#3273](https://github.com/dso-toolkit/dso-toolkit/issues/3273))
* Icon: wijziging location-outline ([#3234](https://github.com/dso-toolkit/dso-toolkit/issues/3234))

### Deprecated
* Document List: Deprecate ([#3341](https://github.com/dso-toolkit/dso-toolkit/issues/3341))
* Card: Deprecate HTML/CSS implementatie ([#3307](https://github.com/dso-toolkit/dso-toolkit/issues/3307))

### Fixed
* Header: marges rond Uitloggen ongelijk ([#3357](https://github.com/dso-toolkit/dso-toolkit/issues/3357))
* Viewer Grid: Filter Panel blijft in DOM aanwezig ([#3345](https://github.com/dso-toolkit/dso-toolkit/issues/3345))
* Onboarding Tip: `:popover-open` selector wordt in oude browsers niet ondersteund ([#3375](https://github.com/dso-toolkit/dso-toolkit/issues/3375))
* Document Component: IMRO titels niet aanklikbaar en chevron van subparagrafen zijn zwart ([#3303](https://github.com/dso-toolkit/dso-toolkit/issues/3303))

## 🌯 Release 79.1.0 - 2025-10-13

### Added
* Icon Button: Nieuw component ([#2315](https://github.com/dso-toolkit/dso-toolkit/issues/2315))
* Tijdreis Banner: Nieuw component ([#3246](https://github.com/dso-toolkit/dso-toolkit/issues/3246))
* History Item: Nieuw component ([#3192](https://github.com/dso-toolkit/dso-toolkit/issues/3192))

### Fixed
* Legend Item: Styling symbols ([#3283](https://github.com/dso-toolkit/dso-toolkit/issues/3283))

## 🧚‍♀️ Release 79.0.1 - 2025-09-22

### Fixed
* Expandable: Genest in Accordion Section zorgt voor bubbling event ([#3358](https://github.com/dso-toolkit/dso-toolkit/issues/3358))

## 🧽 Release 79.0.0 - 2025-09-18

### Changed
* **BREAKING** Breadcrumbs: Breadcrumb met "s" ([#3210](https://github.com/dso-toolkit/dso-toolkit/issues/3210))
* Document Header: Varianten voor besluitversies ([#3193](https://github.com/dso-toolkit/dso-toolkit/issues/3193))
* Ozon Content: Lege bron zorgt voor lege bronvermelding bij Figuur ([#3253](https://github.com/dso-toolkit/dso-toolkit/issues/3253))
* Label: Border kleur van variant filter aanpassen ([#3290](https://github.com/dso-toolkit/dso-toolkit/issues/3290))
* Label: Renvooi varianten toevoegen (toegevoegd en verwijderd) ([#3272](https://github.com/dso-toolkit/dso-toolkit/issues/3272))

### Deprecated
* Label: Deprecate HTML/CSS implementatie ([#3317](https://github.com/dso-toolkit/dso-toolkit/issues/3317))

### Fixed
* Alert: binnen Gereserveerd en Vervallen Document Component mist blauwe achtergrond ([#3257](https://github.com/dso-toolkit/dso-toolkit/issues/3257))
* CSS Warning: "@charset" must be the first rule in the file [invalid-@charset] ([#3275](https://github.com/dso-toolkit/dso-toolkit/issues/3275))
* Header: Hamburger menu toegankelijkheid kapot voor Loket ([#3287](https://github.com/dso-toolkit/dso-toolkit/issues/3287))
* **BREAKING** Header: Verkeerde hoogte bij compacte weergave ([#3268](https://github.com/dso-toolkit/dso-toolkit/issues/3268))
* Header: Dropdown Menu met overflow menu items verschijnt niet ([#3351](https://github.com/dso-toolkit/dso-toolkit/issues/3351))

### Task
* Header: e2e-test herschrijven en uitbreiden t.b.v visueel regressie testen ([#2693](https://github.com/dso-toolkit/dso-toolkit/issues/2693))

## 🦕 Release 78.1.0 - 2025-08-19

### Added
* List: Ordered Action variant ([#3209](https://github.com/dso-toolkit/dso-toolkit/issues/3209))

### Deprecated
* Icon: Deprecate HTML/CSS Implementatie ([#3259](https://github.com/dso-toolkit/dso-toolkit/issues/3259))
* Date Picker (Legacy): Deprecate ([#3261](https://github.com/dso-toolkit/dso-toolkit/issues/3261))
* Accordion: Deprecate HTML/CSS implementatie ([#3266](https://github.com/dso-toolkit/dso-toolkit/issues/3266))

## 🍇 Release 78.0.0 - 2025-08-14

### Changed
* Alert: Icon moet 24x24px zijn ([#3211](https://github.com/dso-toolkit/dso-toolkit/issues/3211))

### Deprecated
* Selectable: Deprecate HTML/CSS implementatie ([#3203](https://github.com/dso-toolkit/dso-toolkit/issues/3203))
* Progress Bar: Deprecate ([#3264](https://github.com/dso-toolkit/dso-toolkit/issues/3264))

### Removed
* **BREAKING** Whitebox: Remove ([#3242](https://github.com/dso-toolkit/dso-toolkit/issues/3242))

### Task
* Build: Bundling Warning SOURCEMAP_BROKEN ([#3107](https://github.com/dso-toolkit/dso-toolkit/issues/3107))
* Accordion Section: Button in Section Handle kleurt grasgroen als Section open is ([#3221](https://github.com/dso-toolkit/dso-toolkit/issues/3221))
* Deploy: script blijft niet-bestaande branches verwijderen ([#3270](https://github.com/dso-toolkit/dso-toolkit/issues/3270))
* Card: Afbeelding in Storybook Docs wordt niet getoond ([#3285](https://github.com/dso-toolkit/dso-toolkit/issues/3285))
* Planning: Issue type van GitHub gebruiken ([#3294](https://github.com/dso-toolkit/dso-toolkit/issues/3294))
* Packages: Dependencies updates (Storybook 9, Cypress 14) ([#3157](https://github.com/dso-toolkit/dso-toolkit/issues/3157))

## ⛱️ Release 77.0.0 - 2025-07-28

### Added
* Button: Variant "Map" en nieuw component "Button Group" ([#3258](https://github.com/dso-toolkit/dso-toolkit/issues/3258))

### Changed
* **BREAKING** Dropdown Menu: Popperjs deprecated ([#2457](https://github.com/dso-toolkit/dso-toolkit/issues/2457))

### Removed
* **BREAKING** Pagination: Verwijderen HTML/CSS component ([#2868](https://github.com/dso-toolkit/dso-toolkit/issues/2868))

### Task
* Issue templates: Geen project-id ([#3147](https://github.com/dso-toolkit/dso-toolkit/issues/3147))

## 💷 Release 76.0.0 - 2025-07-15

### Changed
* List Button: Beter zichtbare hover state ([#3175](https://github.com/dso-toolkit/dso-toolkit/issues/3175))
* Legend Item: Uitbreiden met opties ([#3233](https://github.com/dso-toolkit/dso-toolkit/issues/3233))

### Deprecated
* Whitebox: Deprecate ([#3172](https://github.com/dso-toolkit/dso-toolkit/issues/3172))

### Removed
* **BREAKING** Document Component: Verwijder deprecated properties `label`, `nummer` en `opschrift` ([#3006](https://github.com/dso-toolkit/dso-toolkit/issues/3006))

### Task
* Build: Key aanpassen voor cache cypress baseline ([#3108](https://github.com/dso-toolkit/dso-toolkit/issues/3108))
* Build: skip e2e test na zetten van release tag ([#3239](https://github.com/dso-toolkit/dso-toolkit/issues/3239))
* **BREAKING** Packages: Angular updaten naar v20 ([#3207](https://github.com/dso-toolkit/dso-toolkit/issues/3207))

## 🔨 Release 75.1.0 - 2025-07-08

### Fixed
* Label: Filter variant border toont zwart ipv donkerblauw ([#3231](https://github.com/dso-toolkit/dso-toolkit/issues/3231))
* Header: Witruimte en grijze lijn tussen Inloggen en Help ontbreekt ([#3235](https://github.com/dso-toolkit/dso-toolkit/issues/3235))

### Added
* Icon: Hammer ([#3191](https://github.com/dso-toolkit/dso-toolkit/issues/3191))
* Ozon Content: Ondersteuning voor Subtitel ([#3027](https://github.com/dso-toolkit/dso-toolkit/issues/3027))

### Changed
* List Button: beter zichtbare focusstate ([#3094](https://github.com/dso-toolkit/dso-toolkit/issues/3094))

## 🗺️ Release 75.0.0 - 2025-07-01

### Changed
* **BREAKING** Legend Item: Aanpassingen ([#3185](https://github.com/dso-toolkit/dso-toolkit/issues/3185))
* Form Group: Animaties ([#3177](https://github.com/dso-toolkit/dso-toolkit/issues/3177))

### Task
* Website: Deep linking naar component werkt niet ([#3215](https://github.com/dso-toolkit/dso-toolkit/issues/3215))

## 💈 Release 74.0.0 - 2025-06-19

### Changed
* **BREAKING** Banner: Verwijderen Danger variant en toevoegen Succes variant ([#3187](https://github.com/dso-toolkit/dso-toolkit/issues/3187))
* **BREAKING** Modal: Closable ([#2743](https://github.com/dso-toolkit/dso-toolkit/issues/2743))
* **BREAKING** Badge: Verwijderen danger variant en kleuraanpassing info variant ([#3170](https://github.com/dso-toolkit/dso-toolkit/issues/3170))
* **BREAKING** Label: Verwijderen Danger variant en toevoegen Filter variant ([#3171](https://github.com/dso-toolkit/dso-toolkit/issues/3171))

### Removed
* **BREAKING** Viewer Grid: mode `vrk` verwijderen ([#3139](https://github.com/dso-toolkit/dso-toolkit/issues/3139))

### Docs
* Ozon Content: Documentatie mbt. vervormende afbeeldingen ([#3214](https://github.com/dso-toolkit/dso-toolkit/issues/3214))

### Fixed
* Alert: Icon bij de link heeft de verkeerde kleur in core variant ([#3168](https://github.com/dso-toolkit/dso-toolkit/issues/3168))

### Task
* Website: Aanpassing structuur van de opdeling van alle componenten ([#3072](https://github.com/dso-toolkit/dso-toolkit/issues/3072))

## 🛼 Release 73.3.0 - 2025-06-12

### Changed
* Onboarding Tip: Diverse verbeteringen ([#3138](https://github.com/dso-toolkit/dso-toolkit/issues/3138))

### Task
* Voorbeeldpagina's: activeer visueel regressietesten ([#3032](https://github.com/dso-toolkit/dso-toolkit/issues/3032))
* Storybook: `storiesOf()` naar CSF ([#2316](https://github.com/dso-toolkit/dso-toolkit/issues/2316))

## 🍗 Release 73.2.1 - 2025-06-06

### Fixed
* Angular: toolkit component-events worden dubbel uitgevoerd ([#3195](https://github.com/dso-toolkit/dso-toolkit/issues/3195))

## 🐻 Release 73.2.0 - 2025-06-04

### Added
* Document Card: Chevron wordt niet op de juiste plek weergegeven ([#3067](https://github.com/dso-toolkit/dso-toolkit/issues/3067))

### Fixed
* Viewer Grid: Banner valt over filter paneel ([#3182](https://github.com/dso-toolkit/dso-toolkit/issues/3182))

### Task
* Eslint: Implementeer eslint-plugin-import ([#3065](https://github.com/dso-toolkit/dso-toolkit/issues/3065))

### Deprecated
* Tooltip: Deprecate ([#3163](https://github.com/dso-toolkit/dso-toolkit/issues/3163))

## ☀️ Release 73.1.0 - 2025-05-26

### Added
* Plekinfo Card: Chevron wordt niet op de juiste plek weergegeven ([#3066](https://github.com/dso-toolkit/dso-toolkit/issues/3066))

### Fixed
* Map Controls: bij inzoomen heeft de knop kaartlagen geen accessible name meer ([#3130](https://github.com/dso-toolkit/dso-toolkit/issues/3130))
* Angular: toolkit component-events worden niet meer herkend ([#3049](https://github.com/dso-toolkit/dso-toolkit/issues/3049))

### Task
* Packages: Dependencies updates ([#3128](https://github.com/dso-toolkit/dso-toolkit/issues/3128))

## 🪜 Release 73.0.1 - 2025-05-16

### Fixed
* Viewer-grid: Het grid pakt volledige hoogte bij inladen ([#3152](https://github.com/dso-toolkit/dso-toolkit/issues/3152))

## 👛 Release 73.0.0 - 2025-05-15

### Fixed
* Autosuggest: memory leak (vervolg) ([#3106](https://github.com/dso-toolkit/dso-toolkit/issues/3106))

### Changed
* Searchbar: Uitlijnen dropdown met titel invulveld ([#3104](https://github.com/dso-toolkit/dso-toolkit/issues/3104))
* Autosuggest: Aanpassing top padding Suggestion Groups ([#3060](https://github.com/dso-toolkit/dso-toolkit/issues/3060))
* ListButton: indent en styling subcontent ([#3116](https://github.com/dso-toolkit/dso-toolkit/issues/3116))
* **BREAKING** Anchor: Anchor wordt Link component en krijgt 15% underline offset ([#3071](https://github.com/dso-toolkit/dso-toolkit/issues/3071))

### Task
* Prettier: gebruik prettier-config van `@infoprojects/prettier-config` ([#3127](https://github.com/dso-toolkit/dso-toolkit/issues/3127))
* Issue: Nieuwe issues koppelen aan project-id ([#3145](https://github.com/dso-toolkit/dso-toolkit/issues/3145))
* Angular Storybook: Component vervangen met decorators in stories ([#3125](https://github.com/dso-toolkit/dso-toolkit/issues/3125))

## 🏋🏼 Release 72.2.0 - 2025-05-08

### Docs
* Docs: Tabel responsive grid niet in lijn met breakpoints en viewports ([#3073](https://github.com/dso-toolkit/dso-toolkit/issues/3073))

### Added
* Viewer Grid: Top bar in het grid plaatsen ([#3103](https://github.com/dso-toolkit/dso-toolkit/issues/3103))
* Survey Rating: Vraagteken achter de vraag en role alert toevoegen ([#3046](https://github.com/dso-toolkit/dso-toolkit/issues/3046))

### Task
* Packages: Dependencies updates ([#3091](https://github.com/dso-toolkit/dso-toolkit/issues/3091))

## 🛹 Release 72.1.0 - 2025-05-06

### Added
* Onboarding Tip: Nieuw component ([#3069](https://github.com/dso-toolkit/dso-toolkit/issues/3069))

## 💎 Release 72.0.0 - 2025-05-01

### Task
* **BREAKING** React: Update peerDependencies naar 19, verwijder 17 ([#3077](https://github.com/dso-toolkit/dso-toolkit/issues/3077))

## 🎱 Release 71.0.0 - 2025-04-28

### Added
* Ozon Content: Compatible met Presenteren v8 ([#3089](https://github.com/dso-toolkit/dso-toolkit/issues/3089))
* Ozon Content: `<Illustratie>` attributen toepassen ([#3040](https://github.com/dso-toolkit/dso-toolkit/issues/3040))

### Changed
* Autosuggest: Aria-live van ul naar vaste div met .sr-only verplaatsen ([#3015](https://github.com/dso-toolkit/dso-toolkit/issues/3015))

### Fixed
* Logo: Ribbon uit positie wanneer logo-url aanwezig is en label-url afwezig is ([#3101](https://github.com/dso-toolkit/dso-toolkit/issues/3101))
* Viewer Grid: ScrollIntoView scrolled te ver door ([#3096](https://github.com/dso-toolkit/dso-toolkit/issues/3096))
* Angular: Karma testrunner error in @stencil/core/internal/client/index.js ([#3100](https://github.com/dso-toolkit/dso-toolkit/issues/3100))
* **BREAKING** Document Component: Kop werkt niet goed ([#3110](https://github.com/dso-toolkit/dso-toolkit/issues/3110))

## 🛩️ Release 70.1.0 - 2025-04-14

### Changed
* Accordion: Kleine visuele verbeteringen ([#3042](https://github.com/dso-toolkit/dso-toolkit/issues/3042))

### Fixed
* Button: Externe links in Highlight-box hebben herhalend icoon ([#3055](https://github.com/dso-toolkit/dso-toolkit/issues/3055))

### Docs
* Voorbeeldpagina: Highlight-box Banner aspect-ratio demo pagina missen iconen in buttons ([#3050](https://github.com/dso-toolkit/dso-toolkit/issues/3050))
* Website: Typescript update procedure ([#3031](https://github.com/dso-toolkit/dso-toolkit/issues/3031))

## 🧶 Release 70.0.1 - 2025-04-07

### Fixed
* Autosuggest: memory leak ([#3085](https://github.com/dso-toolkit/dso-toolkit/issues/3085))

## 📜 Release 70.0.0 - 2025-04-01

### Docs
* Voorbeeldpagina: Documentenlijst VDK ([#2715](https://github.com/dso-toolkit/dso-toolkit/issues/2715))

### Changed
* Verticaal Ritme: afstand boven en onder knoppenbalk naar 32px ([#3013](https://github.com/dso-toolkit/dso-toolkit/issues/3013))
* **BREAKING** Banner: Legacy selector `.banner` verwijderen ([#2930](https://github.com/dso-toolkit/dso-toolkit/issues/2930))

### Removed
* **BREAKING** Helpcentrum Panel: Remove ([#3068](https://github.com/dso-toolkit/dso-toolkit/issues/3068))
* **BREAKING** Tabs: Verwijder HTML/CSS implementatie ([#2833](https://github.com/dso-toolkit/dso-toolkit/issues/2833))

### Task
* **BREAKING** ESLint: diverse `@stencil-community` rules implementeren ([#2447](https://github.com/dso-toolkit/dso-toolkit/issues/2447))
* Packages: Dependencies updates ([#2977](https://github.com/dso-toolkit/dso-toolkit/issues/2977))
* Dropdown Menu: Flaky tests fix ([#3081](https://github.com/dso-toolkit/dso-toolkit/issues/3081))
* Action List: flaky screenshot test ([#2894](https://github.com/dso-toolkit/dso-toolkit/issues/2894))
* Document Component: flaky e2e tests verbeteren ([#2934](https://github.com/dso-toolkit/dso-toolkit/issues/2934))
* Ozon Content: onderzoek en fix flaky e2e test ([#2853](https://github.com/dso-toolkit/dso-toolkit/issues/2853))

## 🪼 Release 69.2.1 - 2025-03-21

### Fixed
* "@stencil/angular-output-target": downgrade naar versie 0.7.1 inclusief patch ([#3058](https://github.com/dso-toolkit/dso-toolkit/issues/3058))

## 🧳 Release 69.2.0 - 2025-03-17

### Added
* Accordion: Een Section `handleTitle` moet ook type `RenvooiValue[]` zijn ([#3029](https://github.com/dso-toolkit/dso-toolkit/issues/3029))
* Renvooi: Ondersteuning voor markeren ([#2948](https://github.com/dso-toolkit/dso-toolkit/issues/2948))

### Changed
* Verticaal Ritme: aanpassing ruimte tussen contactinformatie blokken ([#3012](https://github.com/dso-toolkit/dso-toolkit/issues/3012))

### Fixed
* Document Component: Links zijn niet groen ([#3038](https://github.com/dso-toolkit/dso-toolkit/issues/3038))
* Tooltip: Ruimte tussen tooltip-arrow en tooltip-inner ([#3005](https://github.com/dso-toolkit/dso-toolkit/issues/3005))
* Survey Rating: z-positionering en background-problemen ([#3045](https://github.com/dso-toolkit/dso-toolkit/issues/3045))

### Task
* Patronen: opruimen ([#2939](https://github.com/dso-toolkit/dso-toolkit/issues/2939))
* Icon: Visuele regressietest ([#2938](https://github.com/dso-toolkit/dso-toolkit/issues/2938))
* Voorbeeldpagina's: Voorzien van Header en Footer ([#2940](https://github.com/dso-toolkit/dso-toolkit/issues/2940))

## 🌻 Release 69.1.0 - 2025-03-06

### Added
* Ozon Content: Ondersteuning voor STOP element `<abbr>` ([#2860](https://github.com/dso-toolkit/dso-toolkit/issues/2860))
* Autosuggest: Suggestielijst groepering koppen ([#2981](https://github.com/dso-toolkit/dso-toolkit/issues/2981))

### Changed
* Pagination: maak totalPages optioneel ([#2875](https://github.com/dso-toolkit/dso-toolkit/issues/2875))

### Fixed
* Autosuggest: TypeError reading `$instanceValues$` bij unmounten ([#3007](https://github.com/dso-toolkit/dso-toolkit/issues/3007))

## 💞 Release 69.0.0 - 2025-03-03

### Deprecated
* Pagination: Deprecate HTML CSS component ([#2867](https://github.com/dso-toolkit/dso-toolkit/issues/2867))

### Changed
* **BREAKING** Annotation & Renvooi: Presenteren van renvooi items als komma gescheiden lijst verplaatsen ([#2975](https://github.com/dso-toolkit/dso-toolkit/issues/2975))

## 🪗 Release 68.5.0 - 2025-02-25

### Added
* Document Component: `<Kop>` ([#2974](https://github.com/dso-toolkit/dso-toolkit/issues/2974))
* Accordion: Slide Toggle toevoegen aan sectie ([#2936](https://github.com/dso-toolkit/dso-toolkit/issues/2936))

### Changed
* Accordion: Status zonder underline tonen ([#2995](https://github.com/dso-toolkit/dso-toolkit/issues/2995))

### Fixed
* Verticaal Ritme: List Buttons staan tegen elkaar aan geplakt ([#3008](https://github.com/dso-toolkit/dso-toolkit/issues/3008))
* Accordion: Default variant tussenruimte secties is niet consistent ([#3009](https://github.com/dso-toolkit/dso-toolkit/issues/3009))

### Task
* Accordion: Verbeter het etaleren van de `Nested` Accordion ([#2991](https://github.com/dso-toolkit/dso-toolkit/issues/2991))

## 🐇 Release 68.4.0 - 2025-02-17

### Changed
* Slide Toggle: Uitlijning klopt niet met titel in Annotation component ([#2946](https://github.com/dso-toolkit/dso-toolkit/issues/2946))

### Added
* Survey Rating: Nieuw component ([#2603](https://github.com/dso-toolkit/dso-toolkit/issues/2603))

### Changed
* Slide Toggle: Uitlijning klopt niet met titel in Annotation component ([#2946](https://github.com/dso-toolkit/dso-toolkit/issues/2946))

## 🎶 Release 68.3.0 - 2025-02-13

### Added
* Panel: Optie "emphasized" ([#2978](https://github.com/dso-toolkit/dso-toolkit/issues/2978))

### Changed
* Document Component: Tooltip bij Ontwerp wijzigen ([#2929](https://github.com/dso-toolkit/dso-toolkit/issues/2929))
* Ozon Content: Selectie kopieren naar klembord zonder sr-only teksten ([#2926](https://github.com/dso-toolkit/dso-toolkit/issues/2926))

### Fixed
* Tooltip: Exceptie bij unmounten ([#2997](https://github.com/dso-toolkit/dso-toolkit/issues/2997))
* Verticaal Ritme: Marge ontbreekt bij meerdere Contact Information ([#2999](https://github.com/dso-toolkit/dso-toolkit/issues/2999))
* Verticaal Ritme: Geen ruimte meer na App Heading ([#2989](https://github.com/dso-toolkit/dso-toolkit/issues/2989))
* Accordion: Styling van React implementatie niet gelijk aan Core en HTML/CSS componenten ([#2957](https://github.com/dso-toolkit/dso-toolkit/issues/2957))

### Task
* Packages: Dependencies updates ([#2951](https://github.com/dso-toolkit/dso-toolkit/issues/2951))

## 🛢️ Release 68.2.0 - 2025-02-04

### Added
* Viewer Grid: Extra filterpaneel ([#2696](https://github.com/dso-toolkit/dso-toolkit/issues/2696))
* Icon: Bell en To-do-List toevoegen ([#2673](https://github.com/dso-toolkit/dso-toolkit/issues/2673))

### Fixed
* Modal: Angular modal toont geen sluitkruisje in storybook ([#2961](https://github.com/dso-toolkit/dso-toolkit/issues/2961))

### Task
* Autosuggest: incorrecte matchImageSnapshot in baseline ([#2984](https://github.com/dso-toolkit/dso-toolkit/issues/2984))

## ☎️ Release 68.1.0 - 2025-02-03

### Added
* Contactinformatie: Nieuw component ([#2142](https://github.com/dso-toolkit/dso-toolkit/issues/2142))

### Changed
* Fundament: Systeem voor verticaal ritme ([#2217](https://github.com/dso-toolkit/dso-toolkit/issues/2217))

### Task
* Build: Secrets voor storage account name vervangen met repository variable ([#2892](https://github.com/dso-toolkit/dso-toolkit/issues/2892))

## 🗜️ Release 68.0.1 - 2025-01-23

### Fixed
* Annotation (Activiteit): Lange tekst component drukt Slide Toggle weg ([#2925](https://github.com/dso-toolkit/dso-toolkit/issues/2925))
* Tooltip: niet getoonde inhoud neemt ruimte in ([#2968](https://github.com/dso-toolkit/dso-toolkit/issues/2968))

## ⚖️ Release 68.0.0 - 2025-01-20

### Added
* Icon: Mail ([#2918](https://github.com/dso-toolkit/dso-toolkit/issues/2918))
* Alert: Nieuwe optie "closable" ([#2745](https://github.com/dso-toolkit/dso-toolkit/issues/2745))

### Fixed
* **BREAKING** List Button: Het wijzigen van het aantal met plus/min knoppen is ontoegankelijk ([#2555](https://github.com/dso-toolkit/dso-toolkit/issues/2555))

## 👕 Release 67.3.2 - 2025-01-16

### Docs
* Docs: Handvat voor refinement estimates publiceren ([#2893](https://github.com/dso-toolkit/dso-toolkit/issues/2893))

### Task
* Packages: Dependencies updates ([#2921](https://github.com/dso-toolkit/dso-toolkit/issues/2921))

## 🏓 Release 67.3.1 - 2025-01-13

### Fixed
* Icon Mixins: Spritesheet di.svg niet beschikbaar in dso-toolkit package ([#2955](https://github.com/dso-toolkit/dso-toolkit/issues/2955))

## 🛝 Release 67.3.0 - 2025-01-13

### Fixed
* Autosuggest: toont soms ten onrechte een schaduwrandje en scrollbar ([#2879](https://github.com/dso-toolkit/dso-toolkit/issues/2879))
* Autosuggest: niet gevonden melding bevat ongecodeerd HTML Entities ([#2932](https://github.com/dso-toolkit/dso-toolkit/issues/2932))

### Changed
* Icon Mixins: Icon Mixins: Spritesheet dso-icons.svg opknippen ([#2844](https://github.com/dso-toolkit/dso-toolkit/issues/2844))
* Annotation: Dubbele punt verwijderen bij lege waarde ([#2917](https://github.com/dso-toolkit/dso-toolkit/issues/2917))
* Accordion: background en text-decoration verschillen van Plekinfo Card ([#2927](https://github.com/dso-toolkit/dso-toolkit/issues/2927))

### Task
* Packages: Dependencies updates ([#2904](https://github.com/dso-toolkit/dso-toolkit/issues/2904))
* Policy: Definition of Ready en Definition of Done ([#2914](https://github.com/dso-toolkit/dso-toolkit/issues/2914))

### Docs
* Website: Release procedure voor maintainers beschrijven ([#2876](https://github.com/dso-toolkit/dso-toolkit/issues/2876))

## 👹 Release 67.2.0 - 2024-12-19

### Changed
* Header: ShadowRoot ([#2365](https://github.com/dso-toolkit/dso-toolkit/issues/2365))
* Banner: No dependency on grid system ([#2303](https://github.com/dso-toolkit/dso-toolkit/issues/2303))

### Fixed
* Accordion: nog steeds rare klapper bij sluiten van een sectie ([#2643](https://github.com/dso-toolkit/dso-toolkit/issues/2643))

### Task
* Responsive-element: e2e test schrijven ([#2692](https://github.com/dso-toolkit/dso-toolkit/issues/2692))
* Card: Internalize webcomponent styling ([#2828](https://github.com/dso-toolkit/dso-toolkit/issues/2828))

## 📜 Release 67.1.0 - 2024-12-06

### Fixed
* Accordion: Html-css compact black broken ([#2901](https://github.com/dso-toolkit/dso-toolkit/issues/2901))
* Document Component: Accessible name voor tonen/verbergen kenmerken zijn onjuist ([#2912](https://github.com/dso-toolkit/dso-toolkit/issues/2912))

### Added
* Document Card: Aanvullende functionaliteit ([#2835](https://github.com/dso-toolkit/dso-toolkit/issues/2835))
* Document Component: Wijzigactie voor kenmerkenpaneel ([#2905](https://github.com/dso-toolkit/dso-toolkit/issues/2905))
* Document Component: type "inhoudsopgave" ([#2271](https://github.com/dso-toolkit/dso-toolkit/issues/2271))
* Accordion: Ondersteuning voor renvooi en wijzigactie ([#2857](https://github.com/dso-toolkit/dso-toolkit/issues/2857))

## ✍️ Release 67.0.0 - 2024-11-25

### Removed
* **BREAKING** Input Number, List Button: Verwijder HTML/CSS componenten ([#2708](https://github.com/dso-toolkit/dso-toolkit/issues/2708))

### Fixed
* Map Controls: Info no background color ([#2829](https://github.com/dso-toolkit/dso-toolkit/issues/2829))
* Styling: styling via attributen (React bindings) ([#2898](https://github.com/dso-toolkit/dso-toolkit/issues/2898))

### Task
* Packages: Dependencies updates ([#2863](https://github.com/dso-toolkit/dso-toolkit/issues/2863))
* Build: Output CSS linten ([#2742](https://github.com/dso-toolkit/dso-toolkit/issues/2742))
* Build: CHANGELOG.md notatie herzien ([#2761](https://github.com/dso-toolkit/dso-toolkit/issues/2761))

### Changed
* **BREAKING** Modal: herevalueer gebruik reserved name `role` als property ([#2799](https://github.com/dso-toolkit/dso-toolkit/issues/2799))

## 🐏 Release 66.3.0 - 2024-11-18

### Added
* Skiplink: New component ([#2746](https://github.com/dso-toolkit/dso-toolkit/issues/2746))

### Fixed
* I18n: Werkt niet in Angular app ([#2880](https://github.com/dso-toolkit/dso-toolkit/issues/2880))

### Docs
* I18n: Documentatie i18n voor maintainers corrigeren ([#2874](https://github.com/dso-toolkit/dso-toolkit/issues/2874))

## ↩️ Release 65.1.1 - 2024-11-14

### Removed
* Document Component: Revert "Asynchroon inladen afbeeldingen zorgt voor instabiele scrollTo() bij afnemer" ([#2883](https://github.com/dso-toolkit/dso-toolkit/issues/2883))

## 🪔 Release 66.2.0 - 2024-11-11

### Added
* Web Components: Ondersteuning voor meertaligheid ([#2830](https://github.com/dso-toolkit/dso-toolkit/issues/2830))
* Plekinfo Card: Aanvullende functionaliteit ([#2834](https://github.com/dso-toolkit/dso-toolkit/issues/2834))

### Changed
* Pagination: Make html css version equal to core version ([#2812](https://github.com/dso-toolkit/dso-toolkit/issues/2812))

### Fixed
* Webfont Asap: Strikethrough in Firefox ([#2424](https://github.com/dso-toolkit/dso-toolkit/issues/2424))
* Dropdown Menu: Button icon hover color ([#2851](https://github.com/dso-toolkit/dso-toolkit/issues/2851))

### Tasks
* Packages: Dependencies updates ([#2841](https://github.com/dso-toolkit/dso-toolkit/issues/2841))
* Website: Couldn't find story matching 'annotation--default' ([#2776](https://github.com/dso-toolkit/dso-toolkit/issues/2776))

## 🆓 Release 65.1.0 - 2024-11-08

### Added
* Document Component: Renvooiweergave kenmerken paneel ([#2836](https://github.com/dso-toolkit/dso-toolkit/issues/2836))

## 🍫 Release 66.1.0 - 2024-10-28

### Fixed
* Card: Block-end spacing too small ([#2818](https://github.com/dso-toolkit/dso-toolkit/issues/2818))

### Tasks
* Packages: Dependencies updates ([#2821](https://github.com/dso-toolkit/dso-toolkit/issues/2821))
* Build: Bij releasen ook dso-toolkit dependencies versioneren ([#2768](https://github.com/dso-toolkit/dso-toolkit/issues/2768))
* Ozon Content: flaky e2e test ([#2789](https://github.com/dso-toolkit/dso-toolkit/issues/2789))

## 🍆 Release 66.0.0 - 2024-10-14

### Added
* **BREAKING** Card: Opsplitsen naar Card, Plekinfo Card en Document Card ([#2797](https://github.com/dso-toolkit/dso-toolkit/issues/2797))

### Docs
* Voorbeeldpagina: Mijn overzicht bijwerken ([#2785](https://github.com/dso-toolkit/dso-toolkit/issues/2785))

### Fixed
* Ozon Content: Een Figuur zonder Titel of alt kan niet worden ingezoomd ([#2808](https://github.com/dso-toolkit/dso-toolkit/issues/2808))

## 🛣️ Release 65.0.2 - 2024-10-04

### Fixed
* Map Controls: Button styling broken ([#2794](https://github.com/dso-toolkit/dso-toolkit/issues/2794))

### Tasks
* Packages: Dependencies updates ([#2791](https://github.com/dso-toolkit/dso-toolkit/issues/2791))

## 🫔 Release 65.0.1 - 2024-10-02

### Fixed
* Tabs: Tab met Button op smalle viewport is niet volledige breedte ([#2820](https://github.com/dso-toolkit/dso-toolkit/issues/2820))
* Viewer Grid: Button styling broken ([#2822](https://github.com/dso-toolkit/dso-toolkit/issues/2822))

## 🤖 Release 65.0.0 - 2024-09-30

Zie de blogpost op https://www.dso-toolkit.nl voor meer informatie over de breaking changes in deze release.

### Added
* **BREAKING** Pagination: Navigatie element toevoegen ([#2758](https://github.com/dso-toolkit/dso-toolkit/issues/2758))
* Tabs: Web Component implementatie ([#2236](https://github.com/dso-toolkit/dso-toolkit/issues/2236))
* Project Item: Nieuw component ([#2779](https://github.com/dso-toolkit/dso-toolkit/issues/2779))

### Changed
* Document Component: Panel heading wordt "Kenmerken en kaart" ([#2798](https://github.com/dso-toolkit/dso-toolkit/issues/2798))

### Fixed
* Mark Bar: Pointer on empty field button ([#2806](https://github.com/dso-toolkit/dso-toolkit/issues/2806))
* Autosuggest: Onzichtbare suggestielijst blokkeert onderliggende elementen ([#2801](https://github.com/dso-toolkit/dso-toolkit/issues/2801))

### Docs
* Button Row: No block margin ([#2800](https://github.com/dso-toolkit/dso-toolkit/issues/2800))

### Tasks
* Sass: Deprecation warning mixed declarations ([#2724](https://github.com/dso-toolkit/dso-toolkit/issues/2724))
* Packages: Dependencies updates ([#2783](https://github.com/dso-toolkit/dso-toolkit/issues/2783))
* Build: AXE verwerken in buildstraat voor toegankelijkheid componenten ([#1988](https://github.com/dso-toolkit/dso-toolkit/issues/1988))

## 🍄 Release 64.0.0 - 2024-09-02

Zie de blogpost op https://www.dso-toolkit.nl voor meer informatie over de breaking changes in deze release.

### Added
* Paragraph: Nieuwe variant disclaimer ([#2762](https://github.com/dso-toolkit/dso-toolkit/issues/2762))

### Changed
* **BREAKING:** Accordion: Badge vervangen met Label ([#2774](https://github.com/dso-toolkit/dso-toolkit/issues/2774))

### Fixed
* Autosuggest: Fix text align ([#2753](https://github.com/dso-toolkit/dso-toolkit/issues/2753))
* List Button: Border color not as per design ([#2778](https://github.com/dso-toolkit/dso-toolkit/issues/2778))
* Form: Separation between fieldsets ([#2786](https://github.com/dso-toolkit/dso-toolkit/issues/2786))

### Tasks
* Panel: flaky e2e test matchImageSnapshot ([#2748](https://github.com/dso-toolkit/dso-toolkit/issues/2748))
* Packages: Dependencies updates ([#2749](https://github.com/dso-toolkit/dso-toolkit/issues/2749))
* Packages: `iframe-resizer` new version 5 ([#2677](https://github.com/dso-toolkit/dso-toolkit/issues/2677))

## 🎸 Release 63.0.0 - 2024-08-20

Zie de blogpost op https://www.dso-toolkit.nl voor meer informatie over de breaking changes in deze release.

### Added
* Build: Artifact integrity ([#2688](https://github.com/dso-toolkit/dso-toolkit/issues/2688))
* Document Component: Asynchroon inladen afbeeldingen zorgt voor instabiele scrollTo() bij afnemer ([#2701](https://github.com/dso-toolkit/dso-toolkit/issues/2701))

### Changed
* **BREAKING:** Form And Form Group Radios: Update markup ([#2741](https://github.com/dso-toolkit/dso-toolkit/issues/2741))
* Document Component: Panel implementeren ([#2765](https://github.com/dso-toolkit/dso-toolkit/issues/2765))
* Files: Change focus state ([#2757](https://github.com/dso-toolkit/dso-toolkit/issues/2757))

### Deprecated
* Input Number: Deprecate component ([#2519](https://github.com/dso-toolkit/dso-toolkit/issues/2519))

### Removed
* **BREAKING** Panel: HTML/CSS implementatie verwijderen ([#1464](https://github.com/dso-toolkit/dso-toolkit/issues/1464))

### Tasks
* Packages: Dependencies updates ([#2718](https://github.com/dso-toolkit/dso-toolkit/issues/2718))
* Packages: `ESLint` updaten naar v9 ([#2631](https://github.com/dso-toolkit/dso-toolkit/issues/2631))

## 🐘 Release 62.30.1 - 2024-07-29

### Fixed
* Dropdown Menu: Safari crasht bij navigatie vanuit compacte Header ([#2735](https://github.com/dso-toolkit/dso-toolkit/issues/2735))

## ⚜️ Release 62.30.0 - 2024-07-26

**Vanaf deze release is de datumnotatie in ISO 8601 formaat YYYY-MM-DD**

### Fixed
* Logo: Remove aria label ([#2726](https://github.com/dso-toolkit/dso-toolkit/issues/2726))

### Added
* Panel: New component ([#2711](https://github.com/dso-toolkit/dso-toolkit/issues/2711))
* Autosuggest: scrollable suggestielijst ([#2638](https://github.com/dso-toolkit/dso-toolkit/issues/2638))

### Tasks
* Build: Release automatisering ([#1337](https://github.com/dso-toolkit/dso-toolkit/issues/1337))

## 🥌 Release 62.29.0 - 17-07-2024

### Changed
* Button Secondary: Hover and active state ([#2699](https://github.com/dso-toolkit/dso-toolkit/issues/2699))

### Tasks
* Build: GitHub releases aansluiten ([#2589](https://github.com/dso-toolkit/dso-toolkit/issues/2589))

## 🧃 Release 62.28.0 - 15-07-2024

### Added
* Annotation Component: Doorontwikkeling ([#2691](https://github.com/dso-toolkit/dso-toolkit/issues/2691))

### Fixed
* Form Buttons: Button stretches within container ([#2721](https://github.com/dso-toolkit/dso-toolkit/issues/2721))
* Rich Content: Nested list remove block end margin ([#2709](https://github.com/dso-toolkit/dso-toolkit/issues/2709))

### Tasks
* Packages: Dependencies updates ([#2686](https://github.com/dso-toolkit/dso-toolkit/issues/2686))

## 🔖 Release 62.27.0 - 09-07-2024

### Added
* Accordion: Badge toevoegen ([#2657](https://github.com/dso-toolkit/dso-toolkit/issues/2657))
* Alert: variant `compact` ([#2690](https://github.com/dso-toolkit/dso-toolkit/issues/2690))

### Docs
* Docusaurus: voorbeeldpagina's worden niet gevonden na volgen link `Open in Storybook` ([#2654](https://github.com/dso-toolkit/dso-toolkit/issues/2654))

### Tasks
* Build: Flaky tests HighlightBox, Tooltip en DatePickerLegacy ([#2256](https://github.com/dso-toolkit/dso-toolkit/issues/2256))

### Changed
* Stylelint: Hele repository linten ([#2714](https://github.com/dso-toolkit/dso-toolkit/issues/2714))

## 🧲 Release 62.26.0 - 25-06-2024

### Added
* Advanced Select: Geselecteerd item prefixen met symbool van de groep ([#2620](https://github.com/dso-toolkit/dso-toolkit/issues/2620))

### Changed
* CSS: Physical to logical properties ([#2366](https://github.com/dso-toolkit/dso-toolkit/issues/2366))

### Docs
* Logo: waar hoor ik thuis? ([#2678](https://github.com/dso-toolkit/dso-toolkit/issues/2678))

### Tasks
* Packages: Dependencies updates ([#2675](https://github.com/dso-toolkit/dso-toolkit/issues/2675))
* Packages: angular updaten naar v18 ([#2676](https://github.com/dso-toolkit/dso-toolkit/issues/2676))

## ⛵️ 62.25.0 - 14-06-2024

### Added
* Autosuggest: Markeren van zoekresultaten onderdeel van API maken ([#2660](https://github.com/dso-toolkit/dso-toolkit/issues/2660))

### Tasks
* Build: Visueel regressietesten ([#2588](https://github.com/dso-toolkit/dso-toolkit/issues/2588))

## 🏮 62.24.0 - 06-06-2024

### Tasks
* Platform: Hosting en domeinnaam verhuizen ([#2604](https://github.com/dso-toolkit/dso-toolkit/issues/2604))

### Added
* Annotation: Nieuw component ([#2665](https://github.com/dso-toolkit/dso-toolkit/issues/2665))

## 🦐 62.23.0 - 29-05-2024

### Fixed
* Tooltip: Long words overflow box ([#2658](https://github.com/dso-toolkit/dso-toolkit/issues/2658))

### Tasks
* Packages: Dependencies updates ([#2651](https://github.com/dso-toolkit/dso-toolkit/issues/2651))

## 🐸 62.22.0 - 15-05-2024

### Added
* Logo: Aparte link voor applicatienaam ([#2498](https://github.com/dso-toolkit/dso-toolkit/issues/2498))

### Fixed
* Form: Fix error messages ([#2141](https://github.com/dso-toolkit/dso-toolkit/issues/2141))

### Changed
* Form Group: Errormessage error icon ([#2640](https://github.com/dso-toolkit/dso-toolkit/issues/2640))
* Form Group Files: Remove parts if no files ([#2650](https://github.com/dso-toolkit/dso-toolkit/issues/2650))

### Docs
* Card: Slide Toggle toevoegen ([#2516](https://github.com/dso-toolkit/dso-toolkit/issues/2516))

### Tasks
* Packages: Dependencies updates ([#2648](https://github.com/dso-toolkit/dso-toolkit/issues/2648))
* Packages: `http-proxy-middleware` updaten naar ^3.0.0 ([#2612](https://github.com/dso-toolkit/dso-toolkit/issues/2612))
* Packages: gulp updaten naar ^5.0.0 ([#2613](https://github.com/dso-toolkit/dso-toolkit/issues/2613))

## ♠️ 62.21.0 - 29-04-2024

### Added
* Form Group Files: Ondersteuning voor een spinner (progress indicator) tijdens upload van bestand ([#2616](https://github.com/dso-toolkit/dso-toolkit/issues/2616))

### Docs
* Example Pages: Update steps markup ([#2282](https://github.com/dso-toolkit/dso-toolkit/issues/2282))

## 🩹 62.20.1 - 26-04-2024

### Fixed
* Form Group Files: Label-container wordt bij document upload niet getoond ([#2642](https://github.com/dso-toolkit/dso-toolkit/issues/2642))

## 🪜 62.20.0 - 24-04-2024

### Added
* Legend Item: Nieuw component ([#2515](https://github.com/dso-toolkit/dso-toolkit/issues/2515))
* Ozon Content: Renvooiweergave voor wijzigingen op Lijsten ([#2629](https://github.com/dso-toolkit/dso-toolkit/issues/2629))

### Changed
* Form Group Files: Remove parts if no files ([#2627](https://github.com/dso-toolkit/dso-toolkit/issues/2627))

### Fixed
* Banner: Background image position incorrect ([#2635](https://github.com/dso-toolkit/dso-toolkit/issues/2635))
* Ozon Content: Toegevoegde teksten zorgen ervoor dat anchors niet meer identificeerbaar zijn ([#2582](https://github.com/dso-toolkit/dso-toolkit/issues/2582))

### Tasks
* Packages: Dependencies updates ([#2617](https://github.com/dso-toolkit/dso-toolkit/issues/2617))

## 🪖 62.19.0 - 15-04-2024

### Added
* Viewer Grid: MainPanel kunnen verbergen zonder geopend document ([#2592](https://github.com/dso-toolkit/dso-toolkit/issues/2592))
* Autosuggest: Multi row variant ([#2557](https://github.com/dso-toolkit/dso-toolkit/issues/2557))

### Fixed
* Form Group: Rich content overflow ([#2600](https://github.com/dso-toolkit/dso-toolkit/issues/2600))
* Alert: Achtergrondkleur wordt op verkeerde niveau gezet ([#2614](https://github.com/dso-toolkit/dso-toolkit/issues/2614))
* Document Component: Titel knop mist aria-expanded en sluit voor titel tekst ([#2480](https://github.com/dso-toolkit/dso-toolkit/issues/2480))
* Document Component: Ondersteuning lijstnummers IMRO documenten ([#2500](https://github.com/dso-toolkit/dso-toolkit/issues/2500))
* Document List: Add aria-expanded to dropdown menu example button ([#2561](https://github.com/dso-toolkit/dso-toolkit/issues/2561))
* Modal: Vanishes below 768px viewport ([#2610](https://github.com/dso-toolkit/dso-toolkit/issues/2610))

### Tasks
* Packages: Dependencies updates ([#2483](https://github.com/dso-toolkit/dso-toolkit/issues/2483))

## 🔞 62.18.0 - 05-04-2024

### Added
* Ozon Content: Ondersteuning voor `<Inhoud wijzigactie="voegtoe|verwijder">` ([#2528](https://github.com/dso-toolkit/dso-toolkit/issues/2528))
* Ozon Content: Afbeeldingen in renvooi kunnen weergeven ([#2433](https://github.com/dso-toolkit/dso-toolkit/issues/2433))
* Ozon Content: Tabel toevoegingen STOP implementeren in Ozon documentweergave ([#2423](https://github.com/dso-toolkit/dso-toolkit/issues/2423))

### Fixed
* Accordion: Rare klapper bij sluiten van een sectie ([#2524](https://github.com/dso-toolkit/dso-toolkit/issues/2524))
* Selectable: Focus outline to include input ([#2598](https://github.com/dso-toolkit/dso-toolkit/issues/2598))

### Changed
* Viewer Grid: Align sizing buttons to bottom ([#2552](https://github.com/dso-toolkit/dso-toolkit/issues/2552))

## 📈 62.17.0 - 26-03-2024

### Added
* Advanced Select: Placeholder optie toegevoegd ([#2587](https://github.com/dso-toolkit/dso-toolkit/issues/2587))

### Fixed
* Accordion: Remove duplicate colon ([#2576](https://github.com/dso-toolkit/dso-toolkit/issues/2576))
* Banner: Fix background color ([#2586](https://github.com/dso-toolkit/dso-toolkit/issues/2586))
* CSS: Remove host context ([#2530](https://github.com/dso-toolkit/dso-toolkit/issues/2530))

### Changed
* Highlight Box: Separate variants ([#2533](https://github.com/dso-toolkit/dso-toolkit/issues/2533))

### Docs
* Docusaurus: Componenten preview op dso-toolkit.nl wordt afgekapt ([#2458](https://github.com/dso-toolkit/dso-toolkit/issues/2458))

### Tasks
* Platform: Code generator ([#2566](https://github.com/dso-toolkit/dso-toolkit/issues/2566))

## 🎏 62.16.0 - 18-03-2024

### Fixed
* Dropdown Menu: Werkt niet in ShadowRoot ([#2585](https://github.com/dso-toolkit/dso-toolkit/issues/2585))

### Tasks
* Build: GitHub Actions pipeline ([#2568](https://github.com/dso-toolkit/dso-toolkit/issues/2568))

## 🦩 62.15.0 - 12-03-2024

### Added
* Icon: Spinner toevoegen ([#2573](https://github.com/dso-toolkit/dso-toolkit/issues/2573))
* List "Image List": Option spaced ([#2574](https://github.com/dso-toolkit/dso-toolkit/issues/2574))

## 🦷 62.11.1 - 06-03-2024

### Fixed
* Dropdown Menu: Oneindige loop ([#2571](https://github.com/dso-toolkit/dso-toolkit/issues/2571))

## 🦜 62.14.0 - 04-03-2024

### Added
* Input Range: Nieuw component ([#2514](https://github.com/dso-toolkit/dso-toolkit/issues/2514))

### Fixed
* Map Layers: Scroll overlay stacking ([#2526](https://github.com/dso-toolkit/dso-toolkit/issues/2526))
* Document Component: Scrollen in tabel na vergroten werkt niet meer ([#2486](https://github.com/dso-toolkit/dso-toolkit/issues/2486))
* Styling: Version number in dso.css `undefined` ([#2520](https://github.com/dso-toolkit/dso-toolkit/issues/2520))
* Pagination: Long numbers overlap ([#2541](https://github.com/dso-toolkit/dso-toolkit/issues/2541))
* Toggletip: Wordt niet getoond bij position: bottom ([#2477](https://github.com/dso-toolkit/dso-toolkit/issues/2477))

### Docs
* Card: Link selecteren met href werkt niet ([#2506](https://github.com/dso-toolkit/dso-toolkit/issues/2506))

## 📅 62.13.0 + 29-02-2024

### Added
* Advanced Select: Nieuw Component ([#2525](https://github.com/dso-toolkit/dso-toolkit/issues/2525))

### Changed
* Document Header: aanpassen met Advanced Select ipv. huidige implementatie van statusContentOpen ([#2529](https://github.com/dso-toolkit/dso-toolkit/issues/2529))

## 🦌 62.12.1 - 28-02-2024

### Fixed
* Modal: Bij sluiten van modal wordt focus niet teruggezet ([#2560](https://github.com/dso-toolkit/dso-toolkit/issues/2560))

## ⛷️ 62.12.0 - 15-02-2024

### Added
* Form: File add download button ([#2531](https://github.com/dso-toolkit/dso-toolkit/issues/2531))
* Form: File responsive behavior ([#2532](https://github.com/dso-toolkit/dso-toolkit/issues/2532))
* Card: Externe link ondersteunen ([#2505](https://github.com/dso-toolkit/dso-toolkit/issues/2505))

### Fixed
* List Button: Cursor pointer ([#2504](https://github.com/dso-toolkit/dso-toolkit/issues/2504))
* Card: Anchor chevron visited color ([#2510](https://github.com/dso-toolkit/dso-toolkit/issues/2510))
* Action List: Rich content align ([#2544](https://github.com/dso-toolkit/dso-toolkit/issues/2544))

### Changed
* Banner: Responsive behavior ([#2414](https://github.com/dso-toolkit/dso-toolkit/issues/2414))
* Form: Remove icon replace times by trash ([#2527](https://github.com/dso-toolkit/dso-toolkit/issues/2527))

## 🌉 62.11.0 - 07-02-2024

### Added
* Form: Explanation required field ([#2453](https://github.com/dso-toolkit/dso-toolkit/issues/2453))

### Changed
* Accessibility: Links en iconen op achtergrondkleur altijd zwart ([#2154](https://github.com/dso-toolkit/dso-toolkit/issues/2154))
* Modal: Fade in animatietijd naar 200ms ([#2463](https://github.com/dso-toolkit/dso-toolkit/issues/2463))
* Form Buttons: Responsive behavior ([#2464](https://github.com/dso-toolkit/dso-toolkit/issues/2464))
* Form: Vervang asterisk ([#2509](https://github.com/dso-toolkit/dso-toolkit/issues/2509))

### Fixed
* Dropdown Menu: focus trap hamburger menu ([#2392](https://github.com/dso-toolkit/dso-toolkit/issues/2392))
* Webfont Asap: Semibold displays as bold ([#2437](https://github.com/dso-toolkit/dso-toolkit/issues/2437))

### Docs
* Table Component: Sort ascending/descending ([#2436](https://github.com/dso-toolkit/dso-toolkit/issues/2436))

## 🪨 62.10.0 - 21-01-2024

### Added
* Date Picker: onDsoBlur uitbreiden met Validity object ([#2502](https://github.com/dso-toolkit/dso-toolkit/issues/2502))

### Fixed
* List Button: Trefwoorden worden niet voorgelezen als onderdeel van het resultaat/werkzaamheid ([#2294](https://github.com/dso-toolkit/dso-toolkit/issues/2294))
* Modal: showModal() alleen aanroepen als dialog.isConnected ([#2512](https://github.com/dso-toolkit/dso-toolkit/issues/2512))

## 🚙 62.9.0

### Fixed
* Expandable: Overflow stays hidden when fully expanded ([#2471](https://github.com/dso-toolkit/dso-toolkit/issues/2471))
* Logo: Fix contrast in ribbon and enable accessibility test ([#2384](https://github.com/dso-toolkit/dso-toolkit/issues/2384))
* Logo: Responsiveness stuk ([#2489](https://github.com/dso-toolkit/dso-toolkit/issues/2489))

### Docs
* Web Components: Extra interfaces meedocumenteren in readme.md ([#2381](https://github.com/dso-toolkit/dso-toolkit/issues/2381))

## 🎆 62.8.0 - 30-12-2023

### Tasks
* Build: Stylelint 16 ([#2123](https://github.com/dso-toolkit/dso-toolkit/issues/2123))
* Build: GitHub releases automatiseren ([#1960](https://github.com/dso-toolkit/dso-toolkit/issues/1960))

## 🎅 62.7.0 - 27-12-2023

### Added
* Context: elementen links uitlijnen ([#2400](https://github.com/dso-toolkit/dso-toolkit/issues/2400))
* Mark Bar: Placeholder, `.dsoFocus()`, Enter emits `dsoNext` ([#2446](https://github.com/dso-toolkit/dso-toolkit/issues/2446))

### Fixed
* Form Group "input", "select" & "textarea": Ongeldige waarde in `aria-invalid` ([#2467](https://github.com/dso-toolkit/dso-toolkit/issues/2467))
* Button Row: Verticale ruimte ontbreekt ([#2440](https://github.com/dso-toolkit/dso-toolkit/issues/2440))
* Grid: In xs-viewport krijgt een kolom zonder `col-xs-12` geen basisstyling ([#2472](https://github.com/dso-toolkit/dso-toolkit/issues/2472))
* Card: Clickable icm. `<a>` is suboptimaal ([#2390](https://github.com/dso-toolkit/dso-toolkit/issues/2390))
* Ozon Content: ExtRef mapping is ontoegankelijk ([#2481](https://github.com/dso-toolkit/dso-toolkit/issues/2481))
* Document Component: Inspringen werkt niet in Firefox en Safari ([#2479](https://github.com/dso-toolkit/dso-toolkit/issues/2479))

### Changed
* Action List: Smalle viewport ([#2438](https://github.com/dso-toolkit/dso-toolkit/issues/2438))

### Tasks
* Build: `gulp-sass` verwijderen ([#2454](https://github.com/dso-toolkit/dso-toolkit/issues/2454))

## 🎁 62.6.0 - 05-12-2023

### Added
* Document Component: Ondersteuning voor vrije tekstdocumenten zonder titel & IMRO documenten inspringen ([#2346](https://github.com/dso-toolkit/dso-toolkit/issues/2346))
* Document Component: Recursief in- en uitklappen van geneste document componenten ([#2449](https://github.com/dso-toolkit/dso-toolkit/issues/2449))
* Anchor: Ondersteuning voor `tel:` en `mailto:` ([#2351](https://github.com/dso-toolkit/dso-toolkit/issues/2351))

### Fixed
* Build: SCSS compileert niet meer ([#2452](https://github.com/dso-toolkit/dso-toolkit/issues/2452))

## 🚦 62.3.3 - 29-11-2023 (Upstream merge)

### Added
* Selectable: Controlled Input support ([#2456](https://github.com/dso-toolkit/dso-toolkit/issues/2456))

## 🦗 62.5.0 - 27-11-2023

### Docs
* Form: Documentatie legacy van fractal ([#1894](https://github.com/dso-toolkit/dso-toolkit/issues/1894))

### Fixed
* Table: Modal pakt niet maximale breedte ([#2411](https://github.com/dso-toolkit/dso-toolkit/issues/2411))

### Changed
* Input: New required indicator ([#2235](https://github.com/dso-toolkit/dso-toolkit/issues/2235))

### Tasks
* Packages: Dependencies updates ([#2442](https://github.com/dso-toolkit/dso-toolkit/issues/2442))
* Packages: `@dso-toolkit/leaflet` en `@dso-toolkit/react-leaflet` verwijderen ([#2450](https://github.com/dso-toolkit/dso-toolkit/issues/2450))

## 🕯️ 62.4.0 - 21-11-2023

### Added
* Zoekoverlay: Uitbreiding "extension" op Nav en nieuw component "Mark Bar" ([#2387](https://github.com/dso-toolkit/dso-toolkit/issues/2387))
* Headings: Responsive font size ([#2210](https://github.com/dso-toolkit/dso-toolkit/issues/2210))

### Fixed
* Viewer Grid: Dubbele scrollbar ([#2444](https://github.com/dso-toolkit/dso-toolkit/issues/2444))

## 🍬 62.3.2 - 13-11-2023

### Fixed
* Viewer Grid: Geen sizing buttons bij VDK, alleen toggle buttons als documentPanel is geopend ([#2425](https://github.com/dso-toolkit/dso-toolkit/issues/2425))

## ⛑️ 62.3.1 - 10-11-2023

### Fixed
* Accordion: Scrollen in non-static gepositioneerd element geeft onverwacht gedrag ([#2434](https://github.com/dso-toolkit/dso-toolkit/issues/2434))

## 🐜 62.3.0 - 10-11-2023

### Added
* Document Component: Mark en highlight functionaliteit ([#2386](https://github.com/dso-toolkit/dso-toolkit/issues/2386))
* Date Picker: vorige implementatie herintroduceren als "Date Picker Legacy" ([#2430](https://github.com/dso-toolkit/dso-toolkit/issues/2430))
* Accordion: AccordionSection.scrollIntoView() voorzien van logging ([#2431](https://github.com/dso-toolkit/dso-toolkit/issues/2431))

### Fixed
* Highlight Box: Stacking issue ([#2427](https://github.com/dso-toolkit/dso-toolkit/issues/2427))

## 🍂 62.2.2 - 06-11-2023

### Fixed
* Accordion: Inhoud is al zichtbaar voordat de animatie klaar is ([#2420](https://github.com/dso-toolkit/dso-toolkit/issues/2420))
* Selectable: Web Component implementatie heeft geen ondersteuning voor selectable options ([#2421](https://github.com/dso-toolkit/dso-toolkit/issues/2421))

### Changed
* Ozon Content: Expliciete dependencies voor Web Componenten ([#2419](https://github.com/dso-toolkit/dso-toolkit/issues/2419))

## 🛹 62.2.1 - 03-11-2023

### Fixed
* Viewer Grid: De sizing buttons zijn bij het document panel verkeerd om ([#2418](https://github.com/dso-toolkit/dso-toolkit/issues/2418))

## 🦴 62.2.0 - 02-11-2023

### Fixed
* Anchor: Icon no wrap ([#2329](https://github.com/dso-toolkit/dso-toolkit/issues/2329))
* Viewer Grid (VDK): Diverse bevindingen ([#2410](https://github.com/dso-toolkit/dso-toolkit/issues/2410))
* Image: Large image overflows container ([#2401](https://github.com/dso-toolkit/dso-toolkit/issues/2401))

### Added
* Header: "Help"-button toevoegen ([#2334](https://github.com/dso-toolkit/dso-toolkit/issues/2334))
* Ozon Content: Ondersteuning voor XMLDocument ([#2416](https://github.com/dso-toolkit/dso-toolkit/issues/2416))

### Changed
* Highlight Box: aspect ratio banner aanpassen ([#2383](https://github.com/dso-toolkit/dso-toolkit/issues/2383))

### Docs
* Logo: Documenteer afgesproken waardes van het ribbon attribuut ([#2399](https://github.com/dso-toolkit/dso-toolkit/issues/2399))
* Storybook: vervang 'lorem ipsum' door meer echt lijkende content ([#2412](https://github.com/dso-toolkit/dso-toolkit/issues/2412))
* Readme: Verwijs naar de juiste dso.css ([#2377](https://github.com/dso-toolkit/dso-toolkit/issues/2377))

## 🐼 62.1.0 - 27-10-2023

### Added
* Graphics: Foutmelding ([#2388](https://github.com/dso-toolkit/dso-toolkit/issues/2388))
* Accordion: `onDsoAnimationStartEvent`, instant `scrollIntoView()`, `hasNestedAccordion` prop en `AccordionSection.focusHandle()` ([#2408](https://github.com/dso-toolkit/dso-toolkit/issues/2408))

### Fixed
* Date Picker: Input en output worden niet prepadded met "0" ([#2409](https://github.com/dso-toolkit/dso-toolkit/issues/2409))

## 🎤 62.0.0 - 20-10-2023

## Added
* **BREAKING** Selectable: SelectableChangeEvent voorzien van `checked` ([#2389](https://github.com/dso-toolkit/dso-toolkit/issues/2389))

## Fixed
* Date Picker: Bij handmatige invoer van datum buiten min/max, geen event met error ([#2380](https://github.com/dso-toolkit/dso-toolkit/issues/2380))
* Date Picker: Output date als dd-mm-jjjj ([#2391](https://github.com/dso-toolkit/dso-toolkit/issues/2391))

## 🚒 61.0.0 - 17-10-2023

### Added
* **BREAKING** Logo: Nieuw component ([#2265](https://github.com/dso-toolkit/dso-toolkit/issues/2265))

### Fixed
* Selectable: Styling aanpassingen ([#2368](https://github.com/dso-toolkit/dso-toolkit/issues/2368))
* Form group: Table overflow in rich content ([#2358](https://github.com/dso-toolkit/dso-toolkit/issues/2358))
* Selectable: Inline werkt niet als verwacht ([#2370](https://github.com/dso-toolkit/dso-toolkit/issues/2370))
* Legend: teveel witruimte onder filter titel ([#2373](https://github.com/dso-toolkit/dso-toolkit/issues/2373))
* Accordion: Verticale uitlijning chevron ([#2376](https://github.com/dso-toolkit/dso-toolkit/issues/2376))
* Form Group: Top spacing after image list ([#2357](https://github.com/dso-toolkit/dso-toolkit/issues/2357))
* Viewer Grid: Prop mainSize reflecteert niet naar attribuut ([#2367](https://github.com/dso-toolkit/dso-toolkit/issues/2367))

### Tasks
* Build: Percy visueel regressie-testen stabiel maken ([#2030](https://github.com/dso-toolkit/dso-toolkit/issues/2030))
* Fundament: Categorisering componenten ([#2137](https://github.com/dso-toolkit/dso-toolkit/issues/2137))

### Docs
* Voorbeeldpagina Aanvragen/Omgevingsoverleg: Tekst aanpassen ([#2348](https://github.com/dso-toolkit/dso-toolkit/issues/2348))
* Resultaat: Vergunningscheck voorbeeldpagina update qua elementen ([#2349](https://github.com/dso-toolkit/dso-toolkit/issues/2349))

## 60.0.0 - 02-10-2023

### Added
* **BREAKING** Viewer Grid: VDK layout ([#2161](https://github.com/dso-toolkit/dso-toolkit/issues/2161))

### Fixed
* Accordion: tooltip wordt afgesneden binnen accordion secties ([#2362](https://github.com/dso-toolkit/dso-toolkit/issues/2362))

### Changed
* **BREAKING** Date Picker: vervangen door `<input type="date">` ([#2226](https://github.com/dso-toolkit/dso-toolkit/issues/2226))

### Docs
* Docusaurus: toon versie in navigatie ([#2353](https://github.com/dso-toolkit/dso-toolkit/issues/2353))

## 59.0.1 - 26-09-2023

### Fixed
* Accordion: Reverse align werkt niet in compact ([#2343](https://github.com/dso-toolkit/dso-toolkit/issues/2343))
* Header: bij kleine viewport vallen de menu-items onder het 'meer' knopje buitenbeeld ([#2342](https://github.com/dso-toolkit/dso-toolkit/issues/2342))

## 59.0.0 - 24-09-2023

### Added
* **BREAKING** Document Component: Diverse bevindingen ([#2240](https://github.com/dso-toolkit/dso-toolkit/issues/2240))

### Fixed
* Modal: Bij weinig content krimpt de Modal ([#2340](https://github.com/dso-toolkit/dso-toolkit/issues/2340))

### Tasks
* Dangerfile: verduidelijk de foutmeldingen ([#2330](https://github.com/dso-toolkit/dso-toolkit/issues/2330))
* Templates: Kleine template verbeteringen ([#2278](https://github.com/dso-toolkit/dso-toolkit/issues/2278))

### Removed
* **BREAKING** Banner: Legacy selector verwijderen ([#2304](https://github.com/dso-toolkit/dso-toolkit/issues/2304))
* **BREAKING** Tooltip: Verwijderen HTML/CSS implementatie ([#2017](https://github.com/dso-toolkit/dso-toolkit/issues/2017))

### Docs
* Repository Readme: voeg Angular toe ([#2319](https://github.com/dso-toolkit/dso-toolkit/issues/2319))
* Button Row: Tertiare variant toont niet in documentatie ([#2326](https://github.com/dso-toolkit/dso-toolkit/issues/2326))

## 58.3.1
* Angular: Componenten worden niet meer bij customElements geregistreerd, poging 2 ([#2328](https://github.com/dso-toolkit/dso-toolkit/issues/2328))

## 58.3.0 - 20-09-2023

### Added
* Illustraties: Nieuwe illustratie "Bodem in ontwikkeling" ([#2317](https://github.com/dso-toolkit/dso-toolkit/issues/2317))

### Fixed
* Selectable: Label in Web Component gaat stuk in Firefox ([#2318](https://github.com/dso-toolkit/dso-toolkit/issues/2318))
* Angular: Componenten worden niet meer bij customElements geregistreerd ([#2328](https://github.com/dso-toolkit/dso-toolkit/issues/2328))

## 58.2.0 - 07-09-2023

### Added
* Autosuggest: niet gevonden melding en eerste suggestie voorlezen ([#2267](https://github.com/dso-toolkit/dso-toolkit/issues/2267))

### Fixed
* Toggletip: Open Toggletip scrolled mee met de pagina ([#2301](https://github.com/dso-toolkit/dso-toolkit/issues/2301))
* Banner: Tooltip/toggletip verkeerde link-kleur ([#2305](https://github.com/dso-toolkit/dso-toolkit/issues/2305))

### Docs
* Button: Documentatie bijwerken ([#1898](https://github.com/dso-toolkit/dso-toolkit/issues/1898))

### Tasks
* Packages: Dependency updates ([#2241](https://github.com/dso-toolkit/dso-toolkit/issues/2241))
* Storybook: Lit comments in HTML tab verwijderen ([#1987](https://github.com/dso-toolkit/dso-toolkit/issues/1987))
* Build: Custom property met toolkit versie ([#2184](https://github.com/dso-toolkit/dso-toolkit/issues/2184))

## 58.1.0 - 28-08-2023

### Tasks
* Build: Percy finalize en missende CI_ environment variables ([#2272](https://github.com/dso-toolkit/dso-toolkit/issues/2272))

### Added
* Banner: Nieuwe variant "info", nieuwe functionaliteit "noIcon" en "compact" ([#2255](https://github.com/dso-toolkit/dso-toolkit/issues/2255))
* Button Row: Nieuwe optie "no-wrap" ([#2299](https://github.com/dso-toolkit/dso-toolkit/issues/2299))

## 58.0.1 - 22-08-2023

### Added
* Auto Suggest: Stil laten falen ([#2292](https://github.com/dso-toolkit/dso-toolkit/issues/2292))

## 58.0.0 - 21-08-2023

Zie de blogpost van deze release op [dso-toolkit.nl](https://www.dso-toolkit.nl) voor een toelichting op de BREAKING changes.

### Added
* **BREAKING** Viewer Grid: Panelen als Tabs op smalle viewport ([#2254](https://github.com/dso-toolkit/dso-toolkit/issues/2254))

### Changed
* **BREAKING:** Modal: Groot onderhoud (dialog element, responsive bugfix, geen ModalControllers meer, fullscreen support) ([#2223](https://github.com/dso-toolkit/dso-toolkit/issues/2223))

### Fixed
* Button Row: heeft onterecht ondermarge als last-child in container ([#2279](https://github.com/dso-toolkit/dso-toolkit/issues/2279))

### Deprecated
* **BREAKING:** Tooltip: Deprecate HTML/CSS implementatie ([#2289](https://github.com/dso-toolkit/dso-toolkit/issues/2289))

### Tasks
* DangerJS in CI ([#2225](https://github.com/dso-toolkit/dso-toolkit/issues/2225))

## 57.0.0 - 08-08-2023

Zie de blogpost op dso-toolkit.nl voor een toelichting op de BREAKING changes.

### Removed
* **BREAKING:** Button: Legacy Bootstrap selectors verwijderen ([#1776](https://github.com/dso-toolkit/dso-toolkit/issues/1776))

### Added
* Accordion: Nieuwe variant "compact-black". ([#2214](https://github.com/dso-toolkit/dso-toolkit/issues/2214))
* Button: Tertiary button uitbreiden met truncate modifier. ([#2140](https://github.com/dso-toolkit/dso-toolkit/issues/2140))
* List (Unordered): Iconen (status-warning en forbidden) kunnen weergeven ipv bullet ([#2274](https://github.com/dso-toolkit/dso-toolkit/issues/2274))

### Docs
* "Web Components vs. HTML/CSS componenten" en "Stateful vs. stateless" documenteren ([#2269](https://github.com/dso-toolkit/dso-toolkit/issues/2269))

### Fixed
* Deploy gaat fout bij het updaten van versies ([#2259](https://github.com/dso-toolkit/dso-toolkit/issues/2259))
* Header: Buttons in dropdown menu zijn bold, waardoor het een actief menu-item lijkt te representeren. ([#2268](https://github.com/dso-toolkit/dso-toolkit/issues/2268))
* Button: Element "anchor" :hover/:visited heeft zwarte tekst in Info ([#2270](https://github.com/dso-toolkit/dso-toolkit/issues/2270))

## 56.1.0 - 24-07-2023

### Added
* Button Row: alignment modifiers ([#2234](https://github.com/dso-toolkit/dso-toolkit/issues/2234))

### Fixed
* Tabs: Tabindex op inhoud tabs ([#2117](https://github.com/dso-toolkit/dso-toolkit/issues/2117))
* Viewer Grid: Bedieningsknoppen hebben de verkeerde labels ([#2237](https://github.com/dso-toolkit/dso-toolkit/issues/2237))
* Accordion: [open="false"] moet geen open stijling tonen ([#2242](https://github.com/dso-toolkit/dso-toolkit/issues/2242))
* Accordion: Animatie verspringt ([#2245](https://github.com/dso-toolkit/dso-toolkit/issues/2245))

### Changed
* Headings: Line-height aanpassen van de H1, H2 en H3. ([#2153](https://github.com/dso-toolkit/dso-toolkit/issues/2153))

### Docs
* Label: Documentatie bijgewerkt mbt. truncate. ([#2144](https://github.com/dso-toolkit/dso-toolkit/issues/2144))
* Stijlen op Web Component attributes ([#2080](https://github.com/dso-toolkit/dso-toolkit/issues/2080))

### Tasks
* Label: Tests op orde maken ([#2134](https://github.com/dso-toolkit/dso-toolkit/issues/2134))
* Docker build environment ([#2246](https://github.com/dso-toolkit/dso-toolkit/issues/2246))

## 56.0.0

Zie de blogpost op https://www.dso-toolkit.nl voor meer informatie over de breaking changes in deze release.

### Added
* **BREAKING:** Nieuw component "Document Component" ([#2133](https://github.com/dso-toolkit/dso-toolkit/issues/2133))

### Changed
* **BREAKING:** Accordion: Stateless ([#2130](https://github.com/dso-toolkit/dso-toolkit/issues/2130))

### Fixed
* Action List en Form Buttons hebben geen verticaal ritme ([#2209](https://github.com/dso-toolkit/dso-toolkit/issues/2209))

## 55.0.0 - 10-07-2023

### Added
* Button Row: Nieuwe variant "emphasized". ([#2208](https://github.com/dso-toolkit/dso-toolkit/issues/2208))
* Map Controls: Kaartlagenknop op kleine viewports: zonder label, alleen met icoon. ([#2180](https://github.com/dso-toolkit/dso-toolkit/issues/2180))

### Changed
* Modal: Restyle ([#2092](https://github.com/dso-toolkit/dso-toolkit/pull/2092))
* List Button: "Narrow-mode" verwijderen op mobile ([#2197](https://github.com/dso-toolkit/dso-toolkit/issues/2197))

### Fixed
* List Button: Gaat stuk in de smalle viewport (768px) ([#2192](https://github.com/dso-toolkit/dso-toolkit/issues/2192))
* List Button: Web Component implementatie heeft onderling geen 4px ruimte ([#2157](https://github.com/dso-toolkit/dso-toolkit/issues/2157))
* Accordion: Margins specifieker scopen ([#2050](https://github.com/dso-toolkit/dso-toolkit/issues/2050))
* Header: Uitloggen als `button` krijgt de verkeerde styling ([#2163](https://github.com/dso-toolkit/dso-toolkit/issues/2163))
* Scrollable: Fader zorgt ervoor dat onderliggende elementen niet interactief zijn ([#2202](https://github.com/dso-toolkit/dso-toolkit/issues/2202))
* Scrollable: Als door een viewport change de content niet meer past verschijnen er geen schaduwrandjes ([#2218](https://github.com/dso-toolkit/dso-toolkit/issues/2218))
* Selectable: Focus styling toont onterecht bij interactie met muis. ([#2195](https://github.com/dso-toolkit/dso-toolkit/issues/2195))
* Header: resize met open menu crasht browser ([#2164](https://github.com/dso-toolkit/dso-toolkit/issues/2164))

### Docs
* Alle Button varianten etaleren ([#2020](https://github.com/dso-toolkit/dso-toolkit/issues/2020))
* Action List: gebruik neutral variant van Accordion in voorbeeldpagina's en documentatie ([#2198](https://github.com/dso-toolkit/dso-toolkit/issues/2198))

### Tasks
* Storybook 7 update ([#2083](https://github.com/dso-toolkit/dso-toolkit/issues/2083))

## 54.3.0

### Added
* Header: property `userHomeActive` om "Mijn Omgevingsloket" actief te maken voor een paarse underline ([#2104](https://github.com/dso-toolkit/dso-toolkit/issues/2104))
* Date Picker: Ondersteuning voor aria-describedby ([#2049](https://github.com/dso-toolkit/dso-toolkit/issues/2049))
* Expandable Heading: `suppressed` modus ([#2175](https://github.com/dso-toolkit/dso-toolkit/issues/2175))

### Changed
* Update naar Stencil 3 ([#2120](https://github.com/dso-toolkit/dso-toolkit/issues/2120))
* ESLint voor Stencil ([#1958](https://github.com/dso-toolkit/dso-toolkit/issues/1958))

## 54.2.1

### Added
* Angular 16 support ([#2122](https://github.com/dso-toolkit/dso-toolkit/issues/2122))

## 54.2.0

### Added
* dsoToggle event voor Annotation Output, Expandable en Expandable Heading niet bubblen ([#2166](https://github.com/dso-toolkit/dso-toolkit/issues/2166))

## 54.1.0

### Added
* Nieuw Web Component "Scrollable" ([#2071](https://github.com/dso-toolkit/dso-toolkit/issues/2071))

### Documentatie
* Action List documentatie verwijst naar niet-bestaande variant ([#2149](https://github.com/dso-toolkit/dso-toolkit/issues/2149))

### Fixed
* Document Header: Underline ontbreekt bij hover ([#2129](https://github.com/dso-toolkit/dso-toolkit/issues/2129))
* Tooltip: Met expliciete id relatie sluit de tooltip al zodra de cursor op de content staat ([#2073](https://github.com/dso-toolkit/dso-toolkit/issues/2073))
* React Selectable toont zich altijd als invalid ([#2147](https://github.com/dso-toolkit/dso-toolkit/issues/2147))

### Changed
* Laatste componenten opnemen in z-index register ([#1945](https://github.com/dso-toolkit/dso-toolkit/issues/1945))
* h5 in "Rich Content in Action List Item" en in "Info in Form" hebben geen marges meer ([#2110](https://github.com/dso-toolkit/dso-toolkit/issues/2110))
* Diverse TypeScript issues ([#2160](https://github.com/dso-toolkit/dso-toolkit/issues/2160))

## 54.0.1

### Fixed
* `@types/animejs` moet een dependency ipv devDependency zijn. ([#2139](https://github.com/dso-toolkit/dso-toolkit/issues/2139))

## 54.0.0

### Added
* **BREAKING:** List Button: Nieuw attribuut `manual` voor configureren van handmatige invoer en `@Prop() subcontent` naar `slot[name="subcontent"]` ([#2132](https://github.com/dso-toolkit/dso-toolkit/issues/2132))
* Modal: setReturnFocus van FocusTrap aanbieden ([#2131](https://github.com/dso-toolkit/dso-toolkit/issues/2131))

## 53.1.0

### Fixed
* Selectable: Uitlijnen van 'i'tje in de Core Selectable ([#2087](https://github.com/dso-toolkit/dso-toolkit/issues/2087))

### Added
* Accordion: Neutral variant ([#2099](https://github.com/dso-toolkit/dso-toolkit/issues/2099))
* Actielijst ([#2098](https://github.com/dso-toolkit/dso-toolkit/issues/2098))
* Nieuw component Expandable ([#2034](https://github.com/dso-toolkit/dso-toolkit/issues/2034))

### Changed
* **all:** Package updates ([#2118](https://github.com/dso-toolkit/dso-toolkit/issues/2118))

### Fixed
* Date Picker: dso-date-picker[invalid] selector uitbreiden met :not() clausule ([#2116](https://github.com/dso-toolkit/dso-toolkit/issues/2116))
* Header: ([#2081](https://github.com/dso-toolkit/dso-toolkit/issues/2081))
  - Dropdown Menu op kleinste scherm klapt tegen de linker kant van het scherm. Deze moet net zoveel ruimte hebben als aan de rechterkant.
  - Wanneer er geen hoofd-menu items zijn, maar wel inloggen en mijn omgevingsloket links zijn. Is er op een klein scherm geen dropdown menu.
  - Dropdown opties moeten uitklappen vanaf de onder rand van de header.
  - Met sublogo: Het menu staat te ver naar rechts en valt deels buiten beeld, zowel de knop als de dropdown.
* "@dso-toolkit/angular" productie code importeert uit "dso-toolkit" ([#2119](https://github.com/dso-toolkit/dso-toolkit/issues/2119))

## 53.0.0

### Changed
* Label: Screen reader only tekst uit label component verwijderen ([#2044](https://github.com/dso-toolkit/dso-toolkit/issues/2044))
* `<dso-tooltip>` stil laten falen. ([#2101](https://github.com/dso-toolkit/dso-toolkit/issues/2101))

### Added
* Modal: Controller voor Core, React en Angular. Hiermee krijgt `<dso-modal>` de juiste plek in het DOM ([#1983](https://github.com/dso-toolkit/dso-toolkit/issues/1983))
* `<dso-expandable-heading>`: property `edit-action`. Hiermee kan het component als verwijderd of toegevoegd worden aangemerkt. ([#2061](https://github.com/dso-toolkit/dso-toolkit/issues/2061))

### Fixed
* **BREAKING** `.dso-justify-form-groups` Layout issue.\
Instructie: Voeg een extra class toe met het aantal velden: `<div class="dso-justify-form-groups form-groups-n">`, waarbij `n` moet worden vervangen met het aantal `.form-group` velden er in het `.dso-justify-form-groups` staan. ([#2026](https://github.com/dso-toolkit/dso-toolkit/issues/2026))
* Card grid: schaalt niet. Kolom aantal is nu afhankelijk van viewport ([#2103](https://github.com/dso-toolkit/dso-toolkit/issues/2103))

## 52.0.3
De dso-toolkit.nl landingspagina is gewijzigd naar de introductiepagina ([#2082](https://github.com/dso-toolkit/dso-toolkit/issues/2082))

### Changed
* tertiaire button heeft nu bosgroen bij :hover en bosgroen-140 bij :active. ([#2070](https://github.com/dso-toolkit/dso-toolkit/issues/2070))
* `<dso-label>` bij truncate: aria-roledescription verwijderen ([#2074](https://github.com/dso-toolkit/dso-toolkit/issues/2074))

### Fixed
* `<h1>` bij filterpaneel is nu bosgroen zoals bedoelt ([#2075](https://github.com/dso-toolkit/dso-toolkit/issues/2075))
* `<dso-date-picker>`: bij een range staan alle maanden in de keuzelijst ([#2038](https://github.com/dso-toolkit/dso-toolkit/issues/2038))

## 52.0.2

### Fixed
* `<dso-label>` en `<dso-tooltip>` performance optimalisaties. ([#2065](https://github.com/dso-toolkit/dso-toolkit/issues/2065))
  - `<dso-label>` leest de content nu uit door middel van `HTMLElement.textContent` in plaats van `HTMLElement.innerText`. Zie https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent#differences_from_innertext. de textContent is nodig voor de tooltip bij `[truncate]` en de knop tekst bij `[removable]`.
  - `<dso-tooltip>` instantieerde een popper instance bij initialisatie, de instantie wordt nu gemaakt wanneer de tooltip daadewerkelijk toont.
* Viewer Grid: filterpaneel titel was `h2` en is nu `h1` ([#2075](https://github.com/dso-toolkit/dso-toolkit/issues/2075))

## 52.0.1

### Changed
* Viewer Grid: Details fixen filterpaneel ([#2075](https://github.com/dso-toolkit/dso-toolkit/issues/2075))
* Diverse voorbeeldpagina's zijn toegevoegd, uitgebreid en/of aangepast naar de laatste toolkit inzichten ([#2024](https://github.com/dso-toolkit/dso-toolkit/issues/2024))
* Date picker: grijs maken van disabled dagen voor en na de huidige maand ([#2039](https://github.com/dso-toolkit/dso-toolkit/issues/2039))

### Fixed
* Label: instantieert maar één `MutationObserver` en `ResizeObserver` ([#2065](https://github.com/dso-toolkit/dso-toolkit/issues/2065))
* Te weinig witruime tussen img banner en heading in Highlightbox ([#2043](https://github.com/dso-toolkit/dso-toolkit/issues/2043))

## 52.0.0

### Added
* Ozon Content: Ondersteuning `<NieuweTekst>`, `<VerwijderdeTekst>`, `<table wijzigactie="verwijder">` & `<table wijzigactie="voegtoe">` ([#2060](https://github.com/dso-toolkit/dso-toolkit/issues/2060))
* Card: optional property `imageShape` met opties: "normal", "wide". default: "normal"  ([#2059](https://github.com/dso-toolkit/dso-toolkit/issues/2059))

### Changed
* **BREAKING**: Winkelwagentje (Shopping cart) open en dicht net zoals accordion. Gebruik icoon `chevron-right` ([#1984](https://github.com/dso-toolkit/dso-toolkit/issues/1984))\
Afnemers van dit html/css component moeten het icoon vervangen met `chevron-right`. Bij togglen mag dit icoon `chevron-right` blijven en wordt het icoon door css rotated.
* Date picker: Property `invalid` voor invalid state (`<input>`: rode border en aria-invalid) ([#2040](https://github.com/dso-toolkit/dso-toolkit/issues/2040))

### Fixed
* Date picker: Handje op kalender icon van een disabled date picker ([#2041](https://github.com/dso-toolkit/dso-toolkit/issues/2041))
* Selectable: Rode border ontbreekt op invalid Selectable ([#2037](https://github.com/dso-toolkit/dso-toolkit/issues/2037))

## 51.4.1

### Fixed
* Refix: dso-dropdown-menu gedeeltelijk verborgen ([#2021](https://github.com/dso-toolkit/dso-toolkit/issues/2021))

## 51.4.0

### Added
* Alle varianten accordion etaleren ([#2025](https://github.com/dso-toolkit/dso-toolkit/issues/2025))
* Map control: `dsoToggle` event bij het in en uitklappen van kaartlagen ([#2033](https://github.com/dso-toolkit/dso-toolkit/issues/2033))
* Storybook voorbeeld: Modal met datepicker ([#2019](https://github.com/dso-toolkit/dso-toolkit/issues/2019))

### Changed
* Tekstkleur tekst en interactieve element op gekleurde achtergrond naar #000 ([#2005](https://github.com/dso-toolkit/dso-toolkit/issues/2005))
* card - selectable: titel in labels selectievakje en informatie knopje ([#2006](https://github.com/dso-toolkit/dso-toolkit/issues/2006))

### Fixed
* `<dso-dropdown-menu>` valt soms onterecht buiten beeld. ([#2021](https://github.com/dso-toolkit/dso-toolkit/issues/2021))

## 51.3.0

### Added
* Ozon uitklapbare titels ([#1810](https://github.com/dso-toolkit/dso-toolkit/issues/1810))
* Extra kleurvariant `attention` voor label en badge ([#2008](https://github.com/dso-toolkit/dso-toolkit/issues/2008))
* Uitbreiding Card: property `clickable` om klikbaarheid aan te geven ([#2016](https://github.com/dso-toolkit/dso-toolkit/issues/2016))

### Fixed
* Label met status bright reageert niet op "compact" ([#1996](https://github.com/dso-toolkit/dso-toolkit/issues/1996))
* `<dso-label>` heeft onterecht strikethrough bij :active ([#2010](https://github.com/dso-toolkit/dso-toolkit/issues/2010))
* Image Overlay: tabindex manipulatie geeft focus problemen ([#1825](https://github.com/dso-toolkit/dso-toolkit/issues/1825))

## 51.2.0

### Added
* Toevoeging `error` status bij `badge`, `banner` en `label` ([#1985](https://github.com/dso-toolkit/dso-toolkit/issues/1985))
* Ozon Content: Ondersteuning bron bij tabel ([#1954](https://github.com/dso-toolkit/dso-toolkit/issues/1954))
* rich-content html/css template ([#1909](https://github.com/dso-toolkit/dso-toolkit/issues/1909))

### Deprecated
* Deprecation van `danger` status bij `badge`, `banner` en `label`. Gebruik voortaan de `error` status ([#1985](https://github.com/dso-toolkit/dso-toolkit/issues/1985))

## 51.1.0

### Added
* Nieuw webcomponent: `<dso-slide-toggle>` ([#1967](https://github.com/dso-toolkit/dso-toolkit/issues/1967))

## 51.0.0

### Removed
* **BREAKING**: HTML/CSS component "header" is verwijderd.  We raden aan om over te stappen naar het nieuwe webcomponent ([#1460](https://github.com/dso-toolkit/dso-toolkit/issues/1460))

### Deprecated
* Accordion: status danger is deprecated. Gebruik voortaan status warning of status error ([#1976](https://github.com/dso-toolkit/dso-toolkit/issues/1976))

### Added
* Accordion: status error toegevoegd ([#1976](https://github.com/dso-toolkit/dso-toolkit/issues/1976))
* Accordion: `dsoToggleSectionAnimationEnd` Event ([#1966](https://github.com/dso-toolkit/dso-toolkit/issues/1966))

### Fixed
* html/css - dropdown menu / anchors: aria correcties in markup ([#1918](https://github.com/dso-toolkit/dso-toolkit/issues/1918))
* Storybook rolt niet uit ([#1977](https://github.com/dso-toolkit/dso-toolkit/issues/1977))
* Teveel witruimte tussen legend en alert in een fieldset ([#1982](https://github.com/dso-toolkit/dso-toolkit/issues/1982))
* Klik op Toggletip in Card werkt niet ([#1981](https://github.com/dso-toolkit/dso-toolkit/issues/1981))
* html/css - list-button heeft verkeerde focus-styling ([#1997](https://github.com/dso-toolkit/dso-toolkit/issues/1997))

## 50.0.1

### Fixed
* Modal emit dsoClose event bij disconnectCallback ([#1993](https://github.com/dso-toolkit/dso-toolkit/issues/1993))

## 50.0.0

### Deprecated
* Het html/css list-button component is deprecated. We raden aan om over te stappen naar het nieuwe webcomponent. ([#1903](https://github.com/dso-toolkit/dso-toolkit/issues/1903))

### Added
* Nieuw `<dso-list-button>` webcomponent ([#1903](https://github.com/dso-toolkit/dso-toolkit/issues/1903))
* sticky variant voor Document List Item Heading ([#1905](https://github.com/dso-toolkit/dso-toolkit/issues/1905))
* Grid - Landingspagina styling verbeteringen ([#1923](https://github.com/dso-toolkit/dso-toolkit/issues/1923))
* Webcomponent Modal: `initialFocus` prop ([#1934](https://github.com/dso-toolkit/dso-toolkit/issues/1934))
* Minified CSS ([#1974](https://github.com/dso-toolkit/dso-toolkit/issues/1974))

### Fixed
* Tijdens release gaat deployen van website niet goed ([#1949](https://github.com/dso-toolkit/dso-toolkit/issues/1949)).
* CDN verbeteringen ([#1952](https://github.com/dso-toolkit/dso-toolkit/issues/1952)).
* Documentatie doorzoeken in Docusaurus ([#1950](https://github.com/dso-toolkit/dso-toolkit/issues/1950)).
* Angular componenten missen Intellisense voor events ([#1961](https://github.com/dso-toolkit/dso-toolkit/issues/1961)).
* SVG fix voor nieuwe iconen ([#1969](https://github.com/dso-toolkit/dso-toolkit/issues/1969))
* dso-toolkit.nl: Storybook opent altijd in master ([#1973](https://github.com/dso-toolkit/dso-toolkit/issues/1973))
* **BREAKING** Modal body niet bereikbaar met toetsenbord bij scrollbaar gebied. ([#1989](https://github.com/dso-toolkit/dso-toolkit/issues/1989))

### Changed
* Webcomponent header - verbeteringen ([#1904](https://github.com/dso-toolkit/dso-toolkit/issues/1904)).

## 49.1.0

### Added
* SCSS variabelen beschikbaar maken ([#1882](https://github.com/dso-toolkit/dso-toolkit/issues/1882)).
* Iconen overzicht ([#1929](https://github.com/dso-toolkit/dso-toolkit/issues/1929)).

### Fixed
* `dso-icons.svg` resolved niet in Storybook ([#1944](https://github.com/dso-toolkit/dso-toolkit/issues/1944)).
* Ozon Content maakt per ongeluk gebruik van React JSX ([#1948](https://github.com/dso-toolkit/dso-toolkit/issues/1948)).
* Niet op #id stijlen in template voorschriften ([#1839](https://github.com/dso-toolkit/dso-toolkit/issues/1839))

### Changed
* html/css - dropdown menu / anchors: aria correcties in markup ([#1918](https://github.com/dso-toolkit/dso-toolkit/issues/1918))

## 49.0.2

### Fixed
* `@dso-toolkit/react-leaflet` heeft nog een dependency op "defineCustomElements()" uit `@dso-toolkit/core` ([#1943](https://github.com/dso-toolkit/dso-toolkit/issues/1943)).

## 49.0.1

### Fixed
* Assets en font path kloppen incorrect in `dso.css` ([#1941](https://github.com/dso-toolkit/dso-toolkit/issues/1941)).

### 49.0.0

Het HTML/CSS Header component is deprecated en wordt binnenkort definitief verwijderd. Afnemers kunnen overstappen op het `<dso-header>` Web Component ([#1460](https://github.com/dso-toolkit/dso-toolkit/issues/1460)).

### Added
* Storybook Composition ([#1869](https://github.com/dso-toolkit/dso-toolkit/issues/1869)).
* Angular package publish naar NPM met Nx workspaces ([#1928](https://github.com/dso-toolkit/dso-toolkit/issues/1928))
* **core:** `dso-accordion-section` scrolled de content into view als dat nodig is bij uitklappen. Sections kunnen ook programmatisch in beeld gescrolled worden met `scrollSectionIntoView()`.\
`toggleSection()` is uitgebreid met een param `scrollIntoView: boolean = true`. Door de param op false te zetten toggled de sectie zonder dat er gescrolled wordt. ([#1875](https://github.com/dso-toolkit/dso-toolkit/issues/1875))

### Changed
* Meta packages `@dso-toolkit/css` en `@dso-toolkit/sources` fuseren naar `dso-toolkit` ([#1871](https://github.com/dso-toolkit/dso-toolkit/issues/1871)).

### Fixed
* **core:** `dso-accordion` props komen niet goed door bij initiele render van de React binding `<DsoAccordion />`. ([#1930](https://github.com/dso-toolkit/dso-toolkit/issues/1930))

## 48.0.0

### Added
* **core + react + sources + css:** Tabel class `.dso-table-vertical-lines` kan op `table` gezet worden om verticale borders toe te voegen ([#1913](https://github.com/dso-toolkit/dso-toolkit/issues/1913))\
Voor tabellen in `<dso-ozon-content>` staan verticale borders altijd aan.
* **angular:** Angular componenten documentatie in Angular Storybook toegevoegd ([#1908](https://github.com/dso-toolkit/dso-toolkit/issues/1908)).
* **core:** Webcomponent Accordion: Animaties ([#1846](https://github.com/dso-toolkit/dso-toolkit/issues/1846))

### Fixed
* **core + css + sources:** `<dso-modal>` Grijze overlay toont soms bovenop de modal. ([#1902](https://github.com/dso-toolkit/dso-toolkit/issues/1902))\
Dit is ook fixed in de `<dso-table>` vergroot tabel modal.
* percy.cy.ts faalt incidenteel ([#1899](https://github.com/dso-toolkit/dso-toolkit/issues/1899)).

### Changed
* **BREAKING core + react + sources:** De api van `<dso-tooltip>` is gewijzigd. De tooltip vereist nu altijd een uniek `[id]` attribuut, dit id moet te vinden zijn op het element beschreven wordt met `[aria-describedby]`. Zie onderstaand voorbeeld. ([#1782](https://github.com/dso-toolkit/dso-toolkit/issues/1782))
```
<button type="button" aria-describedby="ariaId">Hover of focus me</button>
<dso-tooltip position="bottom" id="ariaId">Tooltip</dso-tooltip>
```
* **BREAKING** Nieuw documentatieplatform. Zie blog op www.dso-toolkit.nl voor meer informatie ([#1868](https://github.com/dso-toolkit/dso-toolkit/issues/1868)).
* **core:** `dso-table` modal benut nu de volledige hoogte van de pagina ([#1879](https://github.com/dso-toolkit/dso-toolkit/issues/1879))
* **core:** `dso-selectable` focus-styling verbeterd ([#1845](https://github.com/dso-toolkit/dso-toolkit/issues/1845))

## 47.0.1

### Fixed
* **core:** Core importeert `ModalRole` uit sources ([#1912](https://github.com/dso-toolkit/dso-toolkit/issues/1912)).

## 47.0.0

### Deprecated
* Icoon `status-danger` is deprecated en gaat worden verwijderd. `status-warning-inline` of `status-error` kunnen gebruikt worden om het icoon mee te vervangen. Zie issue voor andere nieuwe iconen. ([#1812](https://github.com/dso-toolkit/dso-toolkit/issues/1812))

### Changed
* **BREAKING: all:** Verhuizen voorbeeldpagina's ([#1844](https://github.com/dso-toolkit/dso-toolkit/issues/1844))\
  Door een documentatie discrepentie is er mogelijk sprake van een breaking change. Op `.form-group.dso-static` werd zowel `.has-edit` als `.dso-edit` gecommuniceerd. Dit is uniform gemaakt en alleen `.dso-edit` wordt nu ondersteund:
  ```html
  <div class="form-group dso-static dso-edit">
  ```
* **BREAKING: all:** Aanpassing iconenset en alert notificaties. Alert component heeft niet langer `.alert-danger` dit moet worden vervangen met `.alert-error` ([#1812](https://github.com/dso-toolkit/dso-toolkit/issues/1812))
* **sources + storybook:** anchorTemplate() en buttonTemplate() toepassen ([#1867](https://github.com/dso-toolkit/dso-toolkit/issues/1867))
* Percy omgelegd naar Cypress en Storybook ([#1851](https://github.com/dso-toolkit/dso-toolkit/issues/1851))

### Added
* **core + react + sources + storybook:** `<dso-card>` Web component ([#1800](https://github.com/dso-toolkit/dso-toolkit/issues/1800))\
  En ook `<dso-card-container>` om de card in op te nemen. Dit component ondersteund `mode="list"` en `mode="grid"`
* `eslint-plugin-lit` rules ([#1873](https://github.com/dso-toolkit/dso-toolkit/issues/1873))

### Fixed
* **core:** Accordion compact: inspring klopt niet ([#1883](https://github.com/dso-toolkit/dso-toolkit/issues/1883))
* TemplateContainer valt onterecht terug op CSS implementatie ([#1890](https://github.com/dso-toolkit/dso-toolkit/issues/1890))
* **core + css:** Header: smalle viewport: Menu toont niet bij dropdownmenu never, en sub-logo valt buiten de header ([#1889](https://github.com/dso-toolkit/dso-toolkit/issues/1889))
* **core:** `<dso-ozon-content>` kan lege titels/bijschrift div renderen bij image-overlay via Figuur node ([#1881](https://github.com/dso-toolkit/dso-toolkit/issues/1881))

## 46.0.0

### Deprecated
* `<dso-tooltip>` Het element wat beschreven wordt met de tooltip zal in plaats van `id` een `aria-describedby` nodig hebben. Meer informatie in het issue. ([#1782](https://github.com/dso-toolkit/dso-toolkit/issues/1782))\


### Added
* **BREAKING: core + css + react + sources:** `<dso-modal>` Web component ([#1793](https://github.com/dso-toolkit/dso-toolkit/issues/1793))\
De optional `.dso-confirm` class op `div.dso-modal` is verwijderd. Deze class was verantwoordelijk voor `button:first-child { float: left; }`
* **core + css + sources + dso-toolkit:** Prettier en ESLint ([#1441](https://github.com/dso-toolkit/dso-toolkit/issues/1441))
* **sources:** Highlightbox banner-image ([#1813](https://github.com/dso-toolkit/dso-toolkit/issues/1813))
* **core + react:** Modal Webcomponent: Mogelijk maken sluitkruis te verbergen ([#1884](https://github.com/dso-toolkit/dso-toolkit/issues/1884))

### Fixed
* **core:** Overlay toont geen shadow in Safari ([#1840](https://github.com/dso-toolkit/dso-toolkit/issues/1840))
* **sources:** Tiles component en pagina's: decoratieve afbeeldingen moeten alt="" krijgen ([#1841](https://github.com/dso-toolkit/dso-toolkit/issues/1841))
* **core:** ViewerGrid: dsoMainSizeChange 'end' fires too early ([1847](https://github.com/dso-toolkit/dso-toolkit/issues/1847))

### Changed
* **css + sources:** Document header: state toevoegen tbv sticky maken ([#1809](https://github.com/dso-toolkit/dso-toolkit/issues/1809))
* **core + css + react:** Webcomponent Accordion: Algemene verbeteringen ([#1826](https://github.com/dso-toolkit/dso-toolkit/issues/1826))
* **core + css + sources:** Aanpassing chevrons in accordion component ([#1827](https://github.com/dso-toolkit/dso-toolkit/issues/1827))
* **all:** Package updates ([#1852](https://github.com/dso-toolkit/dso-toolkit/issues/1852))
* **core + sources:** Icoon toevoegen - meerdere kaartlagen ([#1859](https://github.com/dso-toolkit/dso-toolkit/issues/1859))
* **core + css + sources + dso-toolkit:** Prettier en ESLint ([#1441](https://github.com/dso-toolkit/dso-toolkit/issues/1441))

## 45.2.0

### Added
* **core + react + sources:** `<dso-table>` Web component ([#1627](https://github.com/dso-toolkit/dso-toolkit/issues/1627))
* **core + react + sources:** `<dso-table>` Tabel kunnen openen in modal ([#1759](https://github.com/dso-toolkit/dso-toolkit/issues/1759))

### Fixed
* **sources:** Icon button lijnt niet goed verticaal uit in de highlightbox ([#1761](https://github.com/dso-toolkit/dso-toolkit/issues/1761))
* **core:** Pagination Web Component: Prev en Next pages gedragen zich als First en Last ([#1833](https://github.com/dso-toolkit/dso-toolkit/issues/1833))
* **core + sources:** Ozon content - lijst: lijst is geen html lijst ([#1792](https://github.com/dso-toolkit/dso-toolkit/issues/1792))
* **core:** Dropdown menu header wordt niet goed getoond ([#1814](https://github.com/dso-toolkit/dso-toolkit/issues/1814))
* **core:** Helpcenter panel: role=dialog op modal zetten ([#1835](https://github.com/dso-toolkit/dso-toolkit/issues/1835))

### Changed
* **core:** Helpcenterpanel - Responsive maken ([#1781](https://github.com/dso-toolkit/dso-toolkit/issues/1781))
* **core + css:** Header styling verbeteringen ([#1763](https://github.com/dso-toolkit/dso-toolkit/issues/1763))
* **core + css + sources + dso-toolkit:** Overstappen naar Sass modules (@use ipv @import) ([#1805](https://github.com/dso-toolkit/dso-toolkit/issues/1805))

## 45.1.0

### Added
* **core + css + react + sources:** Accordion web component ([#1696](https://github.com/dso-toolkit/dso-toolkit/issues/1696))

### Fixed
* **core:** Helpcenter Panel: iframe content laden alleen als de panel open is ([#1678](https://github.com/dso-toolkit/dso-toolkit/issues/1678))
* **core:** Viewer grid: Focus trap negeert focusable elements in shadow-dom ([#1756](https://github.com/dso-toolkit/dso-toolkit/issues/1756))
* **css + sources + storybook:** Styling issues Document header ([#1760](https://github.com/dso-toolkit/dso-toolkit/issues/1760))
* **core:** Viewer grid: resize knopjes hebben geen label ([#1709](https://github.com/dso-toolkit/dso-toolkit/issues/1709))

### Changed
* `@mixin di()` en `@mixin di-variant()` uit @dso-toolkit/core verwijderen ([#1752](https://github.com/dso-toolkit/dso-toolkit/issues/1752))
* `@mixin di()` verhuizen van `packages/sources` naar `packages/css` ([#1804](https://github.com/dso-toolkit/dso-toolkit/issues/1804))
* **core + sources:** Pagination: Werkvorm afstemmen met beschikbare ruimte ([#1772](https://github.com/dso-toolkit/dso-toolkit/issues/1772))
* **core + sources** Ozon content <Figuur> Titel, bijschrift, en bron mapping ([#1730](https://github.com/dso-toolkit/dso-toolkit/issues/1730))
* **core:** Helpcenterpanel - stop background scroll and trap focus ([#1770](https://github.com/dso-toolkit/dso-toolkit/issues/1770))
* TemplateContainer ipv. ES6 imports voor component dependencies ([#1808](https://github.com/dso-toolkit/dso-toolkit/issues/1808))

## 45.0.1

### Fixed
* **core:** Fixed: packages/dso-toolkit/src/styles/components/_navbar.scss heeft relatief pad ([#1801](https://github.com/dso-toolkit/dso-toolkit/issues/1801))

## 45.0.0

### Fixed
* **BREAKING: core + css + react + sources:** Niet alle event-emitters hebben React bindings ([#1706](https://github.com/dso-toolkit/dso-toolkit/issues/1706)) **Custom event properties hebben een dso prefix gekreken ([#1789](https://github.com/dso-toolkit/dso-toolkit/pull/1789))**
* **css:** Elementen verdwijnen achter `dso-document-list-item` ([#1764](https://github.com/dso-toolkit/dso-toolkit/issues/1764))
* **core:** Header: Dropdown menu toont soms niet in kleine viewport ([#1727](https://github.com/dso-toolkit/dso-toolkit/issues/1727))
* **core:** Header: dropdownmenu 'always' werkt bij initiele render niet ([#1796](https://github.com/dso-toolkit/dso-toolkit/issues/1796))
* **sources:** Label mist max-width: 100% ([#1766](https://github.com/dso-toolkit/dso-toolkit/issues/1766))
* **sources:** Tertiare button heeft een kapotte underline ([#1788](https://github.com/dso-toolkit/dso-toolkit/issues/1788))
* **sources:** Badge component hoogte aanpassen ([#1704](https://github.com/dso-toolkit/dso-toolkit/issues/1704))

### Changed
* **BREAKING: core + css:** Info: sluitknopje in DOM onderaan ([#1707](https://github.com/dso-toolkit/dso-toolkit/issues/1707))\
Het sluitknopje is verplaatst, zie PR voor geldige markup ([#1765](https://github.com/dso-toolkit/dso-toolkit/pull/1765))
* **BREAKING: css + sources:** Invalid velden: `aria-errormessage` in plaats van `aria-describedby` gebruiken ([#1715](https://github.com/dso-toolkit/dso-toolkit/issues/1715))
* **BREAKING: core:** Progress bar / indicator: WCAG verbeteringen ([#1714](https://github.com/dso-toolkit/dso-toolkit/issues/1714))\
`Progress Bar` en `Progress Indicator` labels staan nu als eerste element en worden gevolgd door het visuele `progress` kenmerk ([#1748](https://github.com/dso-toolkit/dso-toolkit/pull/1748))
* **core + sources + storybook:** Autosuggest: null kunnen meegeven aan suggestions voor 'nog niet gezocht' ([#1784](https://github.com/dso-toolkit/dso-toolkit/issues/1784))
* **core + css + dso-toolkit:** Verhuizen van global stijling naar `@dso-toolkit/css/` ([#1751](https://github.com/dso-toolkit/dso-toolkit/issues/1751))
* **core + css + sources:** /sources variables en mixins verhuizen naar /sources/components ([#1777](https://github.com/dso-toolkit/dso-toolkit/issues/1777))
* **core:** `dso-map-controls`: naam sluitknopje ([#1722](https://github.com/dso-toolkit/dso-toolkit/issues/1722))
* **css + dso-toolkit:** Verhuizen van dso-toolkit/libs/bootstrap ([#1771](https://github.com/dso-toolkit/dso-toolkit/issues/1771))
* **css + dso-toolkit:** Gedateerde componenten/styling opruimen ([#1458](https://github.com/dso-toolkit/dso-toolkit/issues/1458))
* **sources:** Afstand tussen chevron en tekst verkleinen ([#1725](https://github.com/dso-toolkit/dso-toolkit/issues/1725))

## 44.0.0

### Fixed
* **core + sources:** `ExtIoRef`: href ontbreekt ([#1728](https://github.com/dso-toolkit/dso-toolkit/issues/1728))
* **core:** `dso-ozon-content[interactive]` hanteert ongewenste styling ([#1737](https://github.com/dso-toolkit/dso-toolkit/issues/1737))

### Changed
* **core + css:** De HTML/CSS Storybook en Core Storybook zijn gefuseerd. ([#1438](https://github.com/dso-toolkit/dso-toolkit/issues/1438))
* **core:** Autosuggest: `aria-owns` op de input vervangen met `aria-controls` ([#1716](https://github.com/dso-toolkit/dso-toolkit/issues/1716))
* **css + dso-toolkit:** Panel verhuizen naar @dso-toolkit/css ([#1476](https://github.com/dso-toolkit/dso-toolkit/issues/1476))
* **core:** Label: a11y - bij truncate `aria-roledescription` meegeven en verwijder knopje "Verwijder <X>" tekst ([#1721](https://github.com/dso-toolkit/dso-toolkit/issues/1721))
* **core + css + sources + storybook** Label-group en Label component; WCAG verbeteringen (WCAG SC 1.3.1)  ([#1712](https://github.com/dso-toolkit/dso-toolkit/issues/1712))
* **dso-toolkit + css:** Ontmantelen van `.dso-normalize` ([#1749](https://github.com/dso-toolkit/dso-toolkit/issues/1749))
* **dso-toolkit** Nieuwe Homepage etaleren ([#1684](https://github.com/dso-toolkit/dso-toolkit/issues/1684))
* **core:** Label: Bij truncaten gaten opvullen ([#1734](https://github.com/dso-toolkit/dso-toolkit/issues/1734))

### Added
* **css + sources:** Legenda afbeelding toevoegen in Card component ([#1682](https://github.com/dso-toolkit/dso-toolkit/issues/1682))
* **core:** Viewer grid: toegankelijkheid bediening breedte kaartpaneel ([#1708](https://github.com/dso-toolkit/dso-toolkit/issues/1708))

### Deprecated
* **BREAKING: css + storybook + sources:** Button selectors van Bootstrap deprecaten ([#1663](https://github.com/dso-toolkit/dso-toolkit/issues/1663))

## 43.1.0

### Added
* **core + react + sources** `dso-autosuggest` vertraging op loading state ([#1625](https://github.com/dso-toolkit/dso-toolkit/issues/1625))
* **core + sources:** Ozon Content `<Figuur>` omzetten naar `<dso-image-overlay>` ([#1659](https://github.com/dso-toolkit/dso-toolkit/issues/1659))

### Fixed
* **sources:** Form Group Input Number: label lijnt niet met nummer ([#1672](https://github.com/dso-toolkit/dso-toolkit/issues/1672))
* **react** React Storybook: Bij Date Picker worden de actions niet getoond ([#1664](https://github.com/dso-toolkit/dso-toolkit/issues/1664))
* **css:** Als de tekst te lang is dan loopt ie over de 'Hele document bekijken'-knop heen ([#1652](https://github.com/dso-toolkit/dso-toolkit/issues/1652))
* **css:** Viewer Grid: .document-list-item mist margin right voor .dso-document-list-item-type ([#1649](https://github.com/dso-toolkit/dso-toolkit/issues/1649))
* **core** DsoToggletip: Error: button not found ([#1670](https://github.com/dso-toolkit/dso-toolkit/issues/1670))
* **core + css:** Gebruiker kan tekstgrootte niet wijzigen dmv browser-instellingen (WCAG SC 1.4.4) ([#1647](https://github.com/dso-toolkit/dso-toolkit/issues/1647))

### Changed
* **core:** Afbeelding in dso-image-overlay alleen zoomable maken als de afbeelding niet in de container past ([#1695](https://github.com/dso-toolkit/dso-toolkit/issues/1695))

## 43.0.0

### Changed
* **BREAKING: css:** Document Item uitbreiden met container voor regels ([#1657](https://github.com/dso-toolkit/dso-toolkit/issues/1657))\
het element `.dso-document-list-item` omvat het hele item (heading + content). Wrap de huidige content in `.dso-document-list-item-heading` (dit is het grijze vlak). `.dso-document-list-item-content` kan gebruikt worden om content onder de heading te tonen in een wit vlak. ([#1687](https://github.com/dso-toolkit/dso-toolkit/pull/1687))
* **core + css + dso-toolkit:** Formulier stijling overzetten ([#1194](https://github.com/dso-toolkit/dso-toolkit/issues/1194))
* **dso-toolkit + sources + css:** Form Buttons verhuizen naar @dso-toolkit/css ([#1668](https://github.com/dso-toolkit/dso-toolkit/issues/1668))

### Fixed
* **BREAKING: css:** Aanpassing document header ([#1681](https://github.com/dso-toolkit/dso-toolkit/issues/1681))\
`.dso-document-header-type` en `.dso-document-header-owner` horen nu in een `.dso-document-header-owner-wrapper` te staan. Eventuele badges horen nu in een `.dso-document-header-badges` te staan
* **core** Pagination prev/next button niet tonen als `current-page` out of bounds of undefined is ([#1680](https://github.com/dso-toolkit/dso-toolkit/issues/1680))
* **core** Ozon Content: In Storybook markeren als "verwijderd" verschuift de elementen ([#1658](https://github.com/dso-toolkit/dso-toolkit/issues/1658))

### Added
* **dso-toolkit** Helpcentrum voorbeeldpagina's ([#1455](https://github.com/dso-toolkit/dso-toolkit/issues/1455))
* **core + css + dso-toolkit + sources:** List component uitbreiden met `img-list` variant ([#1622](https://github.com/dso-toolkit/dso-toolkit/issues/1622))
* **core + sources:** `dso-ozon-content` uitbreiden met IntloRef ([#1655](https://github.com/dso-toolkit/dso-toolkit/issues/1655))
* **dso-toolkit + sources:** Spinners in knoppen etaleren ([#1690](https://github.com/dso-toolkit/dso-toolkit/issues/1690))
* **core + react + sources** `dso-autosuggest` uitbreiden met not found state ([#1626](https://github.com/dso-toolkit/dso-toolkit/issues/1626))
* **core:** Tree View: Scroll to item ([#1434](https://github.com/dso-toolkit/dso-toolkit/issues/1434))
* **core + react:** Lange labels kunnen afbreken. `dso-label` is uitgebreid met het `truncate` attribuut. Labels breken hier af en kunnen volledig getoond worden door op de tekst te hoveren. ([#1314](https://github.com/dso-toolkit/dso-toolkit/issues/1314))
* **core** `dso-tooltip` sluiten met escape knop ([#1689](https://github.com/dso-toolkit/dso-toolkit/issues/1689))

## 42.0.0

### Changed
* **BREAKING: core + sources:** Header: Removed `menuItemClick` event emitter. Added `headerClick` event emitter, deze emit wanneer de gebruiker op een menu item, profiel link, user home, login/logout klikt. Het navigeren (anchor) wordt niet door het component met event.preventDefault() afgevangen. Fixed: Als er geen menu items zijn toont de overige functionaliteit niet. ([#1669](https://github.com/dso-toolkit/dso-toolkit/issues/1669))
* **BREAKING: core + sources:** Header: Login and Logout renderen als `<button>` wanneer er geen url is opgegeven. `is-logged-in` is vervangen met `auth-status: 'none' | 'loggedOut' | 'loggedIn'` ([#1662](https://github.com/dso-toolkit/dso-toolkit/issues/1662))
* **sources:** Content-security-policy issue met SVG spritesheet voor iconen met style="fill: #hex;" ([#1676](https://github.com/dso-toolkit/dso-toolkit/issues/1676))

### Removed
* **BREAKING: core + css + dso-toolkit + sources:** Conclusion definitief verwijderen ([#1643](https://github.com/dso-toolkit/dso-toolkit/issues/1643))

## 41.0.1

### Fixed
* **react:** `@dso-toolkit/react` heeft verkeerde `@dso-toolkit/core` peerDependency ([#1673](https://github.com/dso-toolkit/dso-toolkit/issues/1673))

## 41.0.0

### Changed
* **BREAKING: css + sources:** Form Group: Search Bar naar @dso-toolkit/css: ([#1614](https://github.com/dso-toolkit/dso-toolkit/issues/1614)) **Class `dso-filter` is hernoemd naar `dso-form-group-search-bar` ([#1642](https://github.com/dso-toolkit/dso-toolkit/pull/1642))**
* **BREAKING: core + react:** Pagination: bugfix: Vorige en volgende pagina emitten altijd de eerste en laatge pagina. Changed: Het navigeren (anchor) wordt niet meer door het component met event.preventDefault(). Added: selectPage event emit nu `isModifiedEvent` wanneer een pagina is geselecteerd met een modifier key (Ctrl/Alt/Shift/Meta) ([#1667](https://github.com/dso-toolkit/dso-toolkit/issues/1667))
* **dso-toolkit + sources + css:** `.dso-justify-form-groups` onderbrengen in @dso-toolkit/css ([#1646](https://github.com/dso-toolkit/dso-toolkit/issues/1646))
* **css:** Info button staat niet op dezelfde regel als het label over twee regels loopt ([#1623](https://github.com/dso-toolkit/dso-toolkit/issues/1623))

## 40.1.0

### Added
* **core + react:** Pagination Web Component ([#1638](https://github.com/dso-toolkit/dso-toolkit/issues/1638))
* **core + sources:** dso-tooltip voorzien van positioning strategy parameter ([#1641](https://github.com/dso-toolkit/dso-toolkit/issues/1641))
* **core**: `dso-ozon-content` met prefix en suffix ([#1628](https://github.com/dso-toolkit/dso-toolkit/issues/1628))

### Fixed
* **core:** Datepicker bugs: Backspace zet cursor soms onterecht aan het einde van de input, MacOS Cmd + v en soortgelijke commands worden afgebroken ([#1597](https://github.com/dso-toolkit/dso-toolkit/issues/1597))

### Changed
* **css** `dso-icons.svg`: Inline `<style>` elementen met `color: <kleur>` vervangen met `fill="<kleur>"` tbv. Content-security-policy issue met SVG spritesheet voor iconen ([#1600](https://github.com/dso-toolkit/dso-toolkit/issues/1600))
* **dso-toolkit + css:** packages\dso-toolkit\src\styles\mixins\_grid.scss mergen met packages\sources\src\styling\grid\grid.scss ([#1644](https://github.com/dso-toolkit/dso-toolkit/issues/1644))
* **dso-toolkit + css:** Component "Tabs" verhuizen naar @dso-toolkit/css ([#1645](https://github.com/dso-toolkit/dso-toolkit/issues/1645))

## 40.0.0

### Added
* **core:** dso-header logout link verrijken met logoutClick event ([#1605](https://github.com/dso-toolkit/dso-toolkit/issues/1605))

### Deprecated
* **BREAKING: dso-toolkit:** Conclusion ([#1624](https://github.com/dso-toolkit/dso-toolkit/issues/1624))

### Added
* **BREAKING: core:** Nieuw component `<dso-responsive-element />` ([#1456](https://github.com/dso-toolkit/dso-toolkit/issues/1456)) **Zie markup voorschriften van Viewer Grid. De componenten `.dso-tile-grid`, `.dso-document-list` en `.dso-document-list-item` moeten nu expliciet gebruik maken van `<dso-reponsive-element>`.**

### Changed
* **css + sources:** Accordion button en link implementatie etaleren ([#1481](https://github.com/dso-toolkit/dso-toolkit/issues/1481))
* **dso-toolkit + css:** Form Group: Confirm naar @dso-toolkit/css ([#1611](https://github.com/dso-toolkit/dso-toolkit/issues/1611))
* **dso-toolkit + sources + css:** Header margins in legends aanpassen ([#1572](https://github.com/dso-toolkit/dso-toolkit/issues/1572))
* **dso-toolkit + css:** Form Group: Select verhuizen naar @dso-toolkit/css ([#1615](https://github.com/dso-toolkit/dso-toolkit/issues/1615))
* **dso-toolkit + css:** Form Group: Static verhuizen naar @dso-toolkit/css ([#1616](https://github.com/dso-toolkit/dso-toolkit/issues/1616))
* **dso-toolkit + css:** Form Group: Textarea verhuizen naar @dso-toolkit/css ([#1617](https://github.com/dso-toolkit/dso-toolkit/issues/1617))
* **dso-toolkit + css:** Form Group: Input Number naar @dso-toolkit/css ([#1613](https://github.com/dso-toolkit/dso-toolkit/issues/1613))
* **dso-toolkit + css:** Form Group: Files naar @dso-toolkit/css ([#1612](https://github.com/dso-toolkit/dso-toolkit/issues/1612))

### Fixed
* **dso-toolkit + core:** `dso-info` in `.formgroup.dso-radios, .form-group.dso-checkboxes` mist `aria-describedby` ([#1399](https://github.com/dso-toolkit/dso-toolkit/issues/1399))
* **core:** Map controls: onjuist toetsenbord gedrag keuzerondjes ([#1573](https://github.com/dso-toolkit/dso-toolkit/issues/1573))
* **sources:** Anchor states en Tile Active zijn inconsistent ([#1368](https://github.com/dso-toolkit/dso-toolkit/issues/1368))

## 39.0.0

### Added
**react**: Support voor `react@^18.2.0`, `react-dom@^18.2.0` `leaflet@1.8.0`, `react-leaflet@^4.0.0` en `@react-leaflet/core@^2.0.0` ([#1579](https://github.com/dso-toolkit/dso-toolkit/issues/1579))

### Changed
* **dso-toolkit + sources:** Definition list marge tussen dd + dt's verkleinen naar 8px ([#1565](https://github.com/dso-toolkit/dso-toolkit/issues/1565))
* **dso-toolkit + sources:** Woordafbreking alleen als deze niet op een eigen regel past ([#1585](https://github.com/dso-toolkit/dso-toolkit/issues/1585))
* **BREAKING: core + sources:** Update Documentheader ([#1515](https://github.com/dso-toolkit/dso-toolkit/issues/1515)) **Story `with search results` opgeknipt in 3 losse stories; `Filterblok`, `Document Header`, `Document Item` ([#1599](https://github.com/dso-toolkit/dso-toolkit/pull/1599))**

### Fixed
* **core:** Controls in verborgen Map Controls paneel met toetsenbord focus bereikbaar ([#1574](https://github.com/dso-toolkit/dso-toolkit/issues/1574))

## 38.1.1

### Fixed
* **core:** `error TS2304: Cannot find name 'MainSize'` ([#1598](https://github.com/dso-toolkit/dso-toolkit/issues/1598))

### Changed
* **dso-toolkit + css:** Form: "Radios" verhuizen naar @dso-toolkit/css + Storybook ([#1560](https://github.com/dso-toolkit/dso-toolkit/issues/1560))

## 38.1.0

### Added
* **sources + core:** dso-viewer-grid: Initiële breedte van het linkerpaneel "main" instelbaar ([#1556](https://github.com/dso-toolkit/dso-toolkit/issues/1556))
* **core:** dso-ozon-content met `[interactive]` als interactief element visualiseren + click event emitten ([#1569](https://github.com/dso-toolkit/dso-toolkit/issues/1569))

### Changed
* **dso-toolkit + css:** Form: "Checkboxes" verhuizen naar @dso-toolkit/css + Storybook ([#1559](https://github.com/dso-toolkit/dso-toolkit/issues/1559))
* **dso-toolkit + css:** Overblijfselen "Search Bar" verhuizen naar `@dso-toolkit/css` ([#1466](https://github.com/dso-toolkit/dso-toolkit/issues/1466))
* **dso-toolkit:** NPM dependency `jquery-pjax` van een versie voorzien ([#1594](https://github.com/dso-toolkit/dso-toolkit/issues/1594))

### Fixed
* **core:** Dropdown menu sluit niet meer bij selecteren van item ([#1580](https://github.com/dso-toolkit/dso-toolkit/issues/1580))
* **css + dso-toolkit + sources:** Shopping Cart 'non-collapsable' variant toevoegen ([#1581](https://github.com/dso-toolkit/issues/1581))
* **core:** @dso-toolkit/core "focus-trap" is onterecht een devDependency ([#1591](https://github.com/dso-toolkit/issues/1591))

## 38.0.0

### Added
* **sources + core:** Autosuggest loading state toevoegen ([#1582](https://github.com/dso-toolkit/dso-toolkit/issues/1582))

### Changed
* **BREAKING: dso-toolkit + css + sources:** Wijziging ondermarges dso-rich-content en highlightbox ([#1558](https://github.com/dso-toolkit/dso-toolkit/issues/1558)) **Markup changes, see PR ([#1571](https://github.com/dso-toolkit/dso-toolkit/pull/1571))**
* **core:** WCAG verbeteringen voor helpcenter-panel ([#1577](https://github.com/dso-toolkit/dso-toolkit/issues/1577))

### Fixed
* **BREAKING: css + core + dso-toolkit + sources:** Toegankelijkheidsissues met tooltip en toggletip ([#1548](https://github.com/dso-toolkit/dso-toolkit/issues/1548)) **Markup changes, see PR ([#1578](https://github.com/dso-toolkit/dso-toolkit/pull/1578))**

## 37.0.0

### Added
* **core:** `<dso-ozon-content inline>` en ondersteuning voor `<Opschrift>` ([#1530](https://github.com/dso-toolkit/dso-toolkit/issues/1530))
* **core:** `<dso-ozon-content deleted>` voor het markeren van verwijderde content ([#1518](https://github.com/dso-toolkit/dso-toolkit/issues/1518))
* **sources + dso-toolkit + css + core:** Badge; `badge-outline` toevoegen ([#1534](https://github.com/dso-toolkit/dso-toolkit/issues/1534))

### Removed
* **BREAKING: css:** .input-group verwijderen ([#1462](https://github.com/dso-toolkit/dso-toolkit/issues/1462))
* **dso-toolkit + css + core:** sr-only tekst uit badges verwijderen ([#1570](https://github.com/dso-toolkit/dso-toolkit/issues/1570))

### Fixed
* **BREAKING: dso-toolkit + css:** Shopping cart: ontbrekend aria-expanded attribuut op button ([#1511](https://github.com/dso-toolkit/dso-toolkit/issues/1511)) **Markup changes, see PR ([#1562](https://github.com/dso-toolkit/dso-toolkit/pull/1562))**
* **css:** Accordion: overflow: hidden van section-handle af ([#1522](https://github.com/dso-toolkit/dso-toolkit/issues/1522))

### Changed
* **dso-toolkit + css:** Form verhuizen naar `@dso-toolkit/css` ([#1461](https://github.com/dso-toolkit/dso-toolkit/issues/1461))
* **css + core + dso-toolkit + sources:** dso-icon heeft relatieve maatvoering ([#1542](https://github.com/dso-toolkit/dso-toolkit/issues/1542))
* **css + core + dso-toolkit + sources:** Step counter icoon moet op bosgroen staan ([#1557](https://github.com/dso-toolkit/dso-toolkit/issues/1557))
* **dso-toolkit + css:** Uitbreiding Shopping Cart met functie 'alles verwijderen' ([#1510](https://github.com/dso-toolkit/dso-toolkit/issues/1510))
* **dso-toolkit + css:** Shopping cart: labels knoppen ([#1512](https://github.com/dso-toolkit/dso-toolkit/issues/1512))

## 36.3.0

### Added
* **core:** Viewer Grid: Resize buttons emitten `sizeChangeEvent` ([#1553](https://github.com/dso-toolkit/dso-toolkit/issues/1553))

## 36.2.0

### Added
* **dso-toolkit:** Card Panel als patroon etaleren bij voorbeeldpagina's ([#1539](https://github.com/dso-toolkit/dso-toolkit/issues/1539))

### Fixed
* **dso-toolkit:** Correctie alt attributen in img tags voor whitebox en tile ([#1540](https://github.com/dso-toolkit/dso-toolkit/issues/1540))
* **core:** Accessibility issues na package updates ([#1532](https://github.com/dso-toolkit/dso-toolkit/issues/1532))
* **core:** Date Picker forceert ruimte voor kalender ([#1324](https://github.com/dso-toolkit/dso-toolkit/issues/1324))

### Changed
* **css:** Cards marge heading verkleinen ([#1514](https://github.com/dso-toolkit/dso-toolkit/issues/1514))
* **css + dso-toolkit:** Modal verhuizen naar `@dso-toolkit/css` ([#1463](https://github.com/dso-toolkit/dso-toolkit/issues/1463))

## 36.1.0

### Added
* **dso-toolkit:** Illustraties helpcentrum ([#1535](https://github.com/dso-toolkit/dso-toolkit/issues/1535))

### Fixed
* **react:** Update `@dso-toolkit/react` peer dependency `"@dso-toolkit/core": "*"` naar laatste versie ([#1545](https://github.com/dso-toolkit/dso-toolkit/issues/1545))
* **css:** Paragraaf in Card heading zorgt voor overbodige marge ([#1513](https://github.com/dso-toolkit/dso-toolkit/issues/1513))
* **core:** `@stencil/core` als dependency opnemen ([#1546](https://github.com/dso-toolkit/dso-toolkit/issues/1546))

## 36.0.0

### Added
* **css + core + dso-toolkit + sources:** Z-index register ([#1429](https://github.com/dso-toolkit/dso-toolkit/issues/1429))
* **sources:** Contrast mode styling radiobuttons en checkboxes ([#1521](https://github.com/dso-toolkit/dso-toolkit/issues/1521))
* **css + sources:** Nieuw component "Button row" ([#1492](https://github.com/dso-toolkit/dso-toolkit/issues/1492))

### Fixed
* **core:** dso-ozon-content toont geen noten ([#1529](https://github.com/dso-toolkit/dso-toolkit/issues/1529))

### Changed
* **dso-toolkit:** Component button row toevoegen aan Voorbeeldpagina's ([#1493](https://github.com/dso-toolkit/dso-toolkit/issues/1493))
* **core:** Look en feel Tree View aangepast. ([#1508](https://github.com/dso-toolkit/dso-toolkit/issues/1508))
* **all:** Package updates ([#1500](https://github.com/dso-toolkit/dso-toolkit/issues/1500))
* **core:** Ozon Content: Noten "Description" vervangen met "Toggle Noot" compositie ([#1288](https://github.com/dso-toolkit/dso-toolkit/issues/1288))
* **core + sources:** Header component uitbreiden met MenuItemClick event ([#1525](https://github.com/dso-toolkit/dso-toolkit/issues/1525))
* **core + sources:** Variant van Header zonder menu. ([#1491](https://github.com/dso-toolkit/dso-toolkit/issues/1491))

### Removed
* **BREAKING: css:** Removed Description variant `note` ([#1288](https://github.com/dso-toolkit/dso-toolkit/issues/1288))

## 35.0.0

### Added
* **BREAKING: core:** `<dso-ozon-content />` XML support 🎉 ([#1390](https://github.com/dso-toolkit/dso-toolkit/issues/1390))
* **css:** Nieuw component "Tile Grid" en "Tile" uitgebreid met variant "theme" ([#1443](https://github.com/dso-toolkit/dso-toolkit/issues/1443))
* **core:** Nieuw component "Image Overlay": `<dso-image-overlay>` ([#1444](https://github.com/dso-toolkit/dso-toolkit/issues/1444))
* **core:** Autosuggest uitbreiding voor verwijzing naar object bij suggestie ([#1494](https://github.com/dso-toolkit/dso-toolkit/issues/1494))

### Changed
* **css + dso-toolkit + sources:** "Rich Content" verhuizen naar `@dso-toolkit/sources` ([#1465](https://github.com/dso-toolkit/dso-toolkit/issues/1465))
* **css + core + dso-toolkit:** "Row Equal Heights" verhuizen naar `@dso-toolkit/css`. ([#1459](https://github.com/dso-toolkit/dso-toolkit/issues/1459))

### Fixed
* **sources:** Storybook assets worden niet gebundled bij het builden ([#1520](https://github.com/dso-toolkit/dso-toolkit/issues/1520))

## 34.2.1

De change uit GitHub issue [#1472](https://github.com/dso-toolkit/dso-toolkit/issues/1472) "Vertical margin lijsten en Definition List optimalisatie" is in deze release opnieuw geïmplementeerd.

### Fixed
* **css:** List Group within Rich Content has extra left padding, regression in 34.2.0 ([#1503](https://github.com/dso-toolkit/dso-toolkit/issues/1503))

## 34.2.0

### Improvements
* **core + dso-toolkit:** Header verbeteringen ([#1457](https://github.com/dso-toolkit/dso-toolkit/issues/1457))
* **css:** Vertical margin lijsten en Definition List optimalisatie ([#1472](https://github.com/dso-toolkit/dso-toolkit/issues/1472))

### Added
* **css + dso-toolkit:** Navigation block - Link list in `<nav>` ([#1454](https://github.com/dso-toolkit/dso-toolkit/issues/1454))
* **core:** Viewer Grid - Filterpaneel ([#1445](https://github.com/dso-toolkit/dso-toolkit/issues/1445))
* **core:** Toelichting kaartlaag in Map Controls altijd initieel gesloten weergeven ([#1479](https://github.com/dso-toolkit/dso-toolkit/issues/1479))

### Changed
* **core:** Header spec "should show/remove overflowmenu" tijdelijk uitschakelen ([#1502](https://github.com/dso-toolkit/dso-toolkit/issues/1502))

### Fixed
* **sources:** dso-icon in button size moet 24px zijn ([#1486](https://github.com/dso-toolkit/dso-toolkit/issues/1486))

## 34.1.0

### Changed
* **core:** Sticky resize knoppen voor viewer grid ([#1373](https://github.com/dso-toolkit/dso-toolkit/issues/1373))
* **css + dso-toolkit + sources:** CSS Component Shopping Cart verhuizing ([#1253](https://github.com/dso-toolkit/dso-toolkit/issues/1253))

### Documentation
* **dso-toolkit:** Documentatie Label, Datepicker en paginatitel update ([#1469](https://github.com/dso-toolkit/dso-toolkit/issues/1469))

### Fixed
* **core:** Afmetingen van viewer grid panelen en animaties daartussen ([#1451](https://github.com/dso-toolkit/dso-toolkit/issues/1451))
* **dso-toolkit:** Form "Files" .dso-primary heeft geen zichtbare focus ([#1453](https://github.com/dso-toolkit/dso-toolkit/issues/1453))
* **css:** Card List heeft boven en onder geen border + `chevron-right` lijnt niet met linktekst ([#1452](https://github.com/dso-toolkit/dso-toolkit/issues/1452))
* **core + react:** Date Picker direction="left" werkt niet ([#1475](https://github.com/dso-toolkit/dso-toolkit/issues/1475))
* **core + react:** Date Picker invoer via input geeft geen fout bij datum buiten opgegeven range ([#1482](https://github.com/dso-toolkit/dso-toolkit/issues/1482))
* **core + react:** Date Picker invoer via input geeft geen fout bij niet toegestane karakters ([#1482](https://github.com/dso-toolkit/dso-toolkit/issues/1482))
* **core + react:** Date Picker invoer via input moet niet toegestane karakters blokkeren ([#1482](https://github.com/dso-toolkit/dso-toolkit/issues/1482))
* **core:** Kaartlagen in MapControls is niet scrollbaar ([#1478](https://github.com/dso-toolkit/dso-toolkit/issues/1478))

## 34.0.0

### Added
* Toelichting bij Layers in MapControls ([#1432](https://github.com/dso-toolkit/dso-toolkit/issues/1432))

### Changed
* **BREAKING: core + css + sources:** Viewer Grid als Web Component ([#1403](https://github.com/dso-toolkit/dso-toolkit/issues/1403)). **Let op:** Het HTML/CSS component `.dso-viewer-grid` is niet meer beschikbaar.
* **BREAKING: sources:** CSS Component Image varianten `img-rounded` en `img-thumbnail` deprecated ([#1188](https://github.com/dso-toolkit/dso-toolkit/issues/1188))
* **BREAKING: css + dso-toolkit + sources:** CSS Component List verhuizing ([#1397](https://github.com/dso-toolkit/dso-toolkit/issues/1397))
  De volgende selectors zijn niet meer beschikbaar:
  * `a.list-group-item`
  * `button.list-group-item`
  * `.list-group-item.disabled` en `.list-group-item.active`
  * `.list-group-item-heading` en `.list-group-item-text`
  * `.list-group-item-success`, `.list-group-item-info`, `.list-group-item-warning`, `.list-group-item-danger`
* **dso-toolkit:** Voorbeeldpagina conclusie Vergunningcheck aanpassen 'Opslaan in Mijn Omgevingswet' ([#1430](https://github.com/dso-toolkit/dso-toolkit/issues/1430))
* **css + dso-toolkit + sources:** CSS Component Pagination verhuizing ([#1254](https://github.com/dso-toolkit/dso-toolkit/issues/1254))
* **dso-toolkit:** Validatie bij verplichte confirmatie checkbox aanpassen ([#1420](https://github.com/dso-toolkit/dso-toolkit/issues/1420))
* Stylelint ([#1437](https://github.com/dso-toolkit/dso-toolkit/issues/1437))

### Fixed
* **core:** Tree View: Lange labels vallen onder caret ([#1433](https://github.com/dso-toolkit/dso-toolkit/issues/1433))
* **core:** Map Controls bevat een `form` zonder submit button ([#1426](https://github.com/dso-toolkit/dso-toolkit/issues/1426))
* **core:** Web Component `dso-info` kruis in sluitenknop heeft dezelfde kleur als achtergrond ([#1449](https://github.com/dso-toolkit/dso-toolkit/issues/1449))

## 33.3.0

### Added
* **core + dso-toolkit + sources:** Web Component Header ([#1404](https://github.com/dso-toolkit/dso-toolkit/issues/1404))

### Fixed
* **core:** Date Picker met shadowRoot is met extern label element niet toegankelijk ([#1164](https://github.com/dso-toolkit/dso-toolkit/issues/1164))
* **core + sources:** Map Buttons visual fixes ([#1412](https://github.com/dso-toolkit/dso-toolkit/issues/1412))

### Changed
* **css + dso-toolkit:** Accordion bevindingen en verbeteringen ([#1419](https://github.com/dso-toolkit/dso-toolkit/issues/1419))
* **dso-toolkit:** Search bar: verwijderen varianten zonder label ([#1239](https://github.com/dso-toolkit/dso-toolkit/issues/1239))
* **core + css + dso-toolkit + sources:** Verbeteringen Tooltip en Toggletip ([#1362](https://github.com/dso-toolkit/dso-toolkit/issues/1362))
* **core + sources:** Map Controls layers uitgebreid met `disabled` state ([#1406](https://github.com/dso-toolkit/dso-toolkit/issues/1406))

## 33.2.0

### Added
* **css + dso-toolkit + sources:** CSS Component Navbar ([#1252](https://github.com/dso-toolkit/dso-toolkit/issues/1252))
* **dso-toolkit:** Voorbeeldpagina's Mijn Omgevingsloket ([#1307](https://github.com/dso-toolkit/dso-toolkit/issues/1307))
* **dso-toolkit:** Voorbeeldpagina: Stelselcatalogus Begrip ([#1407](https://github.com/dso-toolkit/dso-toolkit/issues/1407))
* **core + react + sources:** Autosuggest: events dsoSearch en dsoSelect ([#1415](https://github.com/dso-toolkit/dso-toolkit/issues/1415))

### Fixed
* **core + sources:** Datepicker bugs: Backspace leegt veld, min max in storybook ([#1395](https://github.com/dso-toolkit/dso-toolkit/issues/1395))
* **core:** Autosuggest escape selecteert onterecht de eerste suggestie ([#1411](https://github.com/dso-toolkit/dso-toolkit/issues/1411))

### Changed
* **dso-toolkit:** Toekomstbestendig logo ([#1296](https://github.com/dso-toolkit/dso-toolkit/issues/1296))
* **core + dso-toolkit + css:** Icon only buttons moeten sr-only hebben ([#1210](https://github.com/dso-toolkit/dso-toolkit/issues/1210)) **See PR ([#1413](https://github.com/dso-toolkit/dso-toolkit/pull/1413))**
* **dso-toolkit:** Voorbeeldpagina: Vergunningcheck Conclusie ([#1396](https://github.com/dso-toolkit/dso-toolkit/issues/1396))

## 33.1.0

### Added
* **css:** Accordion tests ([#1192](https://github.com/dso-toolkit/dso-toolkit/issues/1192))
* **css + dso-toolkit + sources:** Lange lijsten in definition list tonen als kolommen ([#1378](https://github.com/dso-toolkit/dso-toolkit/issues/1378))

### Fixed
* **css:** Verbeteren viewer document-header en document-list-item ([#1392](https://github.com/dso-toolkit/dso-toolkit/issues/1392))

## 33.0.0

### Fixed
* **core:** Keydown en focusout events op Dropdown Menu en Toggletip Web Components in Safari ([#1379](https://github.com/dso-toolkit/dso-toolkit/issues/1379))
* **css + dso-toolkit + sources:** Input-type number moet altijd gelabeled zijn ([#1386](https://github.com/dso-toolkit/dso-toolkit/issues/1386))
* **dso-toolkit:** Percy SDK is unsupported ([#1360](https://github.com/dso-toolkit/dso-toolkit/issues/1360))

### Changed
* **BREAKING: core:** Tree View items dienen een "selected" en een "active" state te ondersteunen ([#1349](https://github.com/dso-toolkit/dso-toolkit/issues/1349))

## 32.2.0

### Added
* **css:** Card Grid ([#1216](https://github.com/dso-toolkit/dso-toolkit/issues/1216))
* **css:** Accordion redesign ([#1280](https://github.com/dso-toolkit/dso-toolkit/issues/1280))

## 32.1.0

### Added
* **core + css + dso-toolkit + sources:** Nieuwe 'conclusie' iconen toevoegen ([#1375](https://github.com/dso-toolkit/dso-toolkit/issues/1375))
* **core + sources:** Eerste (poc) versie helpcenter paneel + knop ([#1376](https://github.com/dso-toolkit/dso-toolkit/issues/1376))

### Changed
* **dso-toolkit + sources:** Aanpassen DSO-icon "municipality" ([#1380](https://github.com/dso-toolkit/dso-toolkit/issues/1380))

## 32.0.0

### Added
* **css:** document-header en document-list-item in dso-viewer-grid main panel #1308 ([#1308](https://github.com/dso-toolkit/dso-toolkit/issues/1308))
* **css:** Filterblok component ([#1323](https://github.com/dso-toolkit/dso-toolkit/issues/1323))
* **css:** Cards optioneel checkable maken ([#1294](https://github.com/dso-toolkit/dso-toolkit/issues/1294))

### Fixed
* **dso-toolkit + sources:** Placeholder tekst buiten inputs in Safari ([#1364](https://github.com/dso-toolkit/dso-toolkit/issues/1364))
* **dso-toolkit:** Fractal dev omgeving watcht files uit packages/css niet ([#1370](https://github.com/dso-toolkit/dso-toolkit/issues/1370))

### Changed
* Node 16 ([#1359](https://github.com/dso-toolkit/dso-toolkit/issues/1359))
* **dso-toolkit + sources:** Standaard $grijs-5 als grijze achtergrond ([#1363](https://github.com/dso-toolkit/dso-toolkit/issues/1363))

### Removed
* **dso-toolkit:** Treeview deprecaten ([#1351](https://github.com/dso-toolkit/dso-toolkit/issues/1351))

## 31.1.1

### Fixed
* **core:** Verwijzing naar `@dso-toolkit/sources` ([#1361](https://github.com/dso-toolkit/dso-toolkit/issues/1361))

## 31.1.0

### Added
* **css + core + react:** Labels: Uitbreiden met symbolen ([#1313](https://github.com/dso-toolkit/dso-toolkit/issues/1313))
* **core + css + dso-toolkit + sources:** Info button "secondary" styling ([#1301](https://github.com/dso-toolkit/dso-toolkit/issues/1301))
* **core:** Tree View: Klikken op een item dient de roving tabindex naar dat item te verplaatsen ([#1348](https://github.com/dso-toolkit/dso-toolkit/issues/1348))

### Changed
* **css + dso-toolkit:** Select in context-container ([#1341](https://github.com/dso-toolkit/dso-toolkit/issues/1341))
* **core + react + sources:** Date Picker voorzien van autofocus attribuut ([#1327](https://github.com/dso-toolkit/dso-toolkit/issues/1327))
* **core:** Date Picker emit Enter keydown event van nested input ([#1328](https://github.com/dso-toolkit/dso-toolkit/issues/1328))
* **all:** NPM audit vulnerabilities package updates ([#1310](https://github.com/dso-toolkit/dso-toolkit/issues/1310))
* **core:** Noten werken niet in Ozon content type "Opschrift" ([#1346](https://github.com/dso-toolkit/dso-toolkit/issues/1346))

### Fixed
* **core:** Date picker: label sluitknopje ([#1334](https://github.com/dso-toolkit/dso-toolkit/issues/1334))
* **core:** Date Picker geeft geen event bij foutieve invoer ([#1326](https://github.com/dso-toolkit/dso-toolkit/issues/1326))
* **core:** Tree View: toetsenbordinteractie werkt niet met nvda ([#1342](https://github.com/dso-toolkit/dso-toolkit/issues/1342))
* **core + css + react + sources + dso-toolkit:** External link in banner of alert krijgt groen icoontje ([#1295](https://github.com/dso-toolkit/dso-toolkit/issues/1295))

## 31.0.0

### Added
* **core + react + dso-toolkit + sources:** Toggletip met interactieve elementen ([#1297](https://github.com/dso-toolkit/dso-toolkit/issues/1297))
* **core + react + sources:** Tree View Web Component ([#552](https://github.com/dso-toolkit/dso-toolkit/issues/552))

### Fixed
* **sources:** Anchor link styling op gekleurde achtergrond niet gelijk ([#1281](https://github.com/dso-toolkit/dso-toolkit/issues/1281))
* **dso-toolkit:** Toegankelijke helpteksten, toelichtingen en validatiefoutmeldingen ([#1238](https://github.com/dso-toolkit/dso-toolkit/issues/1238))
* **core + sources:** AutoSuggest; Highlighter breekt op reguliere expressie ([#1332](https://github.com/dso-toolkit/dso-toolkit/issues/1332))
* **BREAKING: css + dso-tookit:** Gedrag Context Component bij lange labels en/of grotere interactieve onderdelen ([#1274](https://github.com/dso-toolkit/dso-toolkit/issues/1274))
* **react:** React Storybook key errors ([#1343](https://github.com/dso-toolkit/dso-toolkit/issues/1343))

### Documentation
* **dso-toolkit:** Herschrijven navigatie en sub-navigatie documentatie ([#1284](https://github.com/dso-toolkit/dso-toolkit/issues/1284))

## 30.1.0

### Changed
* **core:** dso-ozon-content component: Noten uit Ozon API hebben nieuwe markup ([#1330](https://github.com/dso-toolkit/dso-toolkit/issues/1330))

### Fixed
* **core:** Suggesties van Autosuggest Web Component worden onder andere HTML elementen getoond ([#1322](https://github.com/dso-toolkit/dso-toolkit/issues/1322))
* **core:** Date Picker hanteert verkeerde dateformat ([#1325](https://github.com/dso-toolkit/dso-toolkit/issues/1325))
* **core:** Autosuggest moet niet de value van het slotted input element wijzigen ([#1329](https://github.com/dso-toolkit/dso-toolkit/issues/1329))

## 30.0.0

### Changed
* **BREAKING: core + react:** Autosuggest Web Component API refactor ([#1315](https://github.com/dso-toolkit/dso-toolkit/issues/1315))
* **dso-toolkit + css:** Search Bar styling naar @dso-toolkit/css ([#1316](https://github.com/dso-toolkit/dso-toolkit/issues/1316))

### Fixed
* **css:** Autosuggest in Search Bar zorgt ervoor dat Search Bar elementen verkeerd uitlijnen ([#1318](https://github.com/dso-toolkit/dso-toolkit/issues/1318))

## 29.0.1

### Fixed
* **core:** Soms werken noten niet ([#1311](https://github.com/dso-toolkit/dso-toolkit/issues/1311))
* **core:** Initializatie van Autosuggest Web Component gaat onterecht fout omdat er een error wordt gegooid in connectedCallback() ([#1312](https://github.com/dso-toolkit/dso-toolkit/issues/1312))

## 29.0.0

### Added
* **css:** Layout Viewer ([#1279](https://github.com/dso-toolkit/dso-toolkit/issues/1279))
* **core:** Het Ozon Content component moet anchors met fully qualified URL's negeren en door de browser laten afhandelen ([#1309](https://github.com/dso-toolkit/dso-toolkit/issues/1309))
* **css + core:** Nieuw icoon "location-search" en "measurement" ([#1306](https://github.com/dso-toolkit/dso-toolkit/issues/1306))
* **css + dso-toolkit + sources:** Nieuw typografisch component: subtitel ([#1272](https://github.com/dso-toolkit/dso-toolkit/issues/1272))

### Changed
* **BREAKING: all packages**. Update dependencies ([#1290](https://github.com/dso-toolkit/dso-toolkit/issues/1290)). Overgestapt van `node-sass` naar `sass` (Dart Sass). **stylesheets zijn niet meer node-sass compatible**
* **BREAKING: react + react-leaflet:** React dependencies van de hele DSO Toolkit ophogen naar `^17.0.2` ([#1305](https://github.com/dso-toolkit/dso-toolkit/issues/1305)).

## 28.0.2

### Fixed
* **react:** `@dso-toolkit/react` wordt niet gebuild maar wel gepublished en heeft dus geen `/dist` directory ([#1303](https://github.com/dso-toolkit/dso-toolkit/issues/1303))

## 28.0.1

### Fixed
* `@dso-toolkit/core` Autosuggest heeft impliciet een typing dependency op "react" ([#1298](https://github.com/dso-toolkit/dso-toolkit/issues/1298))

## 28.0.0

### Added
* **dso-toolkit:** "Progress" variant van Modal ([#1269](https://github.com/dso-toolkit/dso-toolkit/issues/1269))
* **css + dso-toolkit + sources:** Nieuwe variant "note" voor Description ([#1271](https://github.com/dso-toolkit/dso-toolkit/issues/1271))
* **core:** Ozon content component ([#1287](https://github.com/dso-toolkit/dso-toolkit/issues/1287))
* **dso-toolkit + core + css:** Filterblok compositie als patroon, Label uitgebreid met heldere variant (`bright`) ([#1278](https://github.com/dso-toolkit/dso-toolkit/issues/1278)) **See PR ([#1289](https://github.com/dso-toolkit/dso-toolkit/pull/1289))**

### Changed
* **dso-toolkit:** Whitebox en Tile presenteren op eigen pagina's ([#1273](https://github.com/dso-toolkit/dso-toolkit/issues/1273))
* **BREAKING: css + dso-toolkit + sources:** cards component uitbreiden/aanpassen ([#1132](https://github.com/dso-toolkit/dso-toolkit/issues/1132)) **Markup changes, see PR ([#1282](https://github.com/dso-toolkit/dso-toolkit/pull/1282))**

## 27.4.0

### Added
* **core + react + sources:** Interactieve zoeksuggesties aanbieden als Web Component ([#1158](https://github.com/dso-toolkit/dso-toolkit/issues/1158))
* **dso-toolkit + sources + css:** CSS Component List Button ([#1250](https://github.com/dso-toolkit/dso-toolkit/issues/1250))

### Changes
* **dso-toolkit:** Naamswijziging in voorbeelddata ([#1268](https://github.com/dso-toolkit/dso-toolkit/issues/1268))

### Documentation
* **dso-toolkit:** Fixed: In kleurdocumentatie heeft mauve de verkeerde kleurcode ([#1276](https://github.com/dso-toolkit/dso-toolkit/issues/1276))

## 27.3.0

### Added
* **core + css + dso-toolkit + react + sources:** Checkbox voorzien van indeterminate state ([#1185](https://github.com/dso-toolkit/dso-toolkit/issues/1185))

### Fixed

* **dso-toolkit + sources:** Visited state in navigatiewerkvormen mag visueel niet zichtbaar zijn ([#1263](https://github.com/dso-toolkit/dso-toolkit/issues/1263))

## 27.2.0

### Added
* **dso-toolkit + sources + css:** CSS Component Application Heading ([#1251](https://github.com/dso-toolkit/dso-toolkit/issues/1251))
* **dso-toolkit + sources + css:** CSS Component Context ([#1191](https://github.com/dso-toolkit/dso-toolkit/issues/1191))

## 27.1.0

### Fixed
* Dropdown button ARIA bugfixes ([#1231](https://github.com/dso-toolkit/dso-toolkit/issues/1231))
* Button placements in tabellen en rijen zijn veranderd ([#1255](https://github.com/dso-toolkit/dso-toolkit/issues/1255))
* Vergeten Button stylings corrigeren ([#1256](https://github.com/dso-toolkit/dso-toolkit/issues/1256))
* Nieuwe button implementatie verwerken in voorbeeld pagina's ([#1257](https://github.com/dso-toolkit/dso-toolkit/issues/1257))

### Removed
* **dso-toolkit:** Group Files deprecated dso-description verwijderen ([#1243](https://github.com/dso-toolkit/dso-toolkit/issues/1243))

## 27.0.0

### Fixed
* **dso-toolkit:** Rich content: ontbrekende alt tag ([#1232](https://github.com/dso-toolkit/dso-toolkit/issues/1232))
* **dso-toolkit + core:** Accessible name voor Progress Bar en Progress Indicator ([#1211](https://github.com/dso-toolkit/dso-toolkit/issues/1211)) **Markup changes, see PR ([#1234](https://github.com/dso-toolkit/dso-toolkit/pull/1234))**

### Added
* **BREAKING: dso-toolkit + core + css + react:** Dropdown Menu (Web Component en CSS Component update) ([#1173](https://github.com/dso-toolkit/dso-toolkit/issues/1173))
  * `.dropdown` wordt `.dso-dropdown-menu`, `.dropdown-menu` wordt `.dso-dropdown-options`, en... **Markup changes, see PR ([#1225](https://github.com/dso-toolkit/dso-toolkit/pull/1225))**

### Changed
* **sources:** Twee updated iconen: `land` en `layers` ([#1245](https://github.com/dso-toolkit/dso-toolkit/issues/1245))
* **dso-toolkit + styling + css:** Footer redesign en finetuning styling linklijsten ([#936](https://github.com/dso-toolkit/dso-toolkit/issues/936))
* **dso-toolkit:** Vaste toelichtingen hebben geen duidelijke relatie met vraag of antwoord ([#1229](https://github.com/dso-toolkit/dso-toolkit/issues/1229)) **Markup changes, see PR ([#1248](https://github.com/dso-toolkit/dso-toolkit/pull/1248))**

### Removed
* **dso-toolkit:** Deprecated toelichting verwijderen ([#1241](https://github.com/dso-toolkit/dso-toolkit/issues/1241))
* **dso-toolkit:** Group Files deprecated dso-description verwijderen ([#1243](https://github.com/dso-toolkit/dso-toolkit/issues/1243))

## 26.0.0

### Fixed
* **dso-toolkit:** Lege elementen zoals sr-only, id's, legends en labels in de toolkit ([#1220](https://github.com/dso-toolkit/dso-toolkit/issues/1220))
* **core:** `help` en `help-active` ontbreken in `<dso-icon>` ([#1224](https://github.com/dso-toolkit/dso-toolkit/issues/1224))

### Added
* **BREAKING: dso-toolkit + core:** Web Component "Progress Indicator" ([#939](https://github.com/dso-toolkit/dso-toolkit/issues/939))
  * `.dso-gray` op `.dso-progress-indicator` is komen te vervallen: Class is gemaakt voor demo mogelijkheden. Achtergrond moet met bv. Highlight Box worden gegenereerd
  * `.dso-progress-indicator-looping` is komen te vervallen, stijling is gefuseerd met de root selector `.dso-progress-indicator`. Het kan geen kwaad om deze class te laten staan.
* 7 Thema iconen: `energy`, `environment`, `health`, `land`, `procedures`, `safety` en `sound` ([#1227](https://github.com/dso-toolkit/dso-toolkit/issues/1227))

### Changed
* **BREAKING: dso-toolkit:** Whitebox Small heet nu Tile: `.dso-whitebox-small` -> `.dso-tile` ([#1198](https://github.com/dso-toolkit/dso-toolkit/issues/1198)).

## 25.1.2

### Fixed
* **dso-toolkit + core + css + react:** Packages missen artifacts ([#1223](https://github.com/dso-toolkit/dso-toolkit/issues/1223))

## 25.1.1

### Fixed
* **dso-toolkit:** Missende libs bij deploy naar NPM
* **dso-toolkit:** Group Files button toetsenbord focus styling kapot ([#1221](https://github.com/dso-toolkit/dso-toolkit/issues/1221))

## 25.1.0

### Added
* **dso-toolkit + styling:** Bordered definition list (definities in de Stelselcatalogus) ([#1209](https://github.com/dso-toolkit/dso-toolkit/issues/1209))
* **sources:** Twee nieuwe iconen: `help` en `help-active` ([#1215](https://github.com/dso-toolkit/dso-toolkit/issues/1215))

### Fixed
* **dso-toolkit:** Group Files button heeft geen 'hand' cursor meer ([#1214](https://github.com/dso-toolkit/dso-toolkit/issues/1214))
* **core:** Datepicker: `aria-current=date` ([#1174](https://github.com/dso-toolkit/dso-toolkit/issues/1174))
* **styling:** Modal responsive button uitlijning [#1178](https://github.com/dso-toolkit/dso-toolkit/issues/1178))

## 25.0.0

### Special release notes

#### Buttons
Deze release bevat een major refactor van alles wat met buttons te maken heeft:
* Op `.btn` varianten geen `.active`, `.focus`, `.disabled`, of `.hover` modifier classes meer
* `.btn-xs` bestaat niet meer. Migreren: naar `.btn-sm`.
* `.btn-lg` bestaat niet meer. Migreren: Modifier class weghalen.
* `.btn-link` heeft geen `.btn-sm` modifier meer. Het netto effect was er al niet. Migreren: `.btn-sm` modifier weghalen
* Zelfgemaakte buttons met `[role="button"]` zijn waarschijnlijk stuk. Migreren: native `button` element gebruiken
* `.btn-succes`, `.btn-info`, `.btn-warning` en `.btn-danger` bestaan niet meer. Migreren: Modifier class weghalen
* *Bijna* alle `button` en `.btn` gerelateerde `:focus` styling verwijderd
* Er waren constructies die `.btn-primary`, `.btn-default` en `.btn-link` inzetbaar maakten zonder `.btn`. Dit wordt nu echt niet meer ondersteund. Migratie: Kies `btn-primary`, `.btn-default` of `.btn-link`.
* `.icon` bestaat niet meer. Migreren: Modifier class weghalen
* `fieldset[disabled] .btn` wordt niet meer gestijld, kan op verzoek geimplementeerd worden.
* Geen styling meer op `.dropdown-toggle`

Daarnaast hebben we de terminologie van het UX team doorgevoerd: Primary, secondary en tertiary buttons. Primary, default en link is een erfenis van Bootstrap. Voorlopig zullen de bestaande selectors blijven werken maar hieronder een mapping tabel:
* `.btn.btn-primary` -> `a.dso-primary, button.dso-primary`
* `.btn.btn-default` -> `a.dso-secondary, button.dso-secondary`
* `.btn.btn-link` -> `a.dso-tertiary, button.dso-tertiary`

#### Release errors
Verder is er eerder onterecht versie gedeeltelijke versie `25.0.0` van de DSO Toolkit suite uitgebracht. Dit release proces is onderbroken maar betekent dat alleen `dso-toolkit@25.0.0` wordt uitgebracht. De andere packages worden `@dso-toolkit/core@25.0.1` en `@dso-toolkit/react@25.0.1`.

### Changed
* **BREAKING: dso-toolkit:** Button styling refactor ([#856](https://github.com/dso-toolkit/dso-toolkit/issues/856))

### Added
* **dso-toolkit:** Nieuw component: Link List ([#1159](https://github.com/dso-toolkit/dso-toolkit/issues/1159))
* **leaflet:** Map Control Button styling ([#1021](https://github.com/dso-toolkit/dso-toolkit/issues/1021))

## 24.4.1

### Fixed
* **dso-toolkit:** Modal responsive media query conflict ([#1201](https://github.com/dso-toolkit/dso-toolkit/issues/1201))

## 24.4.0

### Added
* **dso-toolkit:** Smoke test voor `dso-toolkit` SCSS compile ([#1168](https://github.com/dso-toolkit/dso-toolkit/issues/1168))
* **core + leaflet + react-leaflet:** MapControls Web Component, Leaflet plugins + styling, React Leaflet bindings ([#1022](https://github.com/dso-toolkit/dso-toolkit/issues/1022))
* **dso-toolkit:** Anchor: tekst externe link ([#1176](https://github.com/dso-toolkit/dso-toolkit/issues/1176))

### Fixed
* **sources:** Afbeeldingen in table schalen niet goed ([#1180](https://github.com/dso-toolkit/dso-toolkit/issues/1180))
* **dso-toolkit:** Banner plus Modal responsive Bug ([#1177](https://github.com/dso-toolkit/dso-toolkit/issues/1177))
* **core:** Tooltip blijft in gesloten state in de accessibility tree ([#1182](https://github.com/dso-toolkit/dso-toolkit/issues/1182))
* **core:** In Tooltip komt een attribuut wijziging niet door ([#1090](https://github.com/dso-toolkit/dso-toolkit/issues/1090))
* **core:** Click op Tooltip bubbled door naar parents waardoor ongewenste eventslisteners worden getriggerd ([#1196](https://github.com/dso-toolkit/dso-toolkit/issues/1196))

## 24.3.1

### Fixed
**dso-toolkit:** SCSS van 24.3.0 kan niet gecompileerd worden ([#1167](https://github.com/dso-toolkit/dso-toolkit/issues/1167))

## 24.3.0

### Changed
* **dso-toolkit:** Tooltips nieuwe styling smalle variant ([#1120](https://github.com/dso-toolkit/dso-toolkit/issues/1120))
* **core + dso-toolkit + styling:** Label herontwerp en Label Group ([#809](https://github.com/dso-toolkit/dso-toolkit/issues/809))
* **dso-toolkit + css:** Breadcrumb: validatiefout voorbeeldpagina ([#1157](https://github.com/dso-toolkit/dso-toolkit/issues/1157))

### Fixed
* **dso-toolkit:** ListButton met InputNumber in lijst krijgt geen margin-top ([#1161](https://github.com/dso-toolkit/dso-toolkit/issues/1161))

### Added
* **dso-toolkit:** Patroonpagina over submitgedrag in accordion ([#1119](https://github.com/dso-toolkit/dso-toolkit/issues/1119))

## 24.2.2

### Fixed
* **dso-toolkit:** `$dso-icons-path` is niet meer te overriden ([#1156](https://github.com/dso-toolkit/dso-toolkit/issues/1156))

## 24.2.1

### Fixed
* **dso-toolkit:** @dso-toolkit/css `di.scss` mixin zit niet in `dso-toolkit` npm package ([#1155](https://github.com/dso-toolkit/dso-toolkit/issues/1155))

## 24.2.0

## Fixed
* **dso-toolkit:** Invalid CSS3 ([#1150](https://github.com/dso-toolkit/dso-toolkit/issues/1150))
* **dso-toolkit:** Shopping cart bevat `:has()` selector ([#1141](https://github.com/dso-toolkit/dso-toolkit/issues/1141))
* **dso-toolkit:** Angular 12 is unable to bundle `dso.css` ([#1152](https://github.com/dso-toolkit/dso-toolkit/issues/1152))

## 24.1.0

### Changed
* **dso-toolkit:** Breadcrumb: Slashes moeten niet worden voorgelezen door een screenreader ([#1133](https://github.com/dso-toolkit/dso-toolkit/issues/1133))
* **dso-toolkit:** Navigations: aria-current="page" toevoegen ([#1131](https://github.com/dso-toolkit/dso-toolkit/issues/1131))
* **dso-toolkit:** Navigations: aria-expanded en label hamburger knopje aanpassen ([#1134](https://github.com/dso-toolkit/dso-toolkit/issues/1134))

### Fixed
* **dso-toolkit**: Recente `dso.css` is niet te bundlen met Angular v12 ([#1140](https://github.com/dso-toolkit/dso-toolkit/issues/1140))

## 24.0.0

### Fixed
* **dso-toolkit:** Accordion voorbeeld pagina bevat invalide HTML ([#1124](https://github.com/dso-toolkit/dso-toolkit/pull/1124))

### Changed
* **dso-toolkit:** Verticale (onder)marge van form-groups ([#1091](https://github.com/dso-toolkit/dso-toolkit/issues/1091))
* **dso-toolkit:** Verticale (onder)marge van dso-search-bar ([#1092](https://github.com/dso-toolkit/dso-toolkit/issues/1092))
* **dso-toolkit:** Group componenten hoeven niet zo genoemd te worden ([#1128](https://github.com/dso-toolkit/dso-toolkit/issues/1128))
* **BREAKING:** **dso-toolkit:** Component "Applicatie heading" ([#1113](https://github.com/dso-toolkit/dso-toolkit/issues/1113)) **Markup changes, see PR ([#1114](https://github.com/dso-toolkit/dso-toolkit/pull/1114))**

## 23.0.0

### Added
* **core + dso-toolkit + styling** Nieuwe iconen voor gebruik in kaart ([#1099](https://github.com/dso-toolkit/dso-toolkit/issues/1099))

### Changed
* Node 14 en diverse package updates, zie ([#1095](https://github.com/dso-toolkit/dso-toolkit/issues/1095))
* **BREAKING:** **dso-toolkit:** Group Files component uitbreiding ([#1070](https://github.com/dso-toolkit/dso-toolkit/issues/1070)) **Markup changes, see PR ([#1093](https://github.com/dso-toolkit/dso-toolkit/pull/1093))**
* **dso-toolkit:** Geen lege breadcrumbs in voorbeeldpagina's ([#1102](https://github.com/dso-toolkit/dso-toolkit/issues/1102))
* **dso-toolkit:** Favicon updaten en meer formaten toevoegen ([#1010](https://github.com/dso-toolkit/dso-toolkit/issues/1010))

## 22.1.0

### Added
* **dso-toolkit:** Variant toevoegen voor Progress Indicator ([#1083](https://github.com/dso-toolkit/dso-toolkit/issues/1083))
* **core + react:** Automatisch `@dso-toolkit/core` en `@dso-toolkit/react` publiceren naar NPM ([#885](https://github.com/dso-toolkit/dso-toolkit/issues/885))

### Fixed
* **dso-toolkit:** Shopping Cart subitems hebben niet voldoende padding aan de rechterkant ([#1084](https://github.com/dso-toolkit/dso-toolkit/issues/1084))

### Changed
* **dso-toolkit + styling:** Scheidingslijnen styling consistent ([#1024](https://github.com/dso-toolkit/dso-toolkit/issues/1024))
* **dso-toolkit + styling:** Banner; Responsive ontwerp ([#768](https://github.com/dso-toolkit/dso-toolkit/issues/768))

## 22.0.0

Note: This release was first released as v21.3.0. We missed that [#857](https://github.com/dso-toolkit/dso-toolkit/issues/857)
 was a breaking change, so we re-released this version with updated CHANGELOG instructions.

### Added
* **dso-toolkit + core + styling:** Web component Banner ([#857](https://github.com/dso-toolkit/dso-toolkit/issues/857))

### Changed
* **dso-toolkit + styling:** Herontwerp link bij H1 om component preview te openen ([#1049](https://github.com/dso-toolkit/dso-toolkit/issues/1049))
* **dso-toolkit:** Visited state in Tabs verwijderen ([#1073](https://github.com/dso-toolkit/dso-toolkit/issues/1073))
* **styling:** Alert responsive styling op smalle viewport ([#1064](https://github.com/dso-toolkit/dso-toolkit/issues/1064))

### Fixed
* **dso-toolkit:** Group checkboxes: bad value bij aria-expanded ([#1078](https://github.com/dso-toolkit/dso-toolkit/issues/1078))

### Documentation
* **dso-toolkit:** Dropdown is niet met pijltjes te navigeren ([#875](https://github.com/dso-toolkit/dso-toolkit/issues/875))
* Werkflow uitwerken in CONTRIBUTING.md ([#505](https://github.com/dso-toolkit/dso-toolkit/issues/505))

### Deprecated
* **dso-toolkit + styling:** Banner: `.banner` class deprecaten ([#857](https://github.com/dso-toolkit/dso-toolkit/issues/857)) **Deprecation notice, see PR ([#1082](https://github.com/dso-toolkit/dso-toolkit/pull/1082))**

## 21.2.0

### Fixed
* **dso-toolkit:** Op highlight box pagina hebben alle voorbeelden titel "Default" ([#1048](https://github.com/dso-toolkit/dso-toolkit/issues/1048))

### Changed
* **dso-toolkit:** Structuur voorbeeldpagina's aanbrengen ([#1016](https://github.com/dso-toolkit/dso-toolkit/issues/1016))
* **dso-toolkit:** Breadcrumbs aanpassingen ([#1023](https://github.com/dso-toolkit/dso-toolkit/issues/1023))
* **dso-toolkit:** Tabs niet over de volledige breedte ([#1059](https://github.com/dso-toolkit/dso-toolkit/issues/1059))

### Documentation
* **dso-toolkit:** Uitleg gebruik classes cols en rows ([#977](https://github.com/dso-toolkit/dso-toolkit/issues/977))

## 21.1.0

### Fixed
* **dso-toolkit:** In het menu gaan collectie's niet meer open/dicht ([#1057](https://github.com/dso-toolkit/dso-toolkit/issues/1057))
* **dso-toolkit:** In "Markup" tabblad van componenten niet de webcomponent markup herhalen ([#1044](https://github.com/dso-toolkit/dso-toolkit/issues/1044))
* **dso-toolkit:** Wizard stap 2: afbeelding kaart mist ([#1056](https://github.com/dso-toolkit/dso-toolkit/issues/1056))

## 21.0.0

### Fixed
* **dso-toolkit:** Refactoring voorbeeldtemplates: correctie markup link-list homepage ([#1041](https://github.com/dso-toolkit/dso-toolkit/issues/1041))

### Changed
* **dso-toolkit:** Margin onder tabs ([#1027](https://github.com/dso-toolkit/dso-toolkit/issues/1027))
* **dso-toolkit:** Instelbare buttontekst mogelijk maken bij search-bar ([#1037](https://github.com/dso-toolkit/dso-toolkit/issues/1037))
* **dso-toolkit:** Headings in legend moeten geen margins hebben ([#1032](https://github.com/dso-toolkit/dso-toolkit/issues/1032))
* **BREAKING:** **dso-toolkit:** Aanpassen edit mogelijkheid bij group static ([#1036](https://github.com/dso-toolkit/dso-toolkit/issues/1036)) **Markup changes, see PR ([#1038](https://github.com/dso-toolkit/dso-toolkit/pull/1038))**
* **dso-toolkit:** Shopping-cart : aanpasbare titel en heading ([#1040](https://github.com/dso-toolkit/dso-toolkit/issues/1040))
* **dso-toolkit:** Toelichting onder formelementen moet ook "static" kunnen zijn. ([#1030](https://github.com/dso-toolkit/dso-toolkit/issues/1030))
* **dso-toolkit:** Steps component: de gebruikte clear oplossing is niet nodig ([#1045](https://github.com/dso-toolkit/dso-toolkit/issues/1045))
* **BREAKING:** **dso-toolkit:** Refactoring voorbeeldtemplates : Bijstellingen styling en markup ([#993](https://github.com/dso-toolkit/dso-toolkit/issues/993)) **Markup changes, see PR ([#1020](https://github.com/dso-toolkit/dso-toolkit/pull/1020))**

### Added
* **dso-toolkit:** Horizontale plaatsing form-groups en dso-form-buttons ([#1046](https://github.com/dso-toolkit/dso-toolkit/issues/1046))
* **dso-toolkit:** Definition lists in geneste accordion ([#1034](https://github.com/dso-toolkit/dso-toolkit/issues/1034))

### Documentation
* **dso-toolkit:** Refactoring voorbeeldtemplates : Aanvragen stap 7 (Verzoeken indienen) ([#826](https://github.com/dso-toolkit/dso-toolkit/issues/826))
* **dso-toolkit:** Refactoring voorbeeldtemplates : Wizard stap 2 (Locatie) ([#845](https://github.com/dso-toolkit/dso-toolkit/issues/845))
* **dso-toolkit:** Refactoring voorbeeldtemplates : Wizard Stap 3 (Kies activiteiten) ([#787](https://github.com/dso-toolkit/dso-toolkit/issues/787))
* **dso-toolkit:** Refactoring voorbeeldtemplates : Wizard stap 4 (Resultaat) ([#967](https://github.com/dso-toolkit/dso-toolkit/issues/967))
* **dso-toolkit:** Refactoring voorbeeldtemplates : responsive aanpassingen en inhoudelijke updates ([#928](https://github.com/dso-toolkit/dso-toolkit/issues/928))

## 20.0.0

### Fixed
* **dso-toolkit:** dso-info buiten legend gebruikt aria-hidden ipv aria-hidden="true" ([#1031](https://github.com/dso-toolkit/dso-toolkit/issues/1031))

### Changed
* **BREAKING:** **dso-toolkit + core:** Op web component Alert moet role="alert" instelbaar zijn ([#986](https://github.com/dso-toolkit/dso-toolkit/issues/986)) **Markup changes, see PR ([#1025](https://github.com/dso-toolkit/dso-toolkit/pull/1025))**
* **dso-toolkit:** Accordion anchor styling aanpassingen ([#1008](https://github.com/dso-toolkit/dso-toolkit/issues/1008))
* **dso-toolkit + styling:** Anchor styling aanpassingen voor componenten met gekleurde achtergrond ([#1009](https://github.com/dso-toolkit/dso-toolkit/issues/1009))
* **dso-toolkit + styling:** Moved table styling ([#935](https://github.com/dso-toolkit/dso-toolkit/issues/935))
* **dso-toolkit + core + styling:** Web component Tooltip ([#940](https://github.com/dso-toolkit/dso-toolkit/issues/940))

### Added
* **dso-toolkit** Dropdown menu rechts uit kunnen lijnen ([#961](https://github.com/dso-toolkit/dso-toolkit/issues/#961))
* **styling:** Variabelen voor verticale marges ([#1042](https://github.com/dso-toolkit/dso-toolkit/issues/1042))

### Deprecated
* **dso-toolkit:** Toelichting vraag onder antwoorden deprecaten ([#920](https://github.com/dso-toolkit/dso-toolkit/issues/920)) **Deprecation notice, see PR ([#1017](https://github.com/dso-toolkit/dso-toolkit/pull/1017))**

### Documentation
* **dso-toolkit:** Documentatie inline validatie geüpdatet ([#1018](https://github.com/dso-toolkit/dso-toolkit/issues/1018))

## 19.0.0

### Fixed
* **BREAKING:** **dso-toolkit:** dso-info moet buiten legend staan ([#996](https://github.com/dso-toolkit/dso-toolkit/issues/996)) **Markup changes, see PR ([#997](https://github.com/dso-toolkit/dso-toolkit/pull/997))**
* **BREAKING:** **dso-toolkit:** Button text wordt dubbel voorgelezen ([#903](https://github.com/dso-toolkit/dso-toolkit/issues/903)) **Fixed by changes from issue ([#996](https://github.com/dso-toolkit/dso-toolkit/issues/996))**
* **styling:** Buttons wrappen niet waardoor deze buiten elementen vallen ([#990](https://github.com/dso-toolkit/dso-toolkit/issues/990))

## 18.0.0

### Fixed
* **core:**: Date Picker focus styling verbeteren ([#964](https://github.com/dso-toolkit/dso-toolkit/issues/964))
* **dso-toolkit:** Navigatie van Toolkit aanpassen aan gewijzigde treeview markup ([#992](https://github.com/dso-toolkit/dso-toolkit/issues/992))
* **dso-toolkit:** Definition-list (in accordion) geen padding bij lange dt ([#979](https://github.com/dso-toolkit/dso-toolkit/issues/979))

### Changed
* **BREAKING:** **dso-toolkit** Toevoeging aria-invalid attribuut op invalid inputs ([#893](https://github.com/dso-toolkit/dso-toolkit/issues/893)) **Markup changes, see PR ([#985](https://github.com/dso-toolkit/dso-toolkit/pull/985))**
* **BREAKING** **dso-toolkit:** Tree view: h3 buiten button ([#933](https://github.com/dso-toolkit/dso-toolkit/issues/933)) **Markup changes, see PR ([#971](https://github.com/dso-toolkit/dso-toolkit/pull/971))**

### Added
* **dso-toolkit** Info-component zonder sluitmogelijkheid ([#907](https://github.com/dso-toolkit/dso-toolkit/issues/907))

## 17.1.0

### Fixed
* **dso-toolkit** Banner: ruimte tussen h2 en p onafhankelijk maken van eventuele whitespace ([#973](https://github.com/dso-toolkit/dso-toolkit/issues/973))

### Changed
* **dso-toolkit + styling:** Heading in Alert altijd dezelfde styling meegeven ([#952](https://github.com/dso-toolkit/dso-toolkit/issues/952))

### Added
* **dso-toolkit:** Bewerkenknop in group static toevoegen ([#881](https://github.com/dso-toolkit/dso-toolkit/issues/881))
* **dso-toolkit:** Definition-list in accordion ([#882](https://github.com/dso-toolkit/dso-toolkit/issues/882))
* **core:** Geen assets meer bij Icon component ([#968](https://github.com/dso-toolkit/dso-toolkit/issues/968))

## 17.0.1

17.0.0 was a failed release.

### Added
* **core:** Nieuw component: Date Picker ([#877](https://github.com/dso-toolkit/dso-toolkit/issues/877))
* **core + styling + react:**: React bindings en `.form-control` naar `@dso-toolkit/styling` ([#915](https://github.com/dso-toolkit/dso-toolkit/issues/915))
* **dso-toolkit:** List-button multiple selection aanpassen en uitbreiden met extra inhoud ([#798](https://github.com/dso-toolkit/dso-toolkit/issues/798))

## Changed
* **dso-toolkit:** Toelichting direct onder/na de vraag ([#906](https://github.com/dso-toolkit/dso-toolkit/issues/906))
* **dso-toolkit + styling:** Consequente styling van anchor links in lopende tekst ([#895](https://github.com/dso-toolkit/dso-toolkit/issues/895))
* **BREAKING:** **dso-toolkit + styling:** "Grote" Whiteboxes aanpassingen ([#929](https://github.com/dso-toolkit/dso-toolkit/issues/929)) **Markup changes, see PR ([#948](https://github.com/dso-toolkit/dso-toolkit/issues/948))**
* **BREAKING:** **dso-toolkit + styling:** Dropdown-button ook als tertiaire button kunnen inzetten ([#894](https://github.com/dso-toolkit/dso-toolkit/issues/894)) **Markup changes, see PR ([#966](https://github.com/dso-toolkit/dso-toolkit/pull/966))**
* **BREAKING:** **dso-toolkit + styling:** Dropdown voorbeeld met `btn-default` button gebruikt verkeerde markup ([#957](https://github.com/dso-toolkit/dso-toolkit/issues/957)) **Markup changes, see PR ([#966](https://github.com/dso-toolkit/dso-toolkit/pull/966))**

### Fixed
* **styling:** Tertiaire button grasgroen in highlightbox met witte achtergrond ([#925](https://github.com/dso-toolkit/dso-toolkit/issues/925))

### Deprecated
* **styling:** Pager deprecaten ([#910](https://github.com/dso-toolkit/dso-toolkit/issues/910)) **Deprecation notice, see PR ([#924](https://github.com/dso-toolkit/dso-toolkit/pull/924))**

### Documentation
* **dso-toolkit:** Documentatie Alert, Banner, Modal en Forms geüpdatet, en inline validatie en strategie meldingen toegevoegd  ([#680](https://github.com/dso-toolkit/dso-toolkit/issues/680))

## 16.0.1 - 2020-01-04

## Fixed
* **dso-toolkit:** Input number opnieuw toegevoegd ([#946](https://github.com/dso-toolkit/dso-toolkit/issues/946))
* **dso-toolkit:** Fixed: NPM releases komen onder tag 'next' ([#953](https://github.com/dso-toolkit/dso-toolkit/issues/953))
* **dso-toolkit:** README.md met NPM package publiceren ([#954](https://github.com/dso-toolkit/dso-toolkit/issues/954))

### Documentation
* **dso-toolkit:** Start documentatie opsplitsen naar verschillende rollen (developers, ontwerpers, product owners) ([#945](https://github.com/dso-toolkit/dso-toolkit/issues/945))
* **dso-toolkit:** Dubbele previews bij componenten labelen met type ([#947](https://github.com/dso-toolkit/dso-toolkit/issues/947))

## 16.0.0 - 2020-12-14

### Added
* **core + styling:** Alert ([#838](https://github.com/dso-toolkit/dso-toolkit/issues/838))
* **core + styling:** Badge ([#852](https://github.com/dso-toolkit/dso-toolkit/issues/852))
* **core + styling:** Attachments Counter ([#854](https://github.com/dso-toolkit/dso-toolkit/issues/854))
* **core + styling:** Progress Bar ([#860](https://github.com/dso-toolkit/dso-toolkit/issues/860))
* **core + styling:** Label ([#861](https://github.com/dso-toolkit/dso-toolkit/issues/861))
* **core + styling:** Highlight Box ([#863](https://github.com/dso-toolkit/dso-toolkit/issues/863))
* **core + styling:** Icon ([#886](https://github.com/dso-toolkit/dso-toolkit/issues/886))
* **styling:** Grid en Clearfix ([#855](https://github.com/dso-toolkit/dso-toolkit/issues/855))

### Changed
* **dso-toolkit:** Bootstrap cleanup ([#853](https://github.com/dso-toolkit/dso-toolkit/issues/914))

### Chores
* Yarn Workspaces ([#836](https://github.com/dso-toolkit/dso-toolkit/issues/836))
* Branch "next" maken + README.md bijwerken ([#837](https://github.com/dso-toolkit/dso-toolkit/issues/837))
* Packages "@dso-toolkit/core" en "@dso-toolkit/styling" opstarten ([#844](https://github.com/dso-toolkit/dso-toolkit/issues/844))
* Web Components: Statificeren tbv. Markup voorschriften ([#888](https://github.com/dso-toolkit/dso-toolkit/issues/888))
* `.ignore` opruimen ([#914](https://github.com/dso-toolkit/dso-toolkit/issues/914))
* svg4everybody verwijderen ([#916](https://github.com/dso-toolkit/dso-toolkit/issues/916))

## 15.0.1

### Fixed
* Formulier met `fieldset.form-group` + `fieldset.form-group` toont onterecht een horizontale lijn (#909)

## 15.0.0

### Fixed
* Fieldset legends in wizard accordion worden niet gestyled (#896)
* Search Bar border kleur gelijk maken aan invoerveld (#846)

### Changed
* **BREAKING**: Heading toevoeging bij banner om een beschrijving te geven bij het icoon (#767) **Markup changes, see PR #848**

### Documentation
* Dode links in start documentatie pagina en kleine tekst wijzigingen (#879)
* Documentatie Anchor, Banner, Cards, Definition list toegevoegd (#872)

### Toolkit library browser changes
* Toegankelijkheid Navigatiebalk verbeteren (#833)
* Diverse library en build fixes (#890)
* Herstel de navigatie scroll positie na navigatie (#832)
* "Alle versies" in version selector geeft niet alle versies (#904)

## 14.0.0

### Changed
* Single button op een single-page-form ook links laten uitlijnen. (#825)
* **BREAKING**: Button positionering wizard issues (#841) **Markup changes, see PR #871**

## 13.0.0

### Changed
* NPM vervangen met Yarn (#834)
* **BREAKING**: Bootstrap ingecheckt onder `/libs`: Geen node_modules dependency meer (#835) **Build changes, see PR #868**
* **BREAKING**: sr-only tekst toevoeging bij status icoon alert (#765) **Markup changes, see PR #847**
* **BREAKING**: List-button volgorde is niet logisch (#829) **Markup changes, see PR #831**

### Added
* Nieuw component: Input Number (#797)

### Fixed
* "Toelichting" wordt dubbel voorgelezen door screenreader (#813)

## 12.0.0

### Removed
* **BREAKING**: Progressblock verwijderen (#802) **Removal notice, see PR #814**

### Changed
* **BREAKING**: Fieldsets in accordion (#731) **Markup changes, see PR #784**
* Iconen minus-square en plus-square updaten (#796)
* Sass-lint vervangen met Stylelint (#805)
* **BREAKING**: Labels mogen niet bestaan zonder ingesloten invoerelement of for attribuut (#819) **Markup change, see PR #822**

### Added
* Voorbeeld pagina Wizard stap 4 (#789)
* Voorbeeld pagina Actieverzoeken (#791)

### Documentation
* Versie selector voor pre-versie 10 toolkits (#697)
* Viewport meta-tag toevoegen aan component pagina's in de toolkit (#816)

## 11.4.1

### Changed
* Gebruik van text-overflow ellipsis minimaliseren (#774)
* Gebruik van whitespace no-wrap minimaliseren (#772)
* Documentatie update van iconen, process aanvragen toegevoegd (#806)
* Documentatie update van Attachment counter, Badge, Breadcrumbs (#810)

### Added
* Definition lists met columns zonder onderbreking (#779)

### Fixed
* Links naar Digitoegankelijk.nl in Documentatie werken niet (#799)
* Fix voor niet aansluiten section-handles in accordion (#785)

### Deprecated
* Progressblock deprecaten (#792) **Deprecation notice, see PR #803**

## 11.4.0

* Incomplete release

## 11.3.0

### Changed
* Cards: selectievakjes verwijderen en info knopjes verduidelijken met beschrijvend sr-only (#722)
* Tertiaire button - icon only: title attribuut verwijderen en sr-only toevoegen (#775)
* Validatie teksten verplichte velden bij componenten (#747)

### Added
* Voorbeeld pagina Homepage (#761)
* List button component uitbreiden (#756)
* Table: sr-only toevoeging in actieve row (#758)

### Fixed
* List-button group styling (#780)

### Documentation
* Documentatie bijgewerkt van alerts, modals, logo, kleuren, typografie, lay-out, illustraties en zoeksuggesties (#760)

## 11.2.1

### Fixed
* Documentation: Favicon ontbreekt (#752)

### Documentation
* Version selector rechtsbovenin (#698)
* CHANGELOG link en begeleidende tekst op Alle versies (#701)

## 11.2.0

### Changed
* Collator: Aria-hidden verwijderd op `dso-example-text` (#708)
* Documentation: Teksten voor labels bij anchors aangepast (#704)
* Highlight box top margin aanpassen (#738)
* Documentation: Verwijderen van `<p>` in Lists component (#720)

### Added
* Form, Group files: "Verwijderen" en "Vertrouwelijk selectievakje" refereren naar bestandsnaam met `aria-describedby` (#709)
* Pagination: Huidige pagina markeren met `aria-current="page"` (#713)
* Form: Info button voorzien van aria-expanded attribuut (#707)
* Group-select; Bij aanwezigheid helpText, dan aria-describedby op select (#711)
* Group-radio: Bij aanwezigheid helpText, `aria-describedby` op fieldset (#712)

### Fixed
* Documentation: In voorbeeldpagina van formulieren kunnen dubbele id's voorkomen (#730)
* Documentation: Geselecteerde tab markeren met `aria-selected="true"`, overige tabs markeren met `aria-selected="false"`. (#706)
* Progress indicator zonder witte achtergrond, enkel onbepaalde tijd ondersteunen (#734)

### 11.1.0

### Changed
* Marges in de toolkit (#500)

### Added
* Ontbrekende Input types verwerken in de toolkit (#694)
* Clock Icon en Mail Icon toevoegen aan Toolkit (#716)

### Fixed
* Forms en group input missen autocomplete (#671)
* Tree-view: Uitklapbare knopjes in navigatiebalk missen heading en aria-collapsed (#632)

## 11.0.0

### Added
* Search Bar gebruiken om te filteren in een lijst (#681)
* Standaard Tabel Responsive maken (#491)
* Form buttons in of buiten formulieren, voor wizard werkvorm (#682)

### Changed
* **BREAKING**: Progress Indicator uitbreiden (#692)
* **BREAKING**: Verplicht geneste fieldsets eruit halen (#693)
* Badge en label verduidelijken (#662)
* Menu knop bij kleine header is niet in lijn met huidige stijl (#503)

## 10.9.0 - 22-07-2020

### Added
* Voorbeeld pagina met componenten, Badge, Footnote, Cards, Searchbar (#690)

### Fixed
* Tertiaire button en links te weinig contrast in Info component (#686)
* Email input niet verwerkt in de toolkit. (#687)

## 10.8.0 - 08-07-2020

### Added
* Externe link sr-only tekst 'opent externe link' toevoegen (#679)

## 10.7.0 - 23-06-2020

### Changed
* **BREAKING**: Flexibele buttons in wizard / gebruik van form (#670): De classname `dso-sections` is komen te vervallen, Form-pager component is vervallen.
* **BREAKING**: Dropdown button toegankelijk maken (#663): Markup `dropdown-menu` is gewijzigd, betekenisloze `li.divider` mag niet langer gebruikt worden.

### Fixed
* tabs: mist aria (#668)
* Favicon: tabel mist header (#661)
* dso.nl homepage valideert niet (#669)

### Deprecated
* Carousel deprecated maken (#673)

## 10.6.0 - 10-06-2020

### Fixed
* dso-toolkit.nl: eerste link 'index' heeft onduidelijke naam (#657)

### Changed
* Documentatie progress-bar component (#451)
* **BREAKING**: breadcrumb verbeteringen (#648)

## 10.5.0 - 03-06-2020

### Changed
* Search bar met zichtbaar label (#631)
* Tertiaire link op highlight box geeft te weinig contrast (#626)
* **BREAKING**: Rich content (eventueel uit CMS afkomstig) in banner component (#641): in de component moet de inhoud in een `div.dso-rich-content` komen te staan.
* Stappenteller pagina ombouwen naar landingspagina Aanvragen (#650)

## 10.4.0 - 12-05-2020

### Added
* Externe link mist rel="noopener noreferrer"(#623)

### Fixed
* Marges in implementatie treeview verschillen (#638)
* Ongewenste styling active tertiare buttons (#511)
* Een build met nieuwe templates zonder de bijbehorende reference DOM files faalt niet (#488)
* Line-height headings werken alleen binnen class="dso-rich-content" (#640)

### Changed
* Toolkit structuur platslaan (#604)
* Illustraties optimaliseren met svgo (#452)

## 10.3.1 - 30-04-2020

### Fixed
* Icon "sort" is verkeerd (#637)

## 10.3.0 - 29-04-2020

### Added
* 404 storingspagina voorbeeld toegevoegd (#608)
* Table filter (#567)
* Table sorteren (#568)

### Changed
* Line-height headings definiëren (#606)

### Fixed
* Searchbar kapt onderkant letters af (#625)
* Gedeelte van weergave Dropdown-button valt weg in DSO-Toolkit (#616)

## 10.2.0 - 15-04-2020

### Toolkit library browser changes
* Componentenfilter in navigatie (#578)
* Fixed: HTML in toolkit heeft geen highlighting meer (#622)

### Added
* Datum en tijdnotatie (#598)
* Search Bar voorzien van label (#621)

### Fixed
* Modal zonder header en footer heeft geen margin meer (#618)

### Changed
* Indeling tabel varianten (#605)
* Table redesign (#564)
* Andere indeling cards pagina's (#515)
* **BREAKING**: Tekststructuur vervolg (#585): De classnames `dso-is-document`, `dso-is-chapter`, `dso-is-title`, `dso-is-department`, `dso-is-paragraph`, `dso-is-subparagraph`, `dso-is-subsubparagraph` en `dso-is-article` zijn komen te vervallen.

## 10.1.0 - 31-03-2020

### Changed
* Accordion: aria-expanded en knoppen ipv links (#482)
* Modal component (#554)
* Pager herstyling (#575)
* Focus style search bar gelijk aan invoervelden (#577)

### Fixed
* Voorbeeld-frames tonen alle 404-pagina's (#603)

## 10.0.0 - 20-03-2020

### Toolkit library browser changes
* Structuur aanpassingen (#403)
* Toolkit layout verbeteren (#499)
* Replaced Handlebars parser and templates with Nunjucks (#573)
* Incorrecte language tags op dso-toolkit.nl (#422)
* Bij openen www.dso-toolkit.nl geen redirect naar master maar naar de laatste versie (#561)
* Toolkit 404 pagina (#509)

### Added
* Tree component (#594)
* Dropdown button uitbreiden met label in items (#596)

### Changed
* **BREAKING**: Status iconen altijd met witte border (#586): De iconen `di-forbidden-outline`, `di-status-danger-outline`, `di-status-info-outline`, `di-status-success-outline` en `di-status-warning-outline` zijn komen te vervallen.

### Fixed
* Validatie tekst onvoldoende contrast op grijze achtergrond (#580)
* Shopping cart bewerken knop voldoet niet aan WCAG (#581)
* www.dso-toolkit.nl werkt niet in IE11 (#498)
* img in .dso-rich-content kan te breed worden (#595)

## 9.9.0 - 02-03-2020

### Added
* Toegankelijke structuur voor juridische documenten (#492)
* Cards component voorzien van variant zonder dropshadow (#549)
* Shopping cart uitbreiding (#425) **Deprecation notice, see issue**
* Verbetering tabel documentatie (#483)
* Attachments counter component (#532)
* Pdf-bestanden documentatie (#550)
* Bijzondere tekstverbeeldingen in typografie geplaatst (#530)
* Iconen update (#563)
* Illustraties tbv storingsschermen (#570)
* Zoekbalk type-ahead documentatie (#366)

### Changed
* Aanpassing bootstrap container width variabelen (#420)
* Accordion faq styling (#523)

### Fixed
* Een tertiaire button is hoger dan 24px (#524)

## 9.8.0 - 21-02-2020

### Fixed
* Link gestyled als button in highlightbox met class dso-white heeft verkeerde kleuren (#512)
* Paperclip en teller (`.dso-attachments`) worden niet wit wanneer het paneel van het accordion is uitgeklapt (#514)
* Bij het description Icon is het kruisje nog steeds 16*16 en niet 24*24 (#516)
* Positie info button bij een label over meerdere regels (#517)

### Changed
* Marges formulier elementen (#421)
* Icons in (primaire, secundaire en default) buttons, verloren gegane modifiers, margins (#438)
* Hoogte inputfields en dropdowns niet juist (#506)
* Fieldset legend styling (#518)
* Gebruik laatste (3.4.1) versie van bootstrap-sass (#522)

### Added
* Banners (#472)

## 9.7.0 - 27-01-2020

### Added
* Voorbeeld van skelet beheerscherm met gebruik definition list en tabel (#484)
* Iconen wijziging - indicatoren (#502) Note: Geen wijziging maar toevoeging van iconen
* Card component (#400)
* Accordion component uitbreiding (#457)

### Changed
* Button positionering (#401)

### Fixed
* Rendering iconen niet overal 24x24 (#497)
* Waarschuwing (icoon) wordt niet voorgelezen in de shopping cart (#493)

## 9.6.0 - 15-01-2020

### Added
* Iconen set vervangen door DSO huisstijl iconen (#480) Note: `di di-at` bestaat niet meer

## 9.5.0 - 07-01-2020

### Added
* Begrippen in tekst (#240)
* Toevoegen button component (#426)
* Documentatie Typeahead (#366)

### Changed
* accessibility, accordion: screen reader leest afgerond / niet afgerond niet wegens decoratieve icoontjes (#309)
* Navigatie verbeteringen (#394)

## 9.4.0 - 25-11-2019

### Fixed
* Icoon bij validatie te klein (#463)
* Modal uitzoomen geeft vreemde rendering (#456)

## 9.3.0 - 11-11-2019

### Added
* Icoon .status-danger toevoegen aan conclusion component (#454)
* Icoon bij veldvalidatie (#455)

## 9.2.0 - 28-10-2019

### Changed
* Focus states formulier elementen (#416)
* Terug naar default focus states (#418)
* Documentatie: Iconen, Logo's, Buttons, Status-meldingen. taal, taalgebruik, labels in navigatie, liststyles (#411)

### Fixed
* Shopping kart toelichting mist icoon in lopende tekst (#445)
* In sluitknop van modal is het icoon niet netjes gecentreerd (#447)
* Uitlijning info-button met tekst is onjuist (#441)

## 9.1.0 - 18-10-2019

### Added
* Locatie van dso-icons.svg in variabele `$dso-icons-path` ondergebracht (default: `../`) (#435).

### Fixed
* Typefout in CHANGELOG migratie documentatie (#436)

## 9.0.0 - 14-10-2019

### Added
* Dropdown menu items checkable maken (#373)

### Changed
* **BREAKING**: Tertiaire button `.btn-link` redesign (#372).
* **BREAKING**: SVG iconen (#414).
* Andere iconen voor status indicatoren (success, info, warning en danger) (#357)
* Kleine buttons mogelijk maken met class btn-sm (#377)
* **BREAKING**: Highlight-box component prefixen met `dso-` (#369)

### Removed
* DSO specifieke markup voor het pagination component. Deze is gemarkeerd als deprecated in versie 8.2.0 door issue #272

#### Migratie notities:

##### SVG Iconen (#414)

Zie de memo in #414 voor de achtergrond.

Voorheen:
```html
<span class="fa fa-user" aria-hidden="true"></span>
```

Moet worden:
```html
<svg class="di di-user">
  <use href="dso-icons.svg#user" />
</svg>
```

Notes:
* Tijdens het upgraden zal het voorkomen dat een icoon niet meer beschikbaar is. In dat geval is samen met het UX team de volgende procedure bedacht:
  1. Gebruik het placeholder icoon `wip-wip`.
  2. Geef aan het UX team door welke iconen je mist.

  Het UX team zal het verzoek beoordelen en indien nodig een icoon in DSO huisstijl ontwerpen. Het icoon wordt dan opgenomen in de toolkit. In de CHANGELOG zal duidelijk aangegeven worden welke iconen er toegevoegd zijn.

  `wip-wip` zal nooit een "echt" icoon worden. Het is daarom een ideaal keyword om de broncode op te doorzoeken naar missende iconen.
* Een namespace attribuut is niet nodig als het icoon in een HTML5 applicatie wordt gebruikt (https://developer.mozilla.org/en-US/docs/Web/SVG/Element/svg).
* In het `use` element mag direct `href` ipv `xlink:href` worden gebruikt. In SVG2 is `xlink:href` deprecated (https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/xlink:href).
* In bovenstaand voorbeeld verwijs ik naar `dso-icons.svg`:
  * Als de toolkit scss files worden gecompileerd, moet de implementatie zorg dragen dat uiteindelijk `node_modules/dso-toolkit/dist/toolkit/dso-icons.svg` wordt gebundled;
  * Als de toolkit via de CDN wordt gebruikt werken SVG iconen direct;
  * Als de toolkit de CSS uit de NPM package gebruikt moeten de bundlers/loaders rekening houden dat de SVG files worden meegenomen in de build;
* FontAwesome is geen dependency meer. Tevens wordt Bootstrap's Glyphicons niet meer gebundled.
* IE11 heeft geen support voor `use href` naar een externe URI of data URI. Elke implementatie van de toolkit moet deze tekortkoming compenseren. De library is ook een implementatie van de toolkit en maakt gebruik van [svg4everybody](https://github.com/jonathantneal/svg4everybody).

Het voorschrift voor de carousel maakte voorheen gebruik van Bootstrap's glyphicons. Het SVG-icoon element moet een modifier `icon-next` en `icon-prev` krijgen. Dit zijn standaard Bootstrap modifiers.

##### Tertiaire button `.btn-link` redesign (#372)
De modifier `.download` en `.extern` zijn op `.btn` niet meer toegestaan.

Het label van een `.btn` dient vanaf nu in een `span` te zitten.

Voorheen:
```html
<button type="..." class="btn ...modifiers">
  Label
</button>

<a href="..." class="btn ...modifiers">
  Label
</a>
```

Moet worden:
```html
<button type="..." class="btn ...modifiers">
  <span>Label</span>
</button>

<a href="..." class="btn ...modifiers">
  <span>Label</span>
</a>
```

Iconen in `.btn` krijgen geen `float: left` meer en is daarom geen block-element meer. Zoals alle inline elementen is _whitespace_ altijd _significant whitespace_. Het is van belang dat tussen het label en icoon geen whitespace staat.

**Let op:** Frontend frameworks/libraries genereren markup niet altijd zoals het template is opgebouwd.

```html
<!-- OK -->
<... class="btn ...">
  <span>Label</span><svg class="di ..."></svg>
</...>

<!-- NOT OK -->
<... class="btn ...">
  <span>Label</span>
  <svg class="di ..."></svg>
</...>

<... class="btn ...">
  <span>Label</span> <svg class="di ..."></svg>
</...>
```

##### Highlight-box component prefixen met `dso-` (#369)

Het highlight-box component is een van de laatste niet-Bootstrap componenten die geen `dso-` prefix had.

Voorheen:
```html
<div class="highlight-box">
  [..]
</div>
```

Moet worden:
```html
<div class="dso-highlight-box">
  [..]
</div>
```

De highlight-box had een aantal niet-prefixed modifiers:
* `highlight-box-yellow` -> `dso-yellow`
* `highlight-box-bordered` -> `dso-border`

`dso-drop-shadow` voldeed al aan de `dso-` prefix en is ongewijzigd.

## 8.5.0 - 30-09-2019

### Added
* Loaders: spinner en progress bar (#341)

### Changed
* Documentatie: Definition List (#310)

### Fixed
* Bevindingen formulier elementen (#407)

## 8.4.0 - 16-09-2019

### Added
* Focus states (#367)
* Buttons in alerts (#339)

### Changed
* Buttons verbeteringen (#337)
* Tabs optimalisatie (#354)
* Verbeterde contrastverhouding formulier elementen (#380)
* Line-height lager in alerts (#381)

### Fixed
* build: SASS Lint wordt niet in buildstraat gedraaid (#395)

## 8.3.0 - 02-09-2019

### Added
* Templates update. Nieuwe templates voor samenwerken (#329)
* Accordeon titels met koppen (#340)
* Gelijke hoogte kolommen voor highlight-box (#365)

### Fixed
* Afbeelding over de volledige breedte: onnodige margin bottom en typefout in SCSS variable (#370)

### Changed
* Titels H1-H4 kleur naar bosgroen (#374)

## 8.2.0 - 19-08-2019

### DEPRECATED
* In versie 6.0.1 is de Bootstrap Pagination als preview meegekomen. In deze release is oude DSO Pagination deprecated. Oplossing: Migreer naar de Bootstrap Pagination (#272)

### Added
* Winkelwagen component (#349)
* Highlight box stappenteller (#359)
* Full width Image (#336)
* Standaard lijn in .row element verwijderen (#360)

### Fixed
* Inline radios met error heeft teveel ruimte tussen keuzes en foutmelding (#342)

## 8.1.0 - 05-08-2019

### Added
* Highlight Box restyling en variaties (#325)
* Stappenteller boven whitebox (#326)

## 8.0.1 - 26-07-2019

### Fixed
* Search Bar niet conform ontwerp (#347)
* Formulier Files groep niet conform ontwerp (#346)

## 8.0.0 - 22-07-2019

### Added
* Formulier: Files component (#328)

### Changed
* **BREAKING**: Expliciete zoek knop bij zoekbalken (#298)

## 7.3.1 - 08-07-2019

### Fixed
* Variabele voor DSO's icon-font mist (#333)

## 7.3.0 - 17-06-2019

### Changed
* Redesigned "Accordion" component (#307)
* Redesigned "Button" component (#308)
  * Class modifier `.dso-no-top-border` op accordion's bestaat niet meer en kan veilig worden verwijderd.
* Headings typografie aangepast (#311)
* Font Asap update improvement (#318)
* Documentatie: Startgids en toelichting Modal component (#322)

### Fixed
* Verticale uitlijning table button-span elementen en tekst elementen gaat niet bij alle button-elementen goed bug (#317)

## 7.2.0 - 27-05-2019

### Added
* DSO IconFont (#261)

### Changed
* Margins hr-element aanpassingen (#312)
* Verticale uitlijning table button-span elementen en tekst elementen (#305)

## 7.1.0 - 16-04-2019

### Added
* Underline bij hover op anchor (#299)

### Changed
* Header margin-bottom naar 8px (#297)

## 7.0.1 - 15-04-2019

### Fixed
* Margins van paragraph in `.dso-conclusion` (#295)

## 7.0.0 - 10-04-2019

### Changed
* **BREAKING**: Tooltip positioneren (#281)
* In modals sluitenkruis standaard tonen (#275)

### Fixed
* Plaat in toelichting buiten formulier niet meer in het midden gepositioneerd (#291)

### Added
* Definition List component modifiers uitbreiden (#239)
* Verkleinen fontsize badges (van 16px naar 14px) (#269)

## 6.0.1 - 27-03-2019

### Fixed
* `.dso-info` als status-indicator in `.dso-accordion` krijgt onterecht achtergrondkleur (#289)

### Added
* Pagination conform Bootstrap markup preview (#272)

## 6.0.0 - 22-03-2019

In #282 is een nieuw component geintroduceerd. Voor dit component zijn de `form-field-info` componenten generiek beschikbaar gesteld. Dit betekent dat de volgende classnames zijn aangepast:
* `.dso-field-info` -> `.dso-info`
* `.dso-field-info-button` -> `.dso-info-button`

### Changed
* **BREAKING**: Conclusie component (#282)
* Kleur succes-icoon aanpassen naar #79b929 (#288)

### Fixed
* Anchor text-decoration: underline scopen tot .alert, .highlight-box, .dso-rich-content, en .dso-info (#286)
* Anchor visited state in .alert en .highlightbox naar tekstkleur (#285)

## 5.1.0 - 04-03-2019

### Added
* Whitebox component (#264)
* Alert heeft nu ook margin aan de bovenkant, mits deze niet bovenaan staat (#283)

### Changed
* Underline aanzetten bij standaard text links (#280)
* Link color in Alerts en Highlight box naar tekstkleur (#265)

### Documentation
* Component status bijwerken (#278)

## 5.0.0 - 15-02-2019

### Changed
* **BREAKING**: Tabs in lijn brengen met bootstrap markup (#268)

## 4.0.0 - 04-02-2019

### Added
* CSS regressie testing en de WCAG checker uitgeschakeld (#8)

### Fixed
* **BREAKING:** Header elementen kunnen over elkaar heen vallen (#178)
* Kleur aanpassing tabel caption (#259)
* Accordeon pijltje wordt kleiner op Hover (#253)
* Searchbar z-index (#241)
* Maximale hoogte van .dso-body in modal te klein / niet handig (#191)

### Changed
* **BREAKING:** Tooltip: Bootstrap markup handhaven (#252)
* Interlinie in .dso-rich-content (#233)

## 3.1.1 - 23-01-2019

### Fixed
* Plaat in `.dso-rich-content` in het midden positioneren moet gescoped worden op toelichtingenbox (#250)

## 3.1.0 - 02-01-2019

* Border onder hover/focus state (vervolg uit #31)
* Accordeon border-top schakelbaar maken (#152)
* Stappenteller in Koppen (#153)
* Info button for formfield labels (#190)
* Info textbox for formfields (#203)
* Added `.dso-tabs` component (#156)
* Plaat in `.dso-rich-content` in het midden positioneren (#242)

### Fixed
* Accordeon font-size naar 20px (#185)
* Tertiare button 16px, icon 18px (#186)
* Hamburger menu documentatie bijwerken met instructies voor scripting (#188)
* Lijnen van secundaire button niet altijd even dik (#193)
* Label spacing padding too small (#194)
* Icoon a.extern::after en dso-succes a::after beten elkaar (#204)
* Correctie berekening hoogte Fractal content-panel (#208)
* Externe link icoontje verspringt niet meer bij een dubbele regel (#205)
* Default height textarea (#216)

## 3.0.1 - 21-11-2018

### Added
* `.dso-rich-content` component ter documentatie (#228)
* highlight-box in `.dso-rich-content` support (#232)

### Fixed
* Table in .dso-rich-content styling zoals table.table, table-row classes toegevoegd (#220)
* Fix vertical margins on child elements of components with vertical padding possibly containing block elements. Wrapping the entire inner content in a single `div.dso-rich-content` can be omitted in the majority of cases. (#189)

## 3.0.0 - 13-09-2018

### Releasenotes
* #31: De markup is aangepast. De Bootstrap pagination is vervangen door een DSO pagination en de Bootstrap Pagination styling is uitgeschakeld.
* #71: Het search bar component is nieuw. Dit component moet doorgevoerd worden in de header en verwijderd worden uit het menu.
* #88: De CodeSniffer melding was tweedelig: De navigatiecomponenten kregen onterecht een role=presentation. Deze is verwijderd
* #113: Een groot aantal legacy components zijn verwijderd, zie issue voor meer informatie

### Added
- **BREAKING:** Added `.dso-label` component, disabled Bootstrap's label component (#103)
- **BREAKING:** Added `.dso-badge` component, disabled Bootstrap's badge component (#125)
- Hamburger menu small view example (#135)
- Tooltip component (#137)

### Changed
- **BREAKING:** Pagination redesign (#31)
- **BREAKING:** Searchbar redesign (#71)
- Formulieren "optioneel" omgedraaid naar "verplicht" (#146)
- Logo updaten (#167)

### Fixed
- **BREAKING:** HTML_CodeSniffer outdated - wrongfully not reporting errors (#88)
- **BREAKING:** WCAG errors in 2.0.0-alpha.2 (#143)
- **BREAKING:** Remove legacy components (#113)
- Disabled buttons with hover styles wrong (#145)
- Font-Awesome classnames fix FA v5 (#148)
- Checkbox display in IE 11 (#149)
- Modal repositions when content changes (#151)
- IE11 modal is positioned left (#163)
- Deprecated fontawesome-free-webfronts package used (#165)
- Icons.scss generated wrongly on unix-based OS (#168)
- `.dso-rich-content` in highlight-box component (#170)
- Iconen van zoeken en inloggen lijnen vreemd uit (#176)
- Header toont rond 800px breed helemaal geen menu (#177)

## 2.0.0 - 23-06-2018

### Releasenotes
* #60: De Bootstrap Modal heeft plaats gemaakt voor de DSO Modal. De Bootstrap Modal styling is uitgeschakeld.
* #61: De jumbotron volgens de DSO styling is in 2.0.0 geintroduceerd. Tegelijkertijd is de styling van de Bootstrap jumbotron uitgeschakeld.
* #87: De tabs en pills markup van bootstrap is komen te vervallen voor DSO specifieke markup.

### Changed
- **BREAKING:** Jumbotron component (#61)
- **BREAKING:** Smaller navs component for viewer (#87)
- Breadcrumbs, WCAG Contrast error plus margin adjustment (#112)
- Image replacement in documentatie (#132)

### Added
- **BREAKING:** Modal component (#60)
- Definition list component (#78)
- Smaller accordion icons (#121)
- Add Color Lime 20% to Toolkit (#114)
- Rich content component (#85)

### Fixed
- img in .hero-image has width but no height (#107)
- Asap font doesn't look sharp (#69)
- Font path is faulty (#136)
- Add "Zwart 5%" change "Zwart 10%" (#100)
- Primary Button WCAG Contrast Error (#111)

### Removed
- Deprecated styling for .form-field - legend (#100)

## 1.2.4 - 15-05-2018

### Changed
- Redone: Space missing between link text and icon (#126)

## 1.2.3 - 14-05-2018 [DEPRECATED]

This release has been deprecated in favour of 1.2.4. A bug was introduced in #126.

### Fixed
- img in .hero-image has width but no height (#107)
- Space missing between link text and icon (#126)

## 1.2.2 - 17-04-2018

### Fixed
- Invalid import path and build documentation (#105)

## 1.2.1 - 06-04-2018

### DEPRECATION INTRODUCED IN #94: Build error "NoLegend"
In de formulieren restyle zit een bug. Elke werkvorm in een formulier bestaat uit een `.form-group`. Dit is een `div`-element, behalve voor `.dso-radios` en `.dso-checkboxes`: Dan is het een `fieldset`.

Om de opbouw uniform te houden (`.form-group > .dso-label-container + .dso-field-container`) is het (voor `fieldset` verplichte) `legend` ten onrechte *in* de `.dso-label-container` beland. De regel is echter `fieldset > legend`.

De voorschriften zijn dus aangepast.

`< 1.2.1`
```html
<fieldset class="form-group dso-[checkboxes|radios]">
  <div class="dso-label-container">
    <legend>Welke auto</legend>
  </div>
  <div class="dso-field-container">
    [..]
  </div>
</div>
```

`>= 1.2.1`
```html
<fieldset class="form-group dso-[checkboxes|radios]">
  <legend class="dso-label-container">
    <label>Welke auto</label>
  </legend>
  <div class="dso-field-container">
    [..]
  </div>
</div>
```

De verkeerde notatie is deprecated maar zal visueel blijven werken. Vanaf 2.0.0 niet meer.

### Added
- Documentated .extern and .download modifiers in .btn (#74)

### Fixed
- Select input improvement (#93)
- Build error "NoLegend" (#94) (DEPRECATED NOTICE)

## 1.2.0 - 30-03-2018

De `1.2.0` release bestaat uit onderstaande samen met:
* #89: Duplicate line in table header
* Tijdelijke oplossing in afwachting van #71
* Een fix wat in #75 is stukgemaakt van #34

**Belangrijk: De *Input group* componenten in de "Button" variant zijn praktisch bijgetrokken maar zijn nog in afwachting van een redesign**
**Belangrijk: De WCAG checker geeft bij Formulieren, Checkboxen en Radios aan dat er fieldsets zijn die geen legend hebben. De voorschriften geven echter WEL een `<legend>`. Uitzoeken in #94**

### 1.2.0-beta.0 - 23-03-2018
Vandaag is de eerste beta van de `1.2.0` uitgekomen. Dit betekent
* dat de API (in principe) vast staat
* features niet meer zullen worden toegevoegd of verwijderd
* alleen nog maar bugs gefixed worden.

Vrijdag 30 maart komt de definitieve release uit. Bugs die na 30 maart worden gemeld, zullen in 1.2.1 worden gefixed. Hier staat geen release schema voor. Er kan snel gereleased worden. Nieuwe features worden in 1.3.0 of 2.0.0 uitgebracht.

Deze release is bijzonder: Het is "maar" een minor increment. Volgens SemVer zou dit non-breaking moeten zijn, maar deze release bevat maar liefst 5 (!) issues die breaking in de codebase zijn. Dit is een zeer onwenselijke situatie, maar we kunnen nu niet anders meer. In het vervolg:
* zullen breaking changes een major increment zijn
* zullen breaking changes aangekondigd worden en waar mogelijk zal een change backwards compatible zijn en "deprecated" worden gemarkeerd

De breaking changes zitten niet alleen in de componenten maar ook in de filosifie van de DSO Toolkit. De toolkit is sinds 1.2.0 *framework agnostisch*: Dit betekent 100% CSS. Waar de toolkit voor een expliciete dependency op jQuery had, wordt er nu geen toolkit javascript meer gemaakt en/of verwacht. De componenten met breaking changes zijn alert, accordion, formulieren en buttons.

### Geen jQuery dependency
In [#72](https://github.com/dso-toolkit/dso-toolkit/issues/73) heb ik een uitleg gegeven waarom de jQuery dependency is verdwenen. Sinds 1.2.0 levert de toolkit geen javascript meer, en heeft ook geen javascript framework meer nodig. De implementator moet zich houden aan de voorschriften die de stijlgids voorschrijft en de toolkit zorgt dan voor een site zoals DSO deze voorschrijft.

### Accordion
Het eerste component dat bovenstaande breaking change meteen voelt, is de accordion. Los daarvan, is er ook een nieuw design.

De vorige accordion was gebasseerd op Bootstrap, voor zover dat al kan: Bootstrap heeft geen "dedicated" Accordion. In plaats daarvan kan de Panel-markup worden verrijkt, waarna met `collapse.js` een accordion kan worden gemaakt.

Deze aanpak werkt prima, mits je tevreden bent met een jQuery dependency en niet zoveel aan Bootstrap's panel styling hoeft te doen. Maak je gebruik van een SPA framework, of genereer je markup serverside werd het iets lastiger. Daarbij was het ontwerp van DSO totaal conflicterend met Bootstraps panel design en moest er veel worden tegengestijld.

Nu de toolkit geen javascript meer levert, is de demo pagina statisch geworden. Er kan immers geen interactie meer worden getoond. Bijkomend voordeel is dat Bootstrap's Panel markup niet meer als basis dient. Samen met het complexere design is er voor een complete (breaking) overhaul gekozen.

De oude accordion had een root-element `.accordion`. Daarin staan meerdere `.panel`s.

```html
<div class="accordion">
  <div class="panel">
    <a class="section-toggle"href="#panel1">
      <span class="toggle-icon"></span>
      <h2>Paneel 1<span class="fa fa-check"></span></h2>
    </a>
    <div class="section-body collapse">
      <p>En dit is de inhoud van <strong>Paneel 1</strong></p>
    </div>
  </div>
</div>
```

De nieuwe accordion begint met een `.dso-accordion`.

```html
<div class="dso-accordion">
  <div class="dso-accordion-section dso-warning dso-open">
    <div class="dso-section-handle">
      <a href="#">Plaats van het bouwwerk</a>
    </div>
    <div class="dso-section-body">
      <p>En dit is de inhoud van <strong>Plaats van het bouwwerk</strong></p>
    </div>
  </div>
</div>
```

In een `.dso-accordion` staan `.dso-accordion-section`s. Elke sectie heeft altijd een `.dso-section-handle`. In de handle staat een `a`. De click event moet op de `a` staan en waar mogelijk en logisch ook echt een change in de URL zijn.

Als een accordion open is, staat op het section element de class `.dso-open`. Deze verzorgt de oranje tekstkleur en het chevron-up icon.

Naast het handle-element staat het body element: `.dso-section-body`.

* Staat er geen `.dso-open` op het section element, krijgt de `.dso-section-body` een `display: none`.
* Een section kan vier modifiers hebben: `dso-success`, `dso-info`, `dso-warning` en `dso-danger`.

### Alert
Alert's hadden altijd al vier states. Deze 4 states zijn verrijkt met iconen. Voorheen kon elk icoon in de Alert geplaatst worden.

* De voorgeschreven markup bij het gebruik van iconen is anders.
* Er is geen dikgedrukt label meer voorafgaand aan de melding.

De oude Alert met icoon:

```html
<div class="alert alert-success" role="alert">
  <span class="fa fa-check" aria-hidden="true"></span>
  <span class="sr-only">Success</span> De wijziging is opgeslagen!
</div>
```

Het `span` element voor het icon is komen te vervallen. Een icoon zit komt voortaan standaard bij het soort melding: `success`, `info`, `warning` en `danger.

Bij een alert zonder icoon betekent dat het `<strong>TYPE</strong>` element voorafgaand aan de melding niet meer gemaakt wordt.

Nieuwe alert:

```html
<div class="alert alert-success" role="alert">
  De wijziging is opgeslagen!
</div>
```

### Buttons
De expliciete Call to Action buttons zijn opgegaan in de `btn-primary`. Visueel kan hetzelfde resultaat worden bereikt door `.cta-primary` te vervangen met `.btn.btn-primary` en `.cta-default` met `.btn.btn-default`.

### Formulieren

Formulieren zijn compleet brekend geworden. Het is zo veel dat het niet haalbaar is om dat hier uiteen te zetten.

* De kolomverdeling van een "Form horizontal" was eerst 25/75. Dat is nu 50/50
* Een formulier bestaat uit `.form-group` elementen. De groep elementen voor een "Form horizontal" en "Form vertical" zijn nu gelijk geworden. Met een modifier class `.form-horizontal` op de `<form>` wordt het formulier responsive.
* Checkboxen en radio's zijn volgens DSO ontwerp (niet meer default browser gedrag)
* DSO classnames zijn nu prefixed met `dso-`.


Elke veld in het formulier begint in een `.form-group`. Op hetzelfde element bevindt zich de validatie, required en type modifiers. Als het veld een radio of checkbox werkvorm betreft, is het root element geen `div` maar `fieldset` en is het element `label` in de `.dso-label-container` vervangen met een `legend`.

Een verplicht, ongeldig ingevuld tekstveld ziet er als volgt uit:

```html
<!-- oud -->
<div class="form-group input text">
  <label for="group_input_voorbeeld" class="control-label">
    Voornaam
  </label>
  <div class="field-container">
    <input type="text" id="group_input_voorbeeld" class="form-control" />
  </div>
</div>

<!-- nieuw -->
<div class="form-group dso-input dso-input-text dso-invalid dso-required">
  <div class="dso-label-container">
    <label for="voornaam" class="control-label">
      Voornaam
    </label>
  </div>
  <div class="dso-field-container">
    <input type="text" id="voornaam" class="form-control" required>
  </div>
</div>
```

De nieuwe voorschriften geven veel meer houdvast voor de toekomst. Wij begrijpen dat dit een heftige change is, maar we hebben ervoor gekozen om het nu goed te doen in plaats van verder te pleisteren en onszelf (en jullie) later tegen te komen.

Op de `.form-group` staat een `.dso-input` en `.dso-input-text`. Het veld wordt ongeldig aangegeven door `.dso-invalid`. Als een ongeldig veld geldig wordt gemaakt, vervangt de class `.dso-valid` de `.dso-invalid` class. Een veld dat nog nooit ongeldig is geweest krijgt geen `dso-valid` class.

Een verplicht veld wordt met `.dso-required` aangegeven. **Zorg er nog steeds voor dat de interactieve elementen (input, select en textarea) van een `required` attribuut worden voorzien**. De `.dso-required` class is slechts visueel.

Een `.form-group` bevat ook de werkvorm modifiers:
* `.dso-checkboxes` (Let op: Root element is een `fieldset`)
* `.dso-confirm`
* `.dso-input.dso-input-TYPE` waar `TYPE` een van de volgende waardes is: `date`, `datetime-local`, `email`, `month`, `number`, `password`, `range`, `search`, `tel`, `text`, `time`, `url`, `week`.
* `.dso-radios` (Let op: Root element is een `fieldset`)
* `.dso-select`. Als het een `select[multiple]` is, staat er ook een `.dso-multiple` op de `.form-group`.
* `.dso-static`.
* `.dso-textarea`.

Als de `.form-group` *geen* `.dso-required` modifier heeft komt er "optioneel" naast het veld label te staan.

### Pager
Pagers bevatten geen iconen meer:

```html
<nav aria-label="Zoekresultaten pager">
  <ul class="pager">
    <li class="previous">
      <a href="#">
        <span aria-hidden="true">&larr;</span> <!-- Dient niet meer gebruikt te worden -->
         Vorige
      </a>
    </li>
    <li class="next disabled">
      <a href="#">
        Volgende
        <span aria-hidden="true">&rarr;</span> <!-- Dient niet meer gebruikt te worden -->
      </a>
    </li>
  </ul>
</nav>
```

### Added
- Documentation: Layout (#18)
- Favicon (#12)
- Build tools: developer mode (#44)
- Fractal collator improvement (#82)

### Changed
- BREAKING: Accordion redesign (#39)
- BREAKING: Formulieren: Tekstvelden en labels (#32)
- BREAKING: Buttons redesign (#25)
- BREAKING: Alert design improvements (#22)
- BREAKING: Pager redesign (#27)

- Typography (#14)
- Updated `access-sniff` package to version 3.1.0 (#16)
- Documentation: Colors update (#26)
- FontAwesome 5 (#40)
- Footer redesign (#35)
- Gutter width is 15px instead of 16px (#67)
- Wrong font in Navs component (#80)
- Responsive hamburger menu styling (#72)
- Button modifiers do not work properly on anchors (#75)
- Radiobuttons redesign (#43)
- Checkboxes redesign (#42)
- Space missing between link text and icon (#126)

## 1.1.0 - 2017-01-19
### Changed
- Changed nav variant `tabs` styling (#4)
- Accordion's arrow animates when opened or closed (#2)
- Accordion has a bigger click area (#3)

## [1.0.6] - 2018-02-12
### Changed
Node 9 compatible package.json (#11)

### Fixed
- In small viewport the hamburgermenu button active state forces button below search field (#10)
- img in .hero-image has width but no height (#107)

## [1.0.5] - 2017-12-01 (Re-released 2018-09-02)
The source code is moved to a public GitHub repository. Source code of versions older than 1.0.5 are not published, and are only available through NPM.

### Added
- "News article" example
- Anchor types "external" and "download"

### Changed
- All components are marked as `ready`
- An external anchor should have a `target="_blank"`

### Fixed
- Wrong `@font-family` in Asap `@font-face`

## [1.0.0] - 2017-10-31
Initial release

# Release procedure

## Een release uitbrengen

Een release heeft een [SemVer](https://www.semver.org/) versienummer en een emoji.
De emoji wordt gebruikt in de `CHANGELOG.md`, de release commit message, de Github milestone en de aankondiging van de release in Slack.
De emoji die gekozen wordt mag nog niet eerder gebruikt zijn. Controleer dit door de emoji te zoeken in de `CHANGELOG.md`. Komt de emoji niet voor dan mag die gebruikt worden.

In de beschrijving van de release procedure wordt versie `67.0.0` en emoji 😍 als voorbeeld gebruikt.
Alle commando's moeten in de root van het project op de lokale computer van de developer worden uitgevoerd.

Dit is de release procedure:

1. Check lokaal de `master`-branch uit en zorgt dat deze up-to-date is.
2. Controleer of de Github milestone `67.0.0` volledig is. Zijn de issues van alle squash-commits in de
   `master`-branch sinds de vorige release toegevoegd aan de milestone? De Github milestones van DSO Toolkit
   zijn hier te vinden: https://github.com/dso-toolkit/dso-toolkit/milestones.
3. Voer het commando `pnpm release --version 67.0.0 --emoji 😍` uit:

   Toelichting:
   - In `CHANGELOG.md` voegt dit script bovenin onder `## Next` een kop toe met daarin de emoji van de release, het
     versienummer en de datum van de release:

     `## 😍 Release 67.0.0 - 2024-11-14`.

   - In de `package.json` van `angular-workspace/projects/component-library`, `packages/react` en `packages/dso-toolkit` wordt het versienummer bijgewerkt.
   - In de `package.json` van `angular-workspace/projects/component-library` en `packages/react` wordt het versienummer van de peerDependency `dso-toolkit` bijgewerkt.
   - De blogpost in `website/blog/next.mdx` krijgt de versie, de emoji en de datum van de release. Het bestand krijgt de
     definitieve naam, bijvoorbeeld `website/blog/2024/11-14-dso-toolkit-67.0.0.mdx`, en `draft: true` vervalt. Daarna
     maakt het script een nieuwe `next.mdx` uit `website/blog/_template.mdx`. Is `next.mdx` gelijk aan het template, dan
     heeft de release geen blogpost.

4. Heeft de release een blogpost, controleer die dan: staat er een auteur bij, en staat er geen tekst meer in uit het
   template?
   Bouw daarna de website met `pnpm --filter website build-www`. Een kapotte link in de post valt nu pas op, want de
   build slaat een post met `draft: true` over.
5. De gewijzigde bestanden (3x `package.json`, `CHANGELOG.md` en eventueel de blogpost en `next.mdx`) moeten gecommit worden op de `master`-branch met de volgende commit-message: `😍 Release 67.0.0`.
   Vervolgens pushen we deze release-commit naar origin. Dit triggert een build van de `master`-branch. Heeft de release een blogpost, dan staat die na een paar minuten online.
6. Wanneer de build van de `master`-branch gereed is, voorzien we de release-commit van de tag `v67.0.0`. Dit
   triggert de release-build, die resulteert in het publiceren van versie `67.0.0` van de 3 npm-packages:
   `dso-toolkit`, `@dso-toolkit/angular` en `@dso-toolkit/react`.
7. Als de release-build gereed is versturen we in Slack in 3 workspaces/channels een aankondiging. Dat doen we in
   #general van DSO Toolkit, #dso-obo-release van Kadaster-IT en #release_toolkit van DSO-LV. Dit is een voorbeeld
   van de aankondiging:

   > 😍 Zojuist is DSO Toolkit 67.0.0 uitgekomen. Bekijk de [CHANGELOG](https://github.com/dso-toolkit/dso-toolkit/blob/master/CHANGELOG.md#-release-6700---2024-11-14) en de [blogpost](https://www.dso-toolkit.nl/blog/2024/11/14/dso-toolkit-67.0.0).

   De verwijzing in het bericht naar de blogpost is optioneel.

8. Controleer vervolgens of `What's Changed`-sectie van de [release tag](https://github.com/dso-toolkit/dso-toolkit/releases/tag/v67.0.0)
   in GitHub volledig is. Is dit niet het geval dan moet deze nog handmatig worden aangevuld.
9. Als laatste kan de Github milestone gesloten worden door op
   https://github.com/dso-toolkit/dso-toolkit/milestones van milestone `67.0.0` eerst op "edit" te klikken,
   de Due date in te vullen en vervolgens op "Close milestone" te klikken.

## Een tussenrelease uitbrengen

Een tussenrelease is een officiële release op een oudere versie, bijvoorbeeld `67.0.1` terwijl `68.0.0` al uit is. Zo
krijgt een afnemer een bugfix zonder eerst naar de nieuwste versie te gaan.

:::warning

Voor versie 107 en ouder zijn extra handelingen nodig, zie [Versie 107 en ouder](#versie-107-en-ouder).

:::

1. Maak een branch vanaf de tag van de versie die je wilt herstellen: `git switch -c "#2345-korte-omschrijving" v67.0.0`.
   Draai daarna `pnpm install`, want de dependencies kunnen anders zijn.
2. Zet de bugfix op de branch, met een aantekening in `CHANGELOG.md` onder `## Next`.
3. Voer `pnpm release --version 67.0.1 --emoji <emoji>` uit, en commit de wijzigingen met als message
   `<emoji> Release 67.0.1`.
4. Push de branch en wacht tot de build klaar is. De e2e-tests kunnen falen, omdat de screenshots van een oude versie
   niet bewaard blijven.
5. Voorzie de release-commit van de tag `v67.0.1` en push de tag.
6. Merge de branch na de release in `master` met een merge commit. Houd bij conflicten in de `package.json` bestanden de
   versie van `master` aan. Zet de release in `CHANGELOG.md` op volgorde van datum, onder `## Next`.

Vanaf de eerste release na 107 ziet de buildstraat zelf dat de versie lager is dan `latest` op npm. De dist-tag `latest`
en de "Latest" release in GitHub veranderen dan niet. Omdat npm een dist-tag vereist, publiceert de buildstraat onder de
dist-tag `maintenance-release`. Die is tijdelijk: de eerstvolgende build van `master` of een andere branch ruimt de
dist-tag op. Een afnemer installeert een tussenrelease dus met het versienummer: `npm install dso-toolkit@67.0.1`.

### Versie 107 en ouder

Een tag gebruikt de buildstraat uit de getagde commit. Tot en met versie 107 publiceert die altijd onder `latest`. Wie
daarna `dso-toolkit` installeert, krijgt de oude versie. Zet `latest` daarom direct na de build terug op de nieuwste
release, bijvoorbeeld `108.0.0`:

```bash
npm login
npm dist-tag add dso-toolkit@108.0.0 latest
npm dist-tag add @dso-toolkit/angular@108.0.0 latest
npm dist-tag add @dso-toolkit/react@108.0.0 latest
```

Tot en met versie 106 publiceert de buildstraat ook `@dso-toolkit/core`. Zet `latest` van dat package terug op
`106.1.0`, of op een nieuwere `106` als die er is.

Controleer ook of de nieuwste release in GitHub nog "Latest" is.

Versie 105.0.0 en ouder kan de buildstraat niet publiceren, want die gebruikt een npm-token dat niet meer bestaat. Publiceer
zo'n tussenrelease daarom lokaal, met je eigen npm-account.

## Een branch release uitbrengen

Een branch release gebruiken we als we een afnemer een sneak preview willen geven of als we willen verifiëren of een
wijziging in een component veilig gereleased kan worden. Een branch release komt alleen op npm. De Storybook van
de branch staat er al, want die wordt bij elke push op de branch bijgewerkt.

Een branch release krijgt geen tag in Git en geen release in GitHub. Die zijn er alleen voor officiële releases.

1. Zorg dat de branch aftakt van de laatste officiële release, en dat de naam begint met het nummer van het GitHub
   issue: `#2345-korte-omschrijving`.
2. Push de branch en wacht tot de build klaar is. De branch release draait de e2e-tests niet opnieuw.
3. Ga naar de workflow
   [Branch release](https://github.com/dso-toolkit/dso-toolkit/actions/workflows/branch-release.yml), klik op "Run
   workflow", kies de branch en start de workflow.
4. Als de workflow klaar is, staan de 3 npm-packages op npm. De versie staat in de samenvatting van de run.
5. Stuur een bericht naar de afnemer waarvoor de branch release is gemaakt.

De buildstraat bepaalt de versie, bijvoorbeeld `67.0.0-ghi-2345.12`:

- `67.0.0` is de versie in de `package.json` van de branch, dus van de officiële release waar de branch van aftakt.
- `ghi-2345` is het nummer van het GitHub issue.
- `12` is het nummer van de run in de workflow
  [Branch release](https://github.com/dso-toolkit/dso-toolkit/actions/workflows/branch-release.yml). Zo zie je welke run de
  versie heeft gepubliceerd. De nummers zijn van alle branches samen, dus per issue slaan ze soms een nummer over.

De packages krijgen de naam van de branch als dist-tag. Een afnemer installeert de laatste branch release van de branch
`#2345-korte-omschrijving` dus met `npm install --save-exact dso-toolkit@ghi-2345-korte-omschrijving`. De dist-tag
`latest` verandert niet.

Een afnemer moet de versie exact vastzetten, daarom `--save-exact`. Zonder die optie komt `^67.0.0-ghi-2345.12` in de
`package.json`. Dan kan npm bij een update `67.0.0` kiezen, zonder de wijziging uit de branch.

De Storybook van de branch gebruikt dezelfde naam: `https://www.dso-toolkit.nl/ghi-2345-korte-omschrijving/`. In beide wordt
`#` vervangen door `ghi-`, worden hoofdletters kleine letters, en wordt elk ander teken dan een letter of cijfer een `-`.
Een lange naam wordt afgekapt op 100 tekens.

Verwijder de branch als het werk klaar is. Bij de eerstvolgende build verwijdert de buildstraat dan ook de dist-tag. De
versie zelf blijft op npm staan.

### Meerdere issues in één branch release

Moet een afnemer meerdere issues tegelijk verifiëren, voeg die dan samen op de branch van één van de issues, bijvoorbeeld
de epic. Maak vanaf die branch de branch release.

## Instellingen op npm

De buildstraat publiceert zonder token, met trusted publishing. Daarvoor heeft elk package (`dso-toolkit`,
`@dso-toolkit/react` en `@dso-toolkit/angular`) op npmjs.com twee trusted publishers, voor de repository
`dso-toolkit/dso-toolkit`:

| Workflow             | Publiceren | Allow npm dist-tag |
| -------------------- | ---------- | ------------------ |
| `ci.yml`             | aan        | aan                |
| `branch-release.yml` | aan        | uit                |

"Allow npm dist-tag" staat standaard uit. Zonder die optie kan `ci.yml` geen dist-tags opruimen. Een trusted publisher
hoort bij de bestandsnaam van de workflow. Hernoem je een workflow, pas dan ook deze instelling aan.

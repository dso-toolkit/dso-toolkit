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

4. Controleer of de map en de filenaam van de blogpost de juiste datum en naam bevatten (jaar/maand-dag-versie). Bijv.:
   `2024/11-14-dso-toolkit-67.0.0.mdx`. Controleer ook in de blogpost of de versie en emoji correct zijn.
5. De 4 of 5 resulterende gewijzigde bestanden (3x `package.json` en `CHANGELOG.md`, eventueel aangevuld met de gecorrigeerde naam van de blogpost) moeten gecommit worden op de `master`-branch met de volgende commit-message: `😍 Release 67.0.0`.
   Vervolgens pushen we deze release-commit naar origin. Dit triggert een build van de `master`-branch.
6. Wanneer de build van de `master`-branch gereed is, voorzien we de release-commit van de tag `v67.0.0`. Dit
   triggert de release-build, die resulteert in het publiceren van versie `67.0.0` van de 3 npm-packages:
   `dso-toolkit`, `@dso-toolkit/angular` en `@dso-toolkit/react`.
7. Als de release-build gereed is versturen we in Slack in 3 workspaces/channels een aankondiging. Dat doen we in
   #general van DSO Toolkit, #dso-obo-release van Kadaster-IT en #release_toolkit van DSO-LV. Dit is een voorbeeld
   van de aankondiging:

   > 😍 Zojuist is DSO Toolkit 67.0.0 uitgekomen. Bekijk de [CHANGELOG](https://github.com/dso-toolkit/dso-toolkit/blob/master/CHANGELOG.md#-release-6700---2024-11-14) en de [blogpost](https://www.dso-toolkit.nl/67.0.0/blog).

   De verwijzing in het bericht naar de blogpost is optioneel.

8. Controleer vervolgens of `What's Changed`-sectie van de [release tag](https://github.com/dso-toolkit/dso-toolkit/releases/tag/v67.0.0)
   in GitHub volledig is. Is dit niet het geval dan moet deze nog handmatig worden aangevuld.
9. Als laatste kan de Github milestone gesloten worden door op
   https://github.com/dso-toolkit/dso-toolkit/milestones van milestone `67.0.0` eerst op "edit" te klikken,
   de Due date in te vullen en vervolgens op "Close milestone" te klikken.

## Een branch release uitbrengen

Een branch release gebruiken we als we een afnemer een sneak preview willen geven of als we willen verifiëren of een
wijziging in een component veilig gereleased kan worden. Een branch release komt alleen op npm. De website en Storybook
van de branch staan er al, want die worden bij elke push op de branch bijgewerkt.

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

De website van de branch gebruikt dezelfde naam: `https://www.dso-toolkit.nl/ghi-2345-korte-omschrijving/`. In beide wordt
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

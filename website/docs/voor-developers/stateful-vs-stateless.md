# Stateful vs. stateless

De Web Components van de toolkit zijn zo veel mogelijk stateless. Een component houdt dan niet zelf bij of het open of dicht is, of welk item actief is. Dat doet jouw applicatie:

1. Je geeft de state door met een property.
2. De gebruiker doet iets, en het component meldt dat met een event.
3. Je applicatie werkt de state bij en geeft de nieuwe waarde door.

```html
<dso-accordion-section handle-title="Bouwregels">...</dso-accordion-section>
```

```js
const section = document.querySelector("dso-accordion-section");

section.addEventListener("dsoToggleClick", (event) => {
  section.open = event.detail.open;
});
```

Luister je niet naar het event, dan gebeurt er bij een klik dus niets.

## Waarom stateless?

Onze eerste Web Components hielden hun state wel zelf bij. Dat leek minder werk voor afnemers, maar een applicatie wil die state vaak ook kennen of veranderen. Denk aan een open paneel dat in de URL staat, of een uitklapper die reageert op een knop ergens anders op de pagina.

De state staat dan op twee plekken: in het component en in de applicatie. Die twee moet je gelijk houden, en op het moment van een wijziging zijn ze dat even niet. Het is dan onduidelijk welke van de twee klopt.

Bij een stateless component is er één plek waar de state klopt, en gaat de data één kant op. Dat past bij hoe frameworks zoals Angular en React werken. Je hebt iets meer properties en events nodig, maar je hoeft niets te synchroniseren.

## Welke state houdt een component wel bij?

Alleen state waar een applicatie niets mee hoeft, zoals het resultaat van een meting: past een tekst nog op de regel, of moet die worden afgekapt?

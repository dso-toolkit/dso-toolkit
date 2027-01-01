<p align="center">
  <a href="https://www.dso-toolkit.nl"><img src="https://www.dso-toolkit.nl/img/logo.png" alt="Website van de DSO Toolkit" width="96" /></a>
</p>

<h1 align="center">DSO Toolkit</h1>

<p align="center">Web Components, HTML/CSS componenten en styling van de DSO Toolkit, het design system van de DSO-LV.</p>

<p align="center">
  <a href="https://www.dso-toolkit.nl/voor-developers"><strong>Documentatie</strong></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dso-toolkit"><img src="https://img.shields.io/npm/v/dso-toolkit?label=npm&color=275937" alt="dso-toolkit op npm" /></a>
</p>

## Aan de slag

```sh
npm install dso-toolkit
```

Laad de stylesheet en registreer de componenten die je gebruikt:

```ts
import "dso-toolkit/dist/dso.css";
import { defineCustomElementDsoAlert } from "dso-toolkit";

defineCustomElementDsoAlert();
```

Daarna gebruik je ze als gewone HTML, in elk framework:

```html
<dso-alert status="success">Je aanvraag is verstuurd.</dso-alert>
```

Voor React en Angular zijn er bindings: [`@dso-toolkit/react`](https://www.npmjs.com/package/@dso-toolkit/react) en [`@dso-toolkit/angular`](https://www.npmjs.com/package/@dso-toolkit/angular). Liever zonder npm? Gebruik dan het [CDN](https://www.dso-toolkit.nl/voor-developers/cdn).

Hoe je de componenten gebruikt, lees je in de [documentatie](https://www.dso-toolkit.nl/voor-developers).

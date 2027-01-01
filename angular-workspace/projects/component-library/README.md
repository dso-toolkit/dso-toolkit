<p align="center">
  <a href="https://www.dso-toolkit.nl"><img src="https://www.dso-toolkit.nl/img/logo.png" alt="Website van de DSO Toolkit" width="96" /></a>
</p>

<h1 align="center">DSO Toolkit voor Angular</h1>

<p align="center">Angular bindings voor de Web Components van de <a href="https://www.npmjs.com/package/dso-toolkit">DSO Toolkit</a>, het design system van de DSO-LV.</p>

<p align="center">
  <a href="https://www.dso-toolkit.nl/voor-developers"><strong>Documentatie</strong></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@dso-toolkit/angular"><img src="https://img.shields.io/npm/v/@dso-toolkit/angular?label=npm&color=275937" alt="@dso-toolkit/angular op npm" /></a>
</p>

## Aan de slag

Installeer de bindings naast `dso-toolkit`, in dezelfde versie:

```sh
npm install dso-toolkit @dso-toolkit/angular
```

Voeg `dso-toolkit/dist/dso.css` toe aan de stylesheets van je applicatie. De bindings registreren de Web Components zelf.

```ts
import { Component } from "@angular/core";
import { DatePickerChangeEvent, DsoDatePickerCustomEvent } from "dso-toolkit";

import { DsoDatePicker } from "@dso-toolkit/angular";

@Component({
  selector: "app-example",
  imports: [DsoDatePicker],
  template: `<dso-date-picker [value]="date" (dsoDateChange)="onDateChange($event)" />`,
})
export class ExampleComponent {
  date = "";

  onDateChange(event: DsoDatePickerCustomEvent<DatePickerChangeEvent>) {
    this.date = event.detail.value;
  }
}
```

Hoe je de componenten gebruikt, lees je in de [documentatie](https://www.dso-toolkit.nl/voor-developers).

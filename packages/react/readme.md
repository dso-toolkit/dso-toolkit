<p align="center">
  <a href="https://www.dso-toolkit.nl"><img src="https://www.dso-toolkit.nl/img/logo.png" alt="Website van de DSO Toolkit" width="96" /></a>
</p>

<h1 align="center">DSO Toolkit voor React</h1>

<p align="center">React bindings voor de Web Components van de <a href="https://www.npmjs.com/package/dso-toolkit">DSO Toolkit</a>, het design system van de DSO-LV.</p>

<p align="center">
  <a href="https://www.dso-toolkit.nl/voor-developers"><strong>Documentatie</strong></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@dso-toolkit/react"><img src="https://img.shields.io/npm/v/@dso-toolkit/react?label=npm&color=275937" alt="@dso-toolkit/react op npm" /></a>
</p>

## Aan de slag

Installeer de bindings naast `dso-toolkit`, in dezelfde versie:

```sh
npm install dso-toolkit @dso-toolkit/react
```

Laad de stylesheet en gebruik de componenten. De bindings registreren de Web Components zelf.

```tsx
import "dso-toolkit/dist/dso.css";
import { useState } from "react";

import { DsoDatePicker } from "@dso-toolkit/react";

export function App() {
  const [date, setDate] = useState("");

  return <DsoDatePicker value={date} onDsoDateChange={(event) => setDate(event.detail.value)} />;
}
```

Hoe je de componenten gebruikt, lees je in de [documentatie](https://www.dso-toolkit.nl/voor-developers).

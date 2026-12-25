import {
  AccordionSectionActiveChangeEvent,
  AccordionSectionToggleClickEvent,
  DsoAccordionSectionCustomEvent,
} from "dso-toolkit";
import { html } from "lit-html";

import { AccordionSection } from "../../../components/accordion/accordion.models.js";
import { Label } from "../../../components/label/label.models.js";
import { symbol } from "../../../components/plekinfo-card/plekinfo-card.content.js";
import { PlekinfoCard } from "../../../components/plekinfo-card/plekinfo-card.models.js";
import { plekinfoCardTemplate } from "../../../components/plekinfo-card/plekinfo-card.template.js";

function isAccordionSection(target: EventTarget | null): target is HTMLDsoAccordionSectionElement {
  return target instanceof HTMLElement && target.localName === "dso-accordion-section";
}

function dsoToggleClick(event: DsoAccordionSectionCustomEvent<AccordionSectionToggleClickEvent>) {
  if (isAccordionSection(event.target)) {
    event.target.open = event.detail.open;
  }
}

function dsoActiveChange(event: DsoAccordionSectionCustomEvent<AccordionSectionActiveChangeEvent>) {
  if (isAccordionSection(event.target)) {
    event.target.active = event.detail.next;
  }
}

export function plekinfoCardInAccordionSections(): AccordionSection[] {
  const meta: Label = { status: "warning", compact: true, label: "Ontwerp" };
  const interaction = { checked: false, accessibleLabel: "Schakel activiteit in of uit" };

  return [
    {
      handleTitle: "Bouwactiviteit (3)",
      heading: "h2",
      open: true,
      activatable: true,
      active: false,
      dsoToggleClick,
      dsoActiveChange,
      content: html`
        ${plekinfoCardTemplate({
          heading: "Bouwactiviteit",
          href: "#",
          targetBlank: false,
          interaction,
          items: [
            {
              symbool: symbol("vgz023"),
              label: "vergunningplicht",
              sublabel: "in: bebouwde kom, industriezone, dijkgebied",
            },
            {
              symbool: symbol("vszt030"),
              label: "toegestaan",
              sublabel: "in: ontwikkelzone",
              meta,
            },
            {
              symbool: symbol("vgz023"),
              label: { value: { was: "vergunningplicht", wordt: "toegestaan" } },
              sublabel: "in: buitengebied",
            },
          ],
        } satisfies PlekinfoCard)}
      `,
    },
    {
      handleTitle: "Omgevingsnorm (4)",
      heading: "h2",
      open: true,
      activatable: true,
      active: false,
      dsoToggleClick,
      dsoActiveChange,
      content: html`
        ${plekinfoCardTemplate({
          heading: "Maximale bouwhoogte",
          href: "#",
          targetBlank: false,
          interaction,
          items: [
            {
              symbool: symbol("vgz023"),
              label: "10 meter",
            },
            {
              symbool: symbol("vgz023"),
              label: "12 meter",
              meta,
            },
            {
              symbool: symbol("vgz023"),
              label: "14 meter",
            },
            {
              symbool: symbol("vgz023"),
              label: "18 meter",
            },
          ],
        } satisfies PlekinfoCard)}
      `,
    },
  ];
}

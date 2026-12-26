import { ArgTypes } from "@storybook/web-components-vite";
import { html } from "lit-html";
import { HandlerFunction } from "storybook/actions";
import { fn } from "storybook/test";

import { argTypeAction } from "../../shared/arg-type-action.js";

import { FormGroupStatic } from "./form-group-static.models.js";

export interface FormGroupStaticArgs {
  id: string;
  label: string;
  value: string;
  edit: boolean;
  infoButtonHandler: HandlerFunction;
  infoButtonLabel: string;
  infoActive: boolean;
  infoText: string;
  infoCloseHandler: HandlerFunction;
  infoFixed: boolean;
}

export const formGroupStaticArgs: FormGroupStaticArgs = {
  id: "mijn-static",
  label: "Kleur van object",
  value: "rood",
  edit: false,
  infoButtonLabel: "Toelichting bij veld",
  infoActive: false,
  infoText: "Deze kleur wordt gebruikt om het object op de kaart te tonen.",
  infoFixed: false,
  infoButtonHandler: fn(),
  infoCloseHandler: fn(),
};

export const formGroupStaticArgTypes: ArgTypes<FormGroupStaticArgs> = {
  id: {
    control: {
      type: "text",
    },
  },
  label: {
    control: {
      type: "text",
    },
  },
  value: {
    control: {
      type: "text",
    },
  },
  edit: {
    control: {
      type: "boolean",
    },
  },
  infoActive: {
    control: {
      type: "boolean",
    },
  },
  infoButtonHandler: argTypeAction(),
  infoButtonLabel: {
    control: {
      type: "text",
    },
  },
  infoText: {
    description: "Platte tekst voor de toelichting. HTML wordt niet geïnterpreteerd.",
    control: {
      type: "text",
    },
  },
  infoCloseHandler: argTypeAction(),
  infoFixed: {
    control: {
      type: "boolean",
    },
  },
};

export function formGroupStaticArgsMapper(a: FormGroupStaticArgs): FormGroupStatic {
  return {
    group: "static",
    id: a.id,
    label: a.label,
    value: a.value,
    edit: a.edit,
    infoButton:
      a.infoButtonLabel && a.infoText
        ? {
            dsoToggle: (e) => a.infoButtonHandler(e.detail),
            active: a.infoActive,
            label: a.infoButtonLabel,
          }
        : undefined,
    info:
      a.infoButtonLabel && a.infoText
        ? {
            active: a.infoActive,
            fixed: a.infoFixed,
            dsoClose: (e) => a.infoCloseHandler(e.detail),
            closeLabel: `Sluit toelichting ${a.label}`,
            content: html`<div class="dso-rich-content">
              <h5>Toelichting</h5>
              <p>${a.infoText}</p>
            </div>`,
          }
        : undefined,
  };
}

import { ArgTypes } from "@storybook/web-components-vite";
import { HandlerFunction } from "storybook/actions";
import { fn } from "storybook/test";
import { v4 as uuidv4 } from "uuid";

import { argTypeAction } from "../../shared/arg-type-action.js";

import { FormGroupCheckboxes } from "./form-group-checkboxes.models.js";
import { FormGroupState } from "./form-group.base-model.js";

export interface FormGroupCheckboxesArgs {
  id: string;
  label: string;
  state?: FormGroupState;
  required: boolean;
  disabled: boolean;
  errorText?: string;
  helpText?: string;
  infoButtonHandler: HandlerFunction;
  infoButtonLabel: string;
  infoActive: boolean;
  infoText: string;
  infoCloseHandler: HandlerFunction;
  infoFixed: boolean;
}

export const formGroupCheckboxesArgs: FormGroupCheckboxesArgs = {
  id: "mijn-checkboxes",
  label: "Checkboxes",
  required: false,
  disabled: false,
  infoButtonLabel: "Toelichting bij veld",
  infoActive: false,
  infoText: '<div class="dso-rich-content"><h5>Heading</h5><p>Rich text</p></div>',
  infoFixed: false,
  errorText: "Maak een keuze",
  infoButtonHandler: fn(),
  infoCloseHandler: fn(),
};

export const formGroupCheckboxesArgTypes: ArgTypes<FormGroupCheckboxesArgs> = {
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
  state: {
    options: [undefined, "invalid", "valid"],
    control: {
      type: "select",
    },
  },
  required: {
    control: {
      type: "boolean",
    },
  },
  disabled: {
    control: {
      type: "boolean",
    },
  },
  errorText: {
    control: {
      type: "text",
    },
  },
  helpText: {
    control: {
      type: "text",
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

export function formGroupCheckboxesArgsMapper(a: FormGroupCheckboxesArgs): FormGroupCheckboxes {
  return {
    group: "checkboxes",
    id: a.id,
    label: a.label,
    required: a.required,
    disabled: a.disabled,
    state: a.state,
    errorText: a.errorText,
    helpText: a.helpText,
    selectables: [
      {
        id: uuidv4(),
        value: "optie-1",
        type: "checkbox",
        label: "een",
      },
      {
        id: uuidv4(),
        value: "optie-2",
        type: "checkbox",
        label: "twee",
      },
      {
        id: uuidv4(),
        value: "opties-3",
        type: "checkbox",
        label: "drie",
      },
    ],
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
            content: a.infoText,
          }
        : undefined,
  };
}

import { ArgTypes } from "@storybook/web-components-vite";
import { TooltipPlacement } from "dso-toolkit";
import { TemplateResult } from "lit-html";
import { HandlerFunction } from "storybook/actions";

import { argTypeAction } from "../../shared/arg-type-action.js";

import { InfoButton } from "./info-button.models.js";

export interface InfoButtonArgs {
  active: boolean;
  toggletipPlacement: TooltipPlacement;
  label: string;
  dsoToggle: HandlerFunction;
}

export const infoButtonArgTypes: ArgTypes<InfoButtonArgs> = {
  label: {
    control: {
      type: "text",
    },
  },
  active: {
    control: {
      type: "boolean",
    },
  },
  toggletipPlacement: {
    options: ["top", "left", "bottom", "right"],
    control: {
      type: "select",
    },
  },
  dsoToggle: argTypeAction(),
};

export function infoButtonArgsMapper(a: InfoButtonArgs, children?: TemplateResult): InfoButton {
  return { ...a, dsoToggle: (e) => a.dsoToggle(e.detail), children };
}

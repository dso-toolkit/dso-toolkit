import { ArgTypes } from "@storybook/web-components-vite";
import { ButtonGroupDirection } from "dso-toolkit";

import { buttons } from "./button-group.content.js";
import { ButtonGroup } from "./button-group.models.js";

export interface ButtonGroupArgs {
  direction: ButtonGroupDirection;
  buttonElement: Parameters<typeof buttons>[2];
  buttonVariant: Parameters<typeof buttons>[1];
}

export const buttonGroupArgs: ButtonGroupArgs = {
  direction: "row",
  buttonElement: "button",
  buttonVariant: "map",
};

export const buttonGroupArgTypes: ArgTypes<ButtonGroupArgs> = {
  direction: {
    options: ["row", "column"],
    control: {
      type: "select",
    },
  },
  buttonElement: {
    options: ["button", "anchor", "icon-button"],
    control: {
      type: "select",
    },
  },
  buttonVariant: {
    options: ["map", "secondary"],
    control: {
      type: "select",
    },
  },
};

export function buttonGroupArgsMapper(a: ButtonGroupArgs): ButtonGroup {
  return {
    direction: a.direction,
    buttons: buttons(a.direction, a.buttonVariant, a.buttonElement),
  };
}

import { ArgTypes } from "@storybook/web-components-vite";
import { IconAlias, IconButtonVariant, TooltipPlacement } from "dso-toolkit";
import { HandlerFunction } from "storybook/actions";
import { fn } from "storybook/test";

import { argTypeAction } from "../../shared/arg-type-action.js";

import { IconButton } from "./icon-button.models.js";

export interface IconButtonArgs {
  expanded?: boolean;
  variant: IconButtonVariant;
  icon: IconAlias;
  label: string;
  tooltip?: string;
  tooltipPlacement?: TooltipPlacement;
  dsoClick?: HandlerFunction;
  disabled: boolean;
  toggled?: boolean;
}

export const iconButtonArgs: IconButtonArgs = {
  expanded: false,
  variant: "secondary",
  icon: "bars",
  label: "Navigation",
  toggled: false,
  dsoClick: fn(),
  disabled: false,
};

export function iconButtonArgTypes(icons: string[]): ArgTypes<IconButtonArgs> {
  return {
    expanded: {
      control: {
        type: "boolean",
      },
    },
    variant: {
      options: ["secondary", "tertiary", "map"],
      control: {
        type: "select",
      },
    },
    icon: {
      options: icons,
      control: {
        type: "select",
      },
    },
    tooltipPlacement: {
      options: ["top", "right", "bottom", "left"],
      control: {
        type: "select",
      },
    },
    label: {
      control: {
        type: "text",
      },
    },
    tooltip: {
      control: {
        type: "text",
      },
    },
    disabled: {
      control: {
        type: "boolean",
      },
    },
    toggled: {
      control: {
        type: "boolean",
      },
    },
    dsoClick: argTypeAction(),
  };
}

export function iconButtonArgsMapper(a: IconButtonArgs): IconButton {
  return { ...a, dsoClick: (e) => a.dsoClick?.(e.detail) };
}

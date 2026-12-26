import { ArgTypes } from "@storybook/web-components-vite";
import { HandlerFunction } from "storybook/actions";

import { argTypeAction } from "../../shared/arg-type-action.js";

import { ListButton } from "./list-button.models.js";

export interface ListButtonArgs {
  label: string;
  disabled?: boolean;
  sublabel?: string;
  subcontent?: string;
  subcontentPrefix?: string;
  checked?: boolean;
  count?: number;
  min?: ListButton["min"];
  max?: ListButton["max"];
  dsoCountChange: HandlerFunction;
  dsoSelectedChange: HandlerFunction;
}

export const listButtonArgTypes: ArgTypes<ListButtonArgs> = {
  label: {
    control: {
      type: "text",
    },
  },
  disabled: {
    control: {
      type: "boolean",
    },
  },
  sublabel: {
    control: {
      type: "text",
    },
  },
  subcontent: {
    control: {
      type: "text",
    },
  },
  subcontentPrefix: {
    control: {
      type: "text",
    },
  },
  checked: {
    control: {
      type: "boolean",
    },
  },
  count: {
    control: {
      type: "number",
    },
  },
  min: {
    control: {
      type: "number",
    },
  },
  max: {
    control: {
      type: "number",
    },
  },
  dsoCountChange: argTypeAction(),
  dsoSelectedChange: argTypeAction(),
};

export function listButtonArgsMapper(a: ListButtonArgs): ListButton {
  return {
    ...a,
    dsoCountChange: (e) => a.dsoCountChange(e.detail),
    dsoSelectedChange: (e) => a.dsoSelectedChange(e.detail),
  };
}

export function listButtonDefaultArgs(a: Partial<ListButton>): Partial<ListButton> {
  return a;
}

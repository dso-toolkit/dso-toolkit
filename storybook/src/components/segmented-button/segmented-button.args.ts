import { ArgTypes } from "@storybook/web-components-vite";
import { SegmentedButtonOption } from "dso-toolkit";
import { HandlerFunction } from "storybook/actions";
import { fn } from "storybook/test";

import { argTypeAction } from "../../shared/arg-type-action.js";

import { SegmentedButton } from "./segmented-button.models.js";

export interface SegmentedButtonArgs {
  options: SegmentedButtonOption[];
  activeOption?: number;
  dsoChange: HandlerFunction;
  segmentedAriaRequired?: boolean;
  segmentedAriaLabel?: string;
}

export const segmentedButtonArgs: SegmentedButtonArgs = {
  options: [
    {
      label: "Button 1",
    },
    {
      label: "Button 2",
    },
    {
      label: "Button 3",
    },
    {
      label: "Button 4",
    },
  ],
  activeOption: 0,
  segmentedAriaRequired: true,
  segmentedAriaLabel: "Segmented button options",
  dsoChange: fn(),
};

export const segmentedButtonArgTypes: ArgTypes<SegmentedButtonArgs> = {
  options: {
    control: {
      type: "object",
    },
  },
  activeOption: {
    options: [undefined, 0, 1, 2, 3],
    control: {
      type: "select",
    },
  },
  dsoChange: argTypeAction(),
  segmentedAriaRequired: {
    control: {
      type: "boolean",
    },
  },
  segmentedAriaLabel: {
    control: {
      type: "text",
    },
  },
};

export function segmentedButtonArgsMapper(a: SegmentedButtonArgs): SegmentedButton {
  return {
    ...a,
    activeOption: a.activeOption !== undefined ? a.options[a.activeOption] : undefined,
    dsoChange: (event) => {
      a.dsoChange(event.detail);
    },
  };
}

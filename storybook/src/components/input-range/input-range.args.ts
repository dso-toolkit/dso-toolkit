import { ArgTypes } from "@storybook/web-components-vite";
import { InputRangeChangeEvent } from "dso-toolkit";
import { fn } from "storybook/test";

import { argTypeAction } from "../../shared/arg-type-action.js";

import { InputRange } from "./input-range.models.js";

export interface InputRangeArgs {
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  label: string;
  description: string;
  dsoChange: (e: InputRangeChangeEvent) => void;
}

export const inputRangeArgs: Omit<InputRangeArgs, "value" | "min" | "max" | "step"> = {
  unit: "%",
  label: "label",
  description: "description",
  dsoChange: fn(),
};

export const inputRangeArgTypes: ArgTypes<InputRangeArgs> = {
  dsoChange: argTypeAction(),
  description: {
    control: "text",
  },
  label: {
    control: "text",
  },
  max: {
    control: "number",
  },
  min: {
    control: "number",
  },
  step: {
    control: "number",
  },
  unit: {
    control: "text",
  },
  value: {
    control: "number",
  },
};

export function inputRangeArgsMapper(a: InputRangeArgs): InputRange {
  return { ...a, dsoChange: (e) => a.dsoChange(e.detail) };
}

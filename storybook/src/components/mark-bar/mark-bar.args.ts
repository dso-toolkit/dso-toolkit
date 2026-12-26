import { ArgTypes } from "@storybook/web-components-vite";
import { HandlerFunction } from "storybook/actions";
import { fn } from "storybook/test";

import { argTypeAction } from "../../shared/arg-type-action.js";
import { noControl } from "../../shared/no-control.js";

import { MarkBar } from "./mark-bar.models.js";

export interface MarkBarArgs {
  value: string;
  label: string;
  current: number;
  totalCount: number;
  focus: boolean;
  dsoInput: HandlerFunction;
  dsoNext: HandlerFunction;
  dsoPrevious: HandlerFunction;
  dsoClear: HandlerFunction;
}

export const markBarArgs: Omit<MarkBarArgs, "value"> = {
  label: "Zoeken binnen gehele document, en verder dan dat.",
  current: 1,
  totalCount: 8,
  focus: false,
  dsoClear: fn(),
  dsoInput: fn(),
  dsoNext: fn(),
  dsoPrevious: fn(),
};

export const markBarArgTypes: ArgTypes<MarkBarArgs> = {
  value: {
    type: "string",
  },
  label: {
    type: "string",
  },
  current: {
    type: "number",
  },
  totalCount: {
    type: "number",
  },
  dsoInput: argTypeAction(),
  dsoNext: argTypeAction(),
  dsoPrevious: argTypeAction(),
  dsoClear: argTypeAction(),
  focus: noControl(),
};

export function markBarArgsMapper(a: MarkBarArgs): MarkBar {
  if (a.focus) {
    setTimeout(() => {
      const markBar = document.querySelector<HTMLElement & { dsoFocus: (options: { select: boolean }) => void }>(
        "dso-mark-bar",
      );

      markBar?.dsoFocus({ select: true });
    });
  }

  return {
    ...a,
    dsoInput: (e) => a.dsoInput(e.detail),
    dsoNext: (e) => a.dsoNext(e.detail),
    dsoPrevious: (e) => a.dsoPrevious(e.detail),
    dsoClear: (e) => a.dsoClear(e.detail),
  };
}

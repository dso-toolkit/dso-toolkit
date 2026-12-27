import { ArgTypes } from "@storybook/web-components-vite";
import { ProgressIndicatorSize } from "dso-toolkit";

import { ProgressIndicator } from "./progress-indicator.models.js";

export interface ProgressIndicatorArgs {
  label: string;
  size: ProgressIndicatorSize;
  block: boolean;
}

export const progressIndicatorArgTypes: ArgTypes<ProgressIndicatorArgs> = {
  label: {
    control: {
      type: "text",
    },
  },
  size: {
    options: [undefined, "small", "medium", "large"],
    control: {
      type: "select",
    },
  },
  block: {
    control: {
      type: "boolean",
    },
  },
};

export function progressIndicatorArgsMapper(a: ProgressIndicatorArgs): ProgressIndicator {
  return {
    label: a.label || undefined,
    size: a.size,
    block: a.block,
  };
}

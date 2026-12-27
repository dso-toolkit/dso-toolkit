import { ArgTypes } from "@storybook/web-components-vite";
import { BannerStatus } from "dso-toolkit";
import { TemplateResult } from "lit-html";

import { Banner } from "./banner.models.js";

export interface BannerArgs {
  status: BannerStatus;
  compact: boolean;
  icon: boolean;
}

export const bannerArgTypes: ArgTypes<BannerArgs> = {
  status: {
    options: ["success", "error", "info", "warning"],
    control: {
      type: "select",
    },
  },
  compact: {
    type: "boolean",
  },
  icon: {
    type: "boolean",
  },
};

export function bannerArgsMapper(a: BannerArgs, content: TemplateResult | string): Banner {
  return {
    ...a,
    content,
  };
}

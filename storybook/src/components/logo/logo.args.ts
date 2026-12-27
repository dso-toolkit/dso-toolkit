import { ArgTypes } from "@storybook/web-components-vite";
import { HandlerFunction } from "storybook/actions";

import { argTypeAction } from "../../shared/arg-type-action.js";
import { noControl } from "../../shared/no-control.js";

import { Logo } from "./logo.models.js";

export interface LogoArgs {
  name?: string;
  label?: string;
  labelUrl?: string;
  logoUrl?: string;
  ribbon?: string;
  dsoLabelClick?: HandlerFunction;
  dsoLogoClick?: HandlerFunction;
}

export const logoArgTypes: ArgTypes<LogoArgs> = {
  name: {
    control: {
      type: "text",
    },
  },
  label: {
    control: {
      type: "text",
    },
  },
  labelUrl: noControl(),
  logoUrl: noControl(),
  ribbon: {
    control: {
      type: "text",
    },
  },
  dsoLogoClick: argTypeAction(),
  dsoLabelClick: argTypeAction(),
};

export function logoArgsMapper(a: LogoArgs): Logo {
  return {
    name: a.name,
    label: a.label,
    labelUrl: a.labelUrl,
    logoUrl: a.logoUrl,
    ribbon: a.ribbon,
    dsoLogoClick: (e) => a.dsoLogoClick?.(e.detail),
    dsoLabelClick: (e) => a.dsoLabelClick?.(e.detail),
  };
}

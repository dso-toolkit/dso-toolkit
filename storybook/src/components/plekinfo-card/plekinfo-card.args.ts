import { ArgTypes } from "@storybook/web-components-vite";
import { PlekinfoCardWijzigactie } from "dso-toolkit";
import { TemplateResult } from "lit-html";
import { HandlerFunction } from "storybook/actions";
import { fn } from "storybook/test";

import { argTypeAction } from "../../shared/arg-type-action.js";
import { noControl } from "../../shared/no-control.js";
import { Label } from "../label/label.models.js";
import { Renvooi } from "../renvooi/renvooi.models.js";
import { SlideToggle } from "../slide-toggle/slide-toggle.models.js";

import { PlekinfoCard, PlekinfoCardBase } from "./plekinfo-card.models.js";

export interface PlekinfoCardArgs {
  heading: Renvooi | string;
  href: string;
  targetBlank: boolean;
  interaction?: SlideToggle;
  active: boolean;
  meta: Label;
  wijzigactie: PlekinfoCardWijzigactie;
  dsoPlekinfoCardClick: HandlerFunction;
}

export const plekinfoCardArgs: Omit<PlekinfoCardArgs, "meta" | "wijzigactie"> = {
  href: "#",
  targetBlank: false,
  interaction: undefined,
  heading: "Radarverstorende bouwwerken",
  active: false,
  dsoPlekinfoCardClick: fn(),
};

export const plekinfoCardArgTypes: ArgTypes<Omit<PlekinfoCardArgs, "meta">> = {
  heading: {
    control: {
      type: "object",
    },
  },
  href: {
    control: {
      type: "text",
    },
  },
  targetBlank: {
    control: {
      type: "boolean",
      default: false,
    },
  },
  active: {
    control: {
      type: "boolean",
    },
  },
  wijzigactie: {
    options: [undefined, "voegtoe", "verwijder"],
    control: {
      type: "select",
    },
  },
  interaction: noControl(),
  dsoPlekinfoCardClick: argTypeAction(),
};

export function plekinfoCardArgsMapper(
  a: PlekinfoCardArgs,
  symbool: TemplateResult | string,
  content?: TemplateResult | string,
): PlekinfoCard {
  return {
    ...plekinfoCardBaseArgsMapper(a),
    content,
    symbool,
  };
}

export function plekinfoCardBaseArgsMapper(a: PlekinfoCardArgs): PlekinfoCardBase {
  return {
    heading: a.heading,
    href: a.href,
    targetBlank: a.targetBlank,
    active: a.active,
    wijzigactie: a.wijzigactie,
    interaction: a.interaction,
    meta: a.meta,
    dsoPlekinfoCardClick: (e) => a.dsoPlekinfoCardClick(e.detail),
  };
}

import { ArgTypes } from "@storybook/web-components-vite";
import { OzonContentBegripResolver, OzonContentUrlResolver } from "dso-toolkit";
import escapeStringRegexp from "escape-string-regexp";
import { HandlerFunction } from "storybook/actions";

import { argTypeAction } from "../../shared/arg-type-action.js";
import { isOdd } from "../../shared/is-odd.js";
import { noControl } from "../../shared/no-control.js";

import { begripResolver } from "./ozon-content.content.js";
import { OzonContent } from "./ozon-content.models.js";

export interface OzonContentArgs {
  content: string;
  inline: boolean;
  searchTerm?: string;
  highlight?: boolean;
  dsoClick: HandlerFunction;
  dsoOzonContentMarkItemHighlight: HandlerFunction;
  urlResolver?: OzonContentUrlResolver;
  begripResolver?: OzonContentBegripResolver;
  annotated?: boolean;
}

export const ozonContentArgTypes: ArgTypes<OzonContentArgs> = {
  content: {
    control: {
      type: "text",
    },
  },
  inline: {
    control: {
      type: "boolean",
    },
  },
  searchTerm: {
    control: {
      type: "text",
    },
  },
  highlight: {
    control: {
      type: "boolean",
    },
  },
  annotated: noControl(),
  dsoClick: argTypeAction(),
  dsoOzonContentMarkItemHighlight: argTypeAction(),
  urlResolver: argTypeAction(),
  begripResolver: argTypeAction(),
};

export function ozonContentArgsMapper(a: OzonContentArgs): OzonContent {
  const { searchTerm, content, dsoClick, dsoOzonContentMarkItemHighlight, inline, highlight, annotated } = a;
  let highlighted = false;

  return {
    annotated,
    content,
    inline,
    mark: searchTerm
      ? (text: string) =>
          text
            .split(new RegExp(`(${escapeStringRegexp(searchTerm)})`, "gi"))
            .map((item, index) =>
              isOdd(index)
                ? { text: item, highlight: !!highlight && index === 1 && !highlighted && (highlighted = true) }
                : item,
            )
      : undefined,
    dsoOzonContentMarkItemHighlight: (e) => dsoOzonContentMarkItemHighlight(e.detail),
    dsoClick: (e) => {
      if (e.detail.type === "IntRef" && !e.detail.isModifiedEvent) {
        e.detail.originalEvent.preventDefault();
      }

      dsoClick(e.detail);
    },
    urlResolver: (name, attribute, value, element) => {
      if (!value) {
        return "";
      }

      if (name === "Illustratie" && attribute === "naam" && element) {
        return `images/${value}`;
      }

      if (name === "ExtRef" && attribute === "ref" && element) {
        return `https://wetten.overheid.nl/${value}`;
      }

      if (name === "ExtIoRef" && attribute === "ref" && element) {
        return `https://identifier-eto.overheid.nl/${value}`;
      }

      if (name === "IntIoRef" && attribute === "ref" && element) {
        return `#${value}`;
      }

      return value;
    },
    begripResolver,
  };
}

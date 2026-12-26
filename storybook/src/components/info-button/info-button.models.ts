import { DsoInfoButtonCustomEvent, InfoButtonToggleEvent, TooltipPlacement } from "dso-toolkit";
import { TemplateResult } from "lit-html";

import { isObject } from "../../shared/is-object.js";

export interface InfoButton {
  active?: boolean;
  toggletipPlacement?: TooltipPlacement;
  label?: string;
  dsoToggle?: (e: DsoInfoButtonCustomEvent<InfoButtonToggleEvent>) => void;
  children?: TemplateResult | string;
}

export function isInfoButtonInterface(object: unknown): object is InfoButton {
  return isObject(object) && "toggletipPlacement" in object && "label" in object && "children" in object;
}

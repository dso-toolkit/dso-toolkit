import { IconAlias, IconButtonVariant, TooltipPlacement } from "dso-toolkit";
import { HandlerFunction } from "storybook/actions";

import { isObject } from "../../shared/is-object.js";

export interface IconButton {
  expanded?: boolean;
  variant: IconButtonVariant;
  icon: IconAlias;
  label: string;
  tooltip?: string;
  tooltipPlacement?: TooltipPlacement;
  disabled?: boolean;
  dsoClick?: HandlerFunction;
  toggled?: boolean;
  slot?: string;
}

export function isIconButtonInterface(object: unknown): object is IconButton {
  return isObject(object) && "variant" in object && "icon" in object && typeof object.icon === "string";
}

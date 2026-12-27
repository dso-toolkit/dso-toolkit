import { isObject } from "../../shared/is-object.js";
import { Icon } from "../icon/icon.models.js";

interface ButtonBase {
  label: string;
  modifier?: string;
  mode?: ButtonMode;
  id?: string;
  icon?: Icon;
  iconAfter?: boolean;
  slot?: string;
  align?: boolean;
  autofocus?: boolean;
}

export type ButtonMode = "download" | "extern";

export type ButtonType = "button" | "submit";

/**
 * - `primary`: Primary button
 * - `secondary`: Secondary button
 * - `tertiary`: Tertiary button
 * - `map`: Map button
 */
export type ButtonVariant = "primary" | "secondary" | "tertiary" | "map";

export interface Button extends ButtonBase {
  variant: ButtonVariant | null;
  type?: ButtonType;
  disabled?: boolean;
  truncate?: boolean;
  compact?: boolean;
  ariaDescribedby?: string;
  ariaExpanded?: boolean;
  ariaHaspopup?: "false" | "true" | "menu" | "listbox" | "tree" | "grid" | "dialog";
  ariaRoledescription?: string;
  screenreaderPrefix?: string;
  screenreaderSuffix?: string;
  onClick?: (event: MouseEvent) => void;
}

export interface ButtonAnchor extends ButtonBase {
  variant: ButtonVariant;
  url: string;
}

export function isButtonInterface(object: unknown): object is Button {
  return isObject(object) && "variant" in object;
}

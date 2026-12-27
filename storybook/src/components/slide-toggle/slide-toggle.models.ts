import { DsoSlideToggleCustomEvent, SlideToggleActiveEvent } from "dso-toolkit";

import { isObject } from "../../shared/is-object.js";

export interface SlideToggle {
  dsoActiveChange?: (e: DsoSlideToggleCustomEvent<SlideToggleActiveEvent>) => void;
  checked: boolean;
  disabled?: boolean;
  accessibleLabel?: string;
  labelledbyId?: string;
  label?: string;
  useOwnLabelId?: string;
}

export function isSlideToggleInterface(object: unknown): object is SlideToggle {
  return isObject(object) && "checked" in object;
}

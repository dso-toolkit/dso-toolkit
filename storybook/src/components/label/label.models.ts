import { DsoLabelCustomEvent, LabelStatus } from "dso-toolkit";

import { isObject } from "../../shared/is-object.js";

export interface Label {
  status?: LabelStatus;
  compact?: boolean;
  truncate?: boolean;
  label: string;
  removable?: boolean;
  dsoRemoveClick?: (e: DsoLabelCustomEvent<MouseEvent>) => void;
  symbol?: string;
}

export function isLabelInterface(object: unknown): object is Label {
  return isObject(object) && "compact" in object;
}

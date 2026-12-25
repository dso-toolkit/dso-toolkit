import { DsoSelectableCustomEvent, SelectableChangeEvent, SelectableType } from "dso-toolkit";
import { TemplateResult } from "lit-html";

import { Info } from "../info/info.models.js";

export interface Selectable {
  type: SelectableType;
  id: string;
  name?: string;
  label?: TemplateResult | string;
  value?: string;
  required?: boolean;
  invalid?: boolean;
  describedById?: string;
  errormessage?: string;
  labelledById?: string;
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  dsoChange?: (e: DsoSelectableCustomEvent<SelectableChangeEvent>) => void;
  info?: Pick<Info, "content" | "fixed">;
  infoCloseLabel?: string;
  slot?: string;
  options?: Selectable[];
}

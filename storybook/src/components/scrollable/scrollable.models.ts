import { DsoScrollEndEvent, DsoScrollableCustomEvent } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Scrollable {
  dsoScrollEnd?: (e: DsoScrollableCustomEvent<DsoScrollEndEvent>) => void;
  children: TemplateResult | string;
}

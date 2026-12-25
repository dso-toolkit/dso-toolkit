import { DsoScrollEndEvent } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Scrollable {
  dsoScrollEnd?: (e: CustomEvent<DsoScrollEndEvent>) => void;
  children: TemplateResult | string;
}

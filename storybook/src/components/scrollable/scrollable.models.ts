import { DsoScrollableCustomEvent, ScrollableScrollEndEvent } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Scrollable {
  dsoScrollEnd?: (e: DsoScrollableCustomEvent<ScrollableScrollEndEvent>) => void;
  children: TemplateResult | string;
}

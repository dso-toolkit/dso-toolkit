import { DsoResponsiveElementCustomEvent, ResponsiveElementSize } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface ResponsiveElement {
  dsoSizeChange: (e: DsoResponsiveElementCustomEvent<ResponsiveElementSize>) => void;
  children: TemplateResult | string;
}

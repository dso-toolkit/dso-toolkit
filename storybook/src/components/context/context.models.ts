import { TemplateResult } from "lit-html";

export type ContextType = "legend" | "label";

export interface Context {
  children: TemplateResult | string;
  content: TemplateResult | string;
  label: TemplateResult | string;
  type: ContextType;
  alignLeft?: boolean;
}

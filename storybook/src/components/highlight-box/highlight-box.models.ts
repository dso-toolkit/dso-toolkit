import { IconAlias } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface HighlightBox {
  yellow?: boolean;
  white?: boolean;
  grey?: boolean;
  green?: boolean;
  dropShadow?: boolean;
  border?: boolean;
  step?: number;
  icon?: IconAlias;
  content: TemplateResult | string;
  image?: boolean;
}

import { BadgeStatus, TooltipPlacement } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Badge {
  status?: BadgeStatus;
  message: string;
  label?: string;
  toggletipPlacement?: TooltipPlacement;
  children?: TemplateResult | string;
}

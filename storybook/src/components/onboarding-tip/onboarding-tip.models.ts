import { DsoOnboardingTipCustomEvent, OnboardingTipCloseEvent, TooltipPlacement } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export const onboardingTipPlacements: TooltipPlacement[] = ["top", "right", "bottom", "left"];

export interface OnboardingTip {
  id: string;
  placement: TooltipPlacement;
  heading?: TemplateResult | string;
  content?: TemplateResult | string;
  dsoClose?: (e: DsoOnboardingTipCustomEvent<OnboardingTipCloseEvent>) => void;
}

import { DsoPanelCustomEvent, PanelCloseEvent } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Panel {
  children: TemplateResult | string;
  emphasized?: boolean;
  heading: TemplateResult | string;
  dsoCloseClick?: (e: DsoPanelCustomEvent<PanelCloseEvent>) => void;
}

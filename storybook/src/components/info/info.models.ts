import { DsoInfoCustomEvent, InfoCloseEvent } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Info {
  id?: string;
  fixed?: boolean;
  active?: boolean;
  closeLabel?: string;
  content: TemplateResult | string;
  dsoClose?: (e: DsoInfoCustomEvent<InfoCloseEvent>) => void;
}

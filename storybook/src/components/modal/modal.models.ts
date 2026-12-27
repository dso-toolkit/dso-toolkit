import { DsoModalCustomEvent, ModalCloseEvent, ModalRole } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Modal {
  body: TemplateResult | string;
  fullscreen?: boolean;
  modalTitle?: string;
  footer?: TemplateResult | string;
  role?: ModalRole;
  closable?: boolean;
  dsoClose?: (e: DsoModalCustomEvent<ModalCloseEvent>) => void;
}

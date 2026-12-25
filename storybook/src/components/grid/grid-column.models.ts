import { DsoGridColumnCustomEvent, GridColumnCloseEvent } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface GridColumn {
  columns: string;
  overlay?: boolean;
  dsoClose?: (e: DsoGridColumnCustomEvent<GridColumnCloseEvent>) => void;
  content: TemplateResult | string;
}

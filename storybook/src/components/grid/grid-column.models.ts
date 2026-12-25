import { GridColumnCloseEvent } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface GridColumn {
  columns: string;
  overlay?: boolean;
  dsoClose?: (event: CustomEvent<GridColumnCloseEvent>) => void;
  content: TemplateResult | string;
}

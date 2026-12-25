import {
  DsoLegendCustomEvent,
  DsoLegendGroupCustomEvent,
  DsoLegendItemCustomEvent,
  LegendCloseEvent,
  LegendContentSwitchEvent,
  LegendGroupModeChangeEvent,
  LegendItemActiveChangeEvent,
  LegendItemDeleteEvent,
  LegendMode,
  LegendTabItem,
} from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Legend {
  content: TemplateResult | string;
  tabItems: LegendTabItem[];
  dsoContentSwitch?: (e: DsoLegendCustomEvent<LegendContentSwitchEvent>) => void;
  dsoClose?: (e: DsoLegendCustomEvent<LegendCloseEvent>) => void;
}

export interface LegendItem {
  options?: TemplateResult | string;
  content?: TemplateResult | string;
  disabled?: boolean;
  disabledMessage?: string;
  dsoMouseEnter?: (e: DsoLegendItemCustomEvent<MouseEvent>) => void;
  dsoMouseLeave?: (e: DsoLegendItemCustomEvent<MouseEvent>) => void;
  dsoActiveChange?: (e: DsoLegendItemCustomEvent<LegendItemActiveChangeEvent>) => void;
  dsoDelete?: (e: DsoLegendItemCustomEvent<LegendItemDeleteEvent>) => void;
  active?: boolean;
  activatable?: boolean;
  symbol?: TemplateResult | string;
}

export interface LegendGroup {
  mode?: LegendMode;
  heading?: TemplateResult | string;
  options?: TemplateResult | string;
  children?: TemplateResult | string;
  dsoLegendGroupModeChange?: (e: DsoLegendGroupCustomEvent<LegendGroupModeChangeEvent>) => void;
}

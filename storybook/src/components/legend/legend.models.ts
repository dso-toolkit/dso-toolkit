import {
  LegendCloseEvent,
  LegendContentSwitchEvent,
  LegendItemActiveChangeEvent,
  LegendMode,
  LegendTabItem,
} from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Legend {
  content: TemplateResult | string;
  tabItems: LegendTabItem[];
  dsoContentSwitch?: (e: CustomEvent<LegendContentSwitchEvent>) => void;
  dsoClose?: (e: CustomEvent<LegendCloseEvent>) => void;
}

export interface LegendItem {
  options?: TemplateResult | string;
  content?: TemplateResult | string;
  disabled?: boolean;
  disabledMessage?: string;
  dsoMouseEnter?: (e: CustomEvent<MouseEvent>) => void;
  dsoMouseLeave?: (e: CustomEvent<MouseEvent>) => void;
  dsoActiveChange?: (e: CustomEvent<LegendItemActiveChangeEvent>) => void;
  dsoDelete?: (e: CustomEvent) => void;
  active?: boolean;
  activatable?: boolean;
  symbol?: TemplateResult | string;
}

export interface LegendGroup {
  mode?: LegendMode;
  heading?: TemplateResult | string;
  options?: TemplateResult | string;
  children?: TemplateResult | string;
  dsoLegendGroupModeChange?: (e: CustomEvent) => void;
}

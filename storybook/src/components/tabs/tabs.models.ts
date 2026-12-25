import { DsoTabCustomEvent, TabsSwitchEvent } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Tabs {
  items: TabsItem[];
  content: TemplateResult | string;
}

export interface TabsItem {
  label: string;
  href?: string;
  modifier?: "active" | "disabled";
  dsoTabSwitch?: (e: DsoTabCustomEvent<TabsSwitchEvent>) => void;
}

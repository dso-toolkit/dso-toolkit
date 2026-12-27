import { DsoListButtonCustomEvent, ListButtonChangeEvent, ListButtonSelectedEvent } from "dso-toolkit";

export interface ListButton {
  label: string;
  disabled?: boolean;
  sublabel?: string;
  subcontent?: string;
  subcontentPrefix?: string;
  count?: number;
  min?: string | number;
  max?: string | number;
  checked?: boolean;
  dsoCountChange?: (e: DsoListButtonCustomEvent<ListButtonChangeEvent>) => void;
  dsoSelectedChange?: (e: DsoListButtonCustomEvent<ListButtonSelectedEvent>) => void;
}

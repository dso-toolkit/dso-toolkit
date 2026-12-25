import { ListButtonChangeEvent, ListButtonSelectedEvent } from "dso-toolkit";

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
  dsoCountChange?: (e: CustomEvent<ListButtonChangeEvent>) => void;
  dsoSelectedChange?: (e: CustomEvent<ListButtonSelectedEvent>) => void;
}

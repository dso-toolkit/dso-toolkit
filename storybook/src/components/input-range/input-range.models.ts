import { DsoInputRangeCustomEvent, InputRangeChangeEvent } from "dso-toolkit";

export interface InputRange {
  min?: number;
  max?: number;
  value?: number;
  step?: number;
  label?: string;
  unit: string;
  description?: string;
  dsoChange?: (e: DsoInputRangeCustomEvent<InputRangeChangeEvent>) => void;
}

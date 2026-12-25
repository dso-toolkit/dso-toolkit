import { SegmentedButtonChangeEvent, SegmentedButtonOption } from "dso-toolkit";

export interface SegmentedButton {
  options: SegmentedButtonOption[];
  activeOption?: SegmentedButtonOption;
  dsoChange?: (event: CustomEvent<SegmentedButtonChangeEvent>) => void;
  segmentedAriaRequired?: boolean;
  segmentedAriaLabel?: string;
}

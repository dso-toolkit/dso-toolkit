import { DsoSegmentedButtonCustomEvent, SegmentedButtonChangeEvent, SegmentedButtonOption } from "dso-toolkit";

export interface SegmentedButton {
  options: SegmentedButtonOption[];
  activeOption?: SegmentedButtonOption;
  dsoChange?: (e: DsoSegmentedButtonCustomEvent<SegmentedButtonChangeEvent>) => void;
  segmentedAriaRequired?: boolean;
  segmentedAriaLabel?: string;
}

import { DsoSkiplinkCustomEvent, SkiplinkClickEvent } from "dso-toolkit";

export interface Skiplink {
  /** id of element to scroll to */
  to: string;
  label: string;
  dsoSkiplinkClick?: (e: DsoSkiplinkCustomEvent<SkiplinkClickEvent>) => void;
}

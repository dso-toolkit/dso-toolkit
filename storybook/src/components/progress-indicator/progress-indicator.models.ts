import { ProgressIndicatorSize } from "dso-toolkit";

export interface ProgressIndicator {
  label?: string;
  size?: ProgressIndicatorSize;
  block?: boolean;
}

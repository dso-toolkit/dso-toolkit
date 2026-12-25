import { DsoMarkBarCustomEvent, MarkBarClearEvent, MarkBarInputEvent, MarkBarPaginationEvent } from "dso-toolkit";

export interface MarkBar {
  value?: string;
  label: string;
  current: number;
  totalCount: number;
  dsoInput?: (e: DsoMarkBarCustomEvent<MarkBarInputEvent>) => void;
  dsoNext?: (e: DsoMarkBarCustomEvent<MarkBarPaginationEvent>) => void;
  dsoPrevious?: (e: DsoMarkBarCustomEvent<MarkBarPaginationEvent>) => void;
  dsoClear?: (e: DsoMarkBarCustomEvent<MarkBarClearEvent>) => void;
}

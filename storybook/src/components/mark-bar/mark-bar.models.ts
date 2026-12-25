import { MarkBarClearEvent, MarkBarInputEvent, MarkBarPaginationEvent } from "dso-toolkit";

export interface MarkBar {
  value?: string;
  label: string;
  current: number;
  totalCount: number;
  dsoInput?: (e: MarkBarInputEvent) => void;
  dsoNext?: (e: MarkBarPaginationEvent) => void;
  dsoPrevious?: (e: MarkBarPaginationEvent) => void;
  dsoClear?: (e: MarkBarClearEvent) => void;
}

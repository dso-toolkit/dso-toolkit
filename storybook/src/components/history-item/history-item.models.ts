import { DsoHistoryItemCustomEvent, HistoryItemClickEvent, HistoryItemType } from "dso-toolkit";

export interface HistoryItem {
  date: string;
  explanation?: string;
  statusMessage: string;
  title?: string;
  href?: string;
  type: HistoryItemType;
  warning?: string;
  current?: boolean;
  dsoClick?: (e: DsoHistoryItemCustomEvent<HistoryItemClickEvent>) => void;
}

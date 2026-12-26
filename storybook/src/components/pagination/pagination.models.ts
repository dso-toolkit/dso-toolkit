import { DsoPaginationCustomEvent, PaginationSelectPageEvent } from "dso-toolkit";

export interface Pagination {
  totalPages?: number;
  currentPage: number;
  formatHref?: (page: number) => string;
  dsoSelectPage?: (e: DsoPaginationCustomEvent<PaginationSelectPageEvent>) => void;
}

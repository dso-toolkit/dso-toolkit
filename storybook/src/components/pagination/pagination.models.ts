import { PaginationSelectPageEvent } from "dso-toolkit";

export interface Pagination {
  totalPages?: number;
  currentPage: number;
  formatHref?: (page: number) => string;
  dsoSelectPage?: (e: CustomEvent<PaginationSelectPageEvent>) => void;
}

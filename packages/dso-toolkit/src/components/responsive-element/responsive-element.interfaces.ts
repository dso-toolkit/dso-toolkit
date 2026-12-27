export type ResponsiveElementSize = "small" | "medium" | "large";

export interface ResponsiveElementBreakpoint {
  width: number;
  alias: ResponsiveElementSize;
}

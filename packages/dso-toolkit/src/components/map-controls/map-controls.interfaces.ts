export type MapControlsDisableZoom = "in" | "out" | "both";

export interface MapControlsToggleEvent {
  originalEvent?: MouseEvent | KeyboardEvent;
  open: boolean;
}

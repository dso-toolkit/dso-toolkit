export type AlertStatus = "success" | "info" | "warning" | "error";

export interface AlertCloseEvent {
  originalEvent?: MouseEvent | Event;
}

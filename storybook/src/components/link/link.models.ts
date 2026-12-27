import { Icon } from "../icon/icon.models.js";

export type LinkMode = "download" | "extern";

export interface Link {
  icon?: Icon;
  iconMode?: "after";
  label: string;
  modifier?: string;
  mode?: LinkMode;
  url: string;
  ariaCurrent?: string;
}

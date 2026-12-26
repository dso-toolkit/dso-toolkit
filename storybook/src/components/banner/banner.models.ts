import { BannerStatus } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Banner {
  status: BannerStatus;
  compact?: boolean;
  icon?: boolean;
  content: TemplateResult | string;
}

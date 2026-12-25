import { DsoLogoCustomEvent, LogoClickEvent, LogoLabelClickEvent } from "dso-toolkit";

export interface Logo {
  name?: string;
  label?: string;
  labelUrl?: string;
  logoUrl?: string;
  ribbon?: string;
  dsoLogoClick?: (e: DsoLogoCustomEvent<LogoClickEvent>) => void;
  dsoLabelClick?: (e: DsoLogoCustomEvent<LogoLabelClickEvent>) => void;
}

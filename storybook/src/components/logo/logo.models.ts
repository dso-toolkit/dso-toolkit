import { LogoClickEvent, LogoLabelClickEvent } from "dso-toolkit";

export interface Logo {
  name?: string;
  label?: string;
  labelUrl?: string;
  logoUrl?: string;
  ribbon?: string;
  dsoLogoClick?: (e: CustomEvent<LogoClickEvent>) => void;
  dsoLabelClick?: (e: CustomEvent<LogoLabelClickEvent>) => void;
}

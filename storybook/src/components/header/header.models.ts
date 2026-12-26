import { DsoHeaderCustomEvent, HeaderAuthStatus, HeaderCompactMode, HeaderEvent, HeaderMenuItem } from "dso-toolkit";

export interface Header {
  label?: string;
  labelUrl?: string;
  logoUrl?: string;
  ribbon?: string;
  mainMenu?: HeaderMenuItem[];
  compact?: HeaderCompactMode;
  authStatus?: HeaderAuthStatus;
  loginUrl?: string;
  logoutUrl?: string;
  showHelp?: boolean;
  helpUrl?: string;
  userProfileName?: string;
  userProfileUrl?: string;
  userHomeUrl?: string;
  userHomeActive?: boolean;
  dsoHeaderClick?: (e: DsoHeaderCustomEvent<HeaderEvent>) => void;
}

import {
  HeaderAuthStatus,
  HeaderClickEvent,
  HeaderClickMenuItemEvent,
  HeaderCompactMode,
  HeaderMenuItem,
} from "dso-toolkit";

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
  dsoHeaderClick?: (e: CustomEvent<HeaderClickEvent | HeaderClickMenuItemEvent>) => void;
}

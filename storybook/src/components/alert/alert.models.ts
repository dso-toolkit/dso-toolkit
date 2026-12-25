import { AlertCloseEvent, AlertStatus } from "dso-toolkit";
import { TemplateResult } from "lit-html";

import { Button } from "../button/button.models.js";

export interface Alert {
  status: AlertStatus;
  message: TemplateResult | string;
  compact?: boolean;
  closable?: boolean;
  dsoClose?: (e: CustomEvent<AlertCloseEvent>) => void;
  interaction?: Button;
  withRoleAlert?: boolean;
}

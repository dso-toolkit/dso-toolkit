import { MapMessageVariant } from "dso-toolkit";

import { Button } from "../button/button.models.js";

export interface MapMessage {
  variant: MapMessageVariant;
  message: string;
  buttons?: Button[];
}

import { ArgTypes } from "@storybook/web-components-vite";
import { MapMessageVariant } from "dso-toolkit";

import { Button } from "../button/button.models.js";

import { MapMessage } from "./map-message.models.js";

export interface MapMessageArgs {
  variant: MapMessageVariant;
  message: string;
  buttons?: Button[];
}

export const mapMessageArgTypes: ArgTypes<MapMessageArgs> = {
  variant: {
    control: { type: "select" },
    options: ["instruction", "success", "error"],
  },
  message: {
    name: "Message",
    description: "The message shown",
    control: { type: "text" },
  },
  buttons: {
    name: "buttons",
    description: "De actieknoppen (Button array)",
    control: { type: "object" },
  },
};

export function mapMessageArgsMapper(a: MapMessageArgs): MapMessage {
  return {
    ...a,
  };
}

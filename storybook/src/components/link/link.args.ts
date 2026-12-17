import { ArgTypes } from "@storybook/web-components-vite";

import { IconAlias } from "../icon/icon.models.js";

import { Link } from "./link.models.js";

export interface LinkArgs {
  icon?: IconAlias;
  iconMode?: "after";
  label: string;
  mode?: "download" | "extern" | undefined;
  modifier?: string;
  url: string;
  ariaCurrent?: string;
}

export const linkArgTypes: ArgTypes<LinkArgs> = {
  icon: {
    control: {
      type: "text",
    },
  },
  iconMode: {
    options: [undefined, "after"],
    control: {
      type: "select",
    },
  },
  mode: {
    name: "Variant",
    options: [undefined, "download", "extern"],
    control: {
      type: "select",
    },
  },
  label: {
    control: {
      type: "text",
    },
  },
  url: {
    control: {
      type: "text",
    },
  },
  ariaCurrent: {
    control: {
      type: "text",
    },
  },
};

export function linkArgsMapper(a: LinkArgs): Link {
  return {
    ...a,
    icon: a.icon
      ? {
          icon: a.icon,
        }
      : undefined,
  };
}

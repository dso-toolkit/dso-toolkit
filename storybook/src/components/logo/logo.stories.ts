import { Meta, StoryObj } from "@storybook/web-components-vite";
import { fn } from "storybook/test";

import { LogoArgs, logoArgTypes, logoArgsMapper } from "./logo.args.js";
import { logoTemplate } from "./logo.template.js";

type LogoStory = StoryObj<LogoArgs>;

const meta: Meta<LogoArgs> = {
  title: "Core/Logo",
  argTypes: logoArgTypes,
  args: {
    dsoLabelClick: fn(),
    dsoLogoClick: fn(),
  },
  render: (args) => logoTemplate(logoArgsMapper(args)),
};

export default meta;

export const Default: LogoStory = {};
export const WithName: LogoStory = {
  name: "With name",
  args: {
    name: "Environment & Planning| Portal",
  },
};
export const WithLabel: LogoStory = {
  name: "With label",
  args: {
    label: "Regels op de kaart",
  },
};
export const WithLabelAndLabelUrl: LogoStory = {
  name: "With label and label URL",
  args: {
    label: "Regels op de kaart",
    labelUrl: "regels-op-de-kaart",
  },
};
export const WithLogoUrl: LogoStory = {
  name: "With logo URL",
  args: {
    logoUrl: "/",
  },
};
export const WithLogoUrlAndLabelAndLabelUrl: LogoStory = {
  name: "With logo URL, label and label URL",
  args: {
    label: "Regels op de kaart",
    labelUrl: "regels-op-de-kaart",
    logoUrl: "/",
  },
};
export const WithRibbon: LogoStory = {
  name: "With ribbon",
  args: {
    ribbon: "beta",
  },
};
export const WithLabelAndRibbon: LogoStory = {
  name: "With label and ribbon",
  args: {
    ribbon: "beta",
    label: "Regels op de kaart",
  },
};

import { Meta, StoryObj } from "@storybook/web-components-vite";
import { fn } from "storybook/test";

import { HeaderArgs, headerArgTypes, headerArgsMapper } from "./header.args.js";
import { headerTemplate } from "./header.template.js";

type HeaderStory = StoryObj<HeaderArgs>;

const meta: Meta<HeaderArgs> = {
  title: "Core/Header",
  argTypes: headerArgTypes,
  args: {
    mainMenu: [
      {
        label: "Home",
        url: "#home",
        active: true,
      },
      {
        label: "Vergunningscheck",
        url: "#vergunningscheck",
      },
      {
        label: "Aanvragen",
        url: "#aanvragen",
      },
      {
        label: "Regels op de kaart",
        url: "#regelsopdekaart",
      },
      {
        label: "Maatregelen op maat",
        url: "#maatregelenopmaat",
      },
      {
        label: "Hulpcentrum",
        url: "#hulpcentrum",
      },
      {
        label: "Een willekeurig menu item",
        url: "#een-willekeurig-menu-item",
      },
    ],
    noMainMenu: false,
    compact: "auto",
    authStatus: "loggedIn",
    loginUrl: "#login",
    logoutUrl: "#logout",
    userProfileName: "J.A. Jansen",
    userProfileUrl: "#profiel",
    userHomeUrl: "#myhome",
    dsoHeaderClick: fn(),
  },
  render: (args) => headerTemplate(headerArgsMapper(args)),
};

export default meta;

export const Default: HeaderStory = {};

export const WithLabel: HeaderStory = {
  name: "With label",
  args: {
    label: "Maatregelen op maat",
  },
};

export const WithLabelAndLabelUrl: HeaderStory = {
  name: "With label and label URL",
  args: {
    label: "Maatregelen op maat",
    labelUrl: "maatregelen-op-maat",
  },
};

export const WithLogoUrlAndLabelAndLabelUrl: HeaderStory = {
  name: "With logo URL, label and label URL",
  args: {
    label: "Maatregelen op maat",
    labelUrl: "maatregelen-op-maat",
    logoUrl: "/",
  },
};

export const WithRibbon: HeaderStory = {
  name: "With ribbon",
  args: {
    ribbon: "beta",
  },
};

export const WithLabelAndRibbon: HeaderStory = {
  name: "With label and ribbon",
  args: {
    label: "Maatregelen op maat",
    ribbon: "beta",
  },
};

export const UserHomeActive: HeaderStory = {
  name: "User home active",
  args: {
    mainMenu: [
      {
        label: "Home",
        url: "#home",
      },
      {
        label: "Vergunningscheck",
        url: "#vergunningscheck",
      },
      {
        label: "Aanvragen",
        url: "#aanvragen",
      },
      {
        label: "Regels op de kaart",
        url: "#regelsopdekaart",
      },
      {
        label: "Maatregelen op maat",
        url: "#maatregelenopmaat",
      },
      {
        label: "Hulpcentrum",
        url: "#hulpcentrum",
      },
    ],
    userHomeActive: true,
  },
};

export const WithLinkToHelp: HeaderStory = {
  name: "With link to help",
  args: {
    showHelp: true,
    helpUrl: "#help",
    authStatus: "loggedOut",
  },
};

export const WithButtonToHelp: HeaderStory = {
  name: "With button to help",
  args: {
    showHelp: true,
    authStatus: "loggedOut",
  },
};

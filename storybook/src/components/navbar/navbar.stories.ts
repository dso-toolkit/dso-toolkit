import { Meta, StoryObj } from "@storybook/web-components-vite";
import { fn } from "storybook/test";

import { iconButtonTemplate } from "../icon-button/icon-button.template.js";
import { MarkBarArgs, markBarArgs, markBarArgsMapper } from "../mark-bar/mark-bar.args.js";
import { markBarTemplate } from "../mark-bar/mark-bar.template.js";

import { NavbarArgs, navbarArgTypes, navbarArgs, navbarArgsMapper } from "./navbar.args.js";
import { navbarTemplate } from "./navbar.template.js";

type NavbarStory = StoryObj<NavbarArgs>;

const meta: Meta<NavbarArgs> = {
  title: "HTML|CSS/Navbar",
  argTypes: navbarArgTypes,
  args: navbarArgs,
  render: (args) => navbarTemplate(navbarArgsMapper(args)),
};

export default meta;

const secondaryArgs: Pick<NavbarArgs, "modifier" | "items"> = {
  modifier: "sub",
  items: [
    {
      label: "Deze locatie",
      active: true,
      href: "#",
    },
    {
      label: "Regels",
      href: "#",
    },
    {
      label: "Overige informatie",
      href: "#",
    },
  ],
};
const extension = markBarTemplate(
  markBarArgsMapper({
    ...(markBarArgs as MarkBarArgs),
    label: "Zoeken",
    current: 1,
    totalCount: 10,
  }),
);
const printIconButton = iconButtonTemplate({
  variant: "tertiary",
  icon: "print",
  label: "Printen",
  dsoClick: fn(),
});

export const Primary: NavbarStory = {
  args: {
    modifier: "main",
    items: [
      {
        label: "Home",
        active: true,
        href: "#",
      },
      {
        label: "Vergunningcheck",
        href: "#",
      },
      {
        label: "Aanvragen",
        href: "#",
      },
      {
        label: "Regels op de kaart",
        href: "#",
      },
      {
        label: "Mijn Omgevingsloket",
        href: "#",
      },
    ],
  },
};

export const Secondary: NavbarStory = {
  args: secondaryArgs,
};

export const WithExtension: NavbarStory = {
  args: {
    ...secondaryArgs,
    extensionOpen: true,
  },
  render: (args) => navbarTemplate(navbarArgsMapper(args, extension)),
};

export const WithIconButton: NavbarStory = {
  args: secondaryArgs,
  render: (args) => navbarTemplate(navbarArgsMapper(args, printIconButton, "action")),
};

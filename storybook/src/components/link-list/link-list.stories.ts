import { Meta, StoryObj } from "@storybook/web-components-vite";

import { LinkListArgs, linkListArgTypes, linkListArgsMapper } from "./link-list.args.js";
import { linksWithCurrent } from "./link-list.content.js";
import { LinkListType } from "./link-list.models.js";
import { linkListTemplate } from "./link-list.template.js";

type LinkListStory = StoryObj<LinkListArgs>;

const meta: Meta<LinkListArgs> = {
  title: "HTML|CSS/Link List",
  argTypes: {
    ...linkListArgTypes,
    navLabel: {
      table: {
        disable: true,
      },
    },
    links: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    links: linksWithCurrent(),
    navLabel: "Voorbeeldnavigatie",
  },
  render: (args) => linkListTemplate(linkListArgsMapper(args)),
};

export default meta;

export const Ul: LinkListStory = {
  args: {
    type: LinkListType.Ul,
  },
};

export const Ol: LinkListStory = {
  args: {
    type: LinkListType.Ol,
  },
};

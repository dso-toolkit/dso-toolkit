import { Meta, StoryObj } from "@storybook/web-components-vite";
import { fn } from "storybook/test";

import {
  CardArgs,
  cardArgTypes,
  cardArgsMapper,
  cardContent,
  cardContentButton,
  cardContentLabel,
  cardContentSlideToggle,
} from "./card.args.js";
import { content, infoButton } from "./card.content.js";
import { cardTemplate } from "./card.template.js";

type CardStory = StoryObj<CardArgs>;

const meta: Meta<CardArgs> = {
  title: "Core/Card",
  argTypes: cardArgTypes,
  args: {
    href: "#",
    dsoCardClick: fn(),
  },
};

export default meta;

export const Default: CardStory = {
  args: cardContent,
  render: (args) => cardTemplate(cardArgsMapper(args, content())),
};

export const WithSelectableAndButton: CardStory = {
  name: "With selectable and button",
  args: {
    ...cardContentButton,
    selectable: true,
  },
  render: (args) => cardTemplate(cardArgsMapper(args, content())),
};

export const WithButton: CardStory = {
  name: "With button",
  args: cardContentButton,
  render: (args) => cardTemplate(cardArgsMapper(args, content())),
};

export const WithLabel: CardStory = {
  name: "With label",
  args: {
    ...cardContentLabel,
  },
  render: (args) => cardTemplate(cardArgsMapper(args, content())),
};

export const WithSlideToggle: CardStory = {
  name: "With slide toggle",
  args: cardContentSlideToggle,
  render: (args) => cardTemplate(cardArgsMapper(args, content())),
};

export const WithInfoButtonWithToggletip: CardStory = {
  name: "With info button (with toggletip)",
  args: cardContent,
  render: (args) => cardTemplate(cardArgsMapper(args, content(), infoButton())),
};

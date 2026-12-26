import { Meta, StoryObj } from "@storybook/web-components-vite";
import { DsoListButtonCustomEvent, ListButtonChangeEvent, ListButtonSelectedEvent } from "dso-toolkit";
import { fn } from "storybook/test";

import { ListButtonArgs, listButtonArgTypes, listButtonArgsMapper, listButtonDefaultArgs } from "./list-button.args.js";
import { listButtonTemplate } from "./list-button.template.js";

type ListButtonStory = StoryObj<ListButtonArgs>;

const meta: Meta<ListButtonArgs> = {
  title: "Core/List Button",
  argTypes: listButtonArgTypes,
  args: {
    label: "Milieubelastende activiteit - Melding",
    dsoCountChange: fn(),
    dsoSelectedChange: fn(),
  },
  render: (args) => listButtonTemplate(listButtonConnector([listButtonArgsMapper(args)])),
};

export default meta;

const listButtonConnector = ([props]: [ReturnType<typeof listButtonArgsMapper>]) => ({
  ...props,
  dsoCountChange(e: DsoListButtonCustomEvent<ListButtonChangeEvent>) {
    this.count = e.detail.count;
    props.dsoCountChange?.(e);
  },
  dsoSelectedChange(e: DsoListButtonCustomEvent<ListButtonSelectedEvent>) {
    this.checked = e.detail.checked;
    props.dsoSelectedChange?.(e);
  },
});

export const SingleSelect: ListButtonStory = {};

export const MultiSelect: ListButtonStory = {
  args: listButtonDefaultArgs({
    count: 5,
    min: 0,
    max: 99,
  }),
};

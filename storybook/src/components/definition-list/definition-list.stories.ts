import { Meta, StoryObj } from "@storybook/web-components-vite";

import { DefinitionListArgs, definitionListArgTypes, definitionListArgsMapper } from "./definition-list.args.js";
import {
  columnDefinitions,
  definitions,
  definitionsSrOnlyColon,
  listDefinitions,
  singleLineDefinitions,
} from "./definition-list.content.js";
import { definitionListTemplate } from "./definition-list.template.js";

type DefinitionListStory = StoryObj<DefinitionListArgs>;

const meta: Meta<DefinitionListArgs> = {
  title: "HTML|CSS/Definition List",
  argTypes: definitionListArgTypes,
};

export default meta;

export const Default: DefinitionListStory = {
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, definitions())),
};

export const Bordered: DefinitionListStory = {
  args: {
    modifier: "dso-bordered",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, definitionsSrOnlyColon())),
};
export const ColumnVariant1_3: DefinitionListStory = {
  name: "Column variant 1-3",
  args: {
    modifier: "dso-columns-1-3 dso-with-header",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, columnDefinitions())),
};
export const ColumnVariant3_1: DefinitionListStory = {
  name: "Column variant 3-1",
  args: {
    modifier: "dso-columns-3-1",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, columnDefinitions())),
};
export const ColumnVariant2_2: DefinitionListStory = {
  name: "Column variant 2-2",
  args: {
    modifier: "dso-columns-2-2 dso-with-header",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, columnDefinitions())),
};
export const ColumnsList: DefinitionListStory = {
  name: "Columns list",
  args: {
    modifier: "dso-columns-list",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, listDefinitions())),
};
export const EmphasizeDescription: DefinitionListStory = {
  name: "Emphasize description",
  args: {
    modifier: "dso-emphasize-description",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, definitions())),
};
export const Inline: DefinitionListStory = {
  args: {
    modifier: "dso-inline",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, definitionsSrOnlyColon())),
};
export const InlineEnd: DefinitionListStory = {
  name: "Inline end",
  args: {
    modifier: "dso-inline-end",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, definitionsSrOnlyColon())),
};
export const ThreeColumns: DefinitionListStory = {
  name: "Three columns",
  args: {
    modifier: "dso-columns dso-3-columns",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, definitions())),
};
export const ThreeColumnsSingleLine: DefinitionListStory = {
  name: "Three columns (single line)",
  args: {
    modifier: "dso-columns dso-3-columns",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, singleLineDefinitions())),
};
export const TwoColumns: DefinitionListStory = {
  name: "Two columns",
  args: {
    modifier: "dso-columns dso-2-columns",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, definitions())),
};
export const TwoColumnsSingleLine: DefinitionListStory = {
  name: "Two columns (single line)",
  args: {
    modifier: "dso-columns dso-2-columns",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, singleLineDefinitions())),
};
export const Vertical: DefinitionListStory = {
  args: {
    modifier: "dso-vertical",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, definitions())),
};
export const VerticalWithEmphasizeDescription: DefinitionListStory = {
  name: "Vertical with emphasize description",
  args: {
    modifier: "dso-vertical dso-emphasize-description",
  },
  render: (args) => definitionListTemplate(definitionListArgsMapper(args, definitions())),
};

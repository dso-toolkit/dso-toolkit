import { Meta, StoryObj } from "@storybook/web-components-vite";

import { SearchBarArgs, searchBarArgTypes, searchBarArgsMapper } from "./search-bar.args.js";
import { searchBarTemplate } from "./search-bar.template.js";

type SearchBarStory = StoryObj<SearchBarArgs>;

const defaultArgs: SearchBarArgs = {
  id: "search-bar-id",
  label: "Label",
  icon: true,
  hiddenLabel: false,
  invalid: false,
  placeholder: "Bv. boomkap",
  value: "",
  buttonLabel: "Zoeken",
  hideSearchButton: false,
  ariaDescribedBy: "",
  ariaErrorMessage: "",
  resultsMessage: "",
  resultsHidden: false,
};

const meta: Meta<SearchBarArgs> = {
  title: "HTML|CSS/Search Bar",
  argTypes: searchBarArgTypes,
  args: defaultArgs,
  render: (args) => searchBarTemplate(searchBarArgsMapper(args)),
};

export default meta;

export const VisualLabelWithIcon: SearchBarStory = {
  name: "Visual label (with icon)",
  args: defaultArgs,
};

export const VisualLabelWithoutIcon: SearchBarStory = {
  name: "Visual label (without icon)",
  args: { ...defaultArgs, icon: false },
};

export const PlaceholderWithLongText: SearchBarStory = {
  name: "Placeholder with long text",
  args: {
    ...defaultArgs,
    placeholder:
      "Placeholder with long text, long text, long text. Placeholder with long text, long text, long text. Placeholder with long text, long text, long text. Placeholder with long text, long text, long text. Placeholder with long text, long text, long text. Placeholder with long text, long text, long text.",
  },
};

export const HiddenLabelWithIcon: SearchBarStory = {
  name: "Hidden label (with icon)",
  args: { ...defaultArgs, hiddenLabel: true },
};

export const HiddenLabelWithoutIcon: SearchBarStory = {
  name: "Hidden label (without icon)",
  args: { ...defaultArgs, hiddenLabel: true, icon: false },
};

export const WithValue: SearchBarStory = {
  name: "With value",
  args: { ...defaultArgs, value: "Laan van Eik en Duinen 155" },
};

export const Invalid: SearchBarStory = {
  args: {
    ...defaultArgs,
    invalid: true,
  },
};

export const HiddenButton: SearchBarStory = {
  name: "Hidden button",
  args: {
    ...defaultArgs,
    hideSearchButton: true,
  },
};

export const WithResultsMessage: SearchBarStory = {
  name: "With results message",
  args: {
    ...defaultArgs,
    resultsMessage: "7 gevonden resultaten",
  },
};

export const WithHiddenResultsMessage: SearchBarStory = {
  name: "With hidden results message",
  args: {
    ...defaultArgs,
    resultsMessage: "7 gevonden resultaten",
    resultsHidden: true,
  },
};

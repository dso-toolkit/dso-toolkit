export interface AutosuggestSuggestion {
  /**
   * The text that will be displayed as the suggestion.
   */
  value: string;

  /**
   * The type of suggestion.
   */
  type?: string;

  /**
   * A reference to the original object that was used to create the suggestion.
   */
  item?: unknown;

  /**
   * An array of additional strings
   */
  extras?: string[];
}

export interface AutosuggestSuggestionGroup {
  /**
   * The label of the group of suggestions
   */
  groupLabel: string;

  /**
   * The suggestions of this group for the value of the slotted input element.
   */
  suggestions: AutosuggestSuggestion[];
}

export type AutosuggestMarkItem = { mark: string } | string;

export type AutosuggestMarkFunction = (
  suggestion: AutosuggestSuggestion,
  text: string,
  type: "value" | "type" | "extra",
  extraIndex?: number,
) => AutosuggestMarkItem[];

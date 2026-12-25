import { AutosuggestMarkFunction, Suggestion, SuggestionGroup } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Autosuggest {
  suggestions: Suggestion[] | SuggestionGroup[] | null;
  loading: boolean;
  loadingLabel?: string;
  loadingDelayed?: number;
  notFoundLabel?: string;
  dsoChange: (value: CustomEvent<string>) => void;
  dsoSelect: (suggestion: CustomEvent<Suggestion>) => void;
  dsoSearch: (value: CustomEvent<string>) => void;
  children: TemplateResult | string;
  mark?: AutosuggestMarkFunction;
}

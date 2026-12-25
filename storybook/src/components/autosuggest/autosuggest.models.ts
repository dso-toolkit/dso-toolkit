import { AutosuggestMarkFunction, DsoAutosuggestCustomEvent, Suggestion, SuggestionGroup } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Autosuggest {
  suggestions: Suggestion[] | SuggestionGroup[] | null;
  loading: boolean;
  loadingLabel?: string;
  loadingDelayed?: number;
  notFoundLabel?: string;
  dsoChange: (e: DsoAutosuggestCustomEvent<string>) => void;
  dsoSelect: (e: DsoAutosuggestCustomEvent<Suggestion>) => void;
  dsoSearch: (e: DsoAutosuggestCustomEvent<string>) => void;
  children: TemplateResult | string;
  mark?: AutosuggestMarkFunction;
}

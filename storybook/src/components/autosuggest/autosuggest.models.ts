import {
  AutosuggestMarkFunction,
  AutosuggestSuggestion,
  AutosuggestSuggestionGroup,
  DsoAutosuggestCustomEvent,
} from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface Autosuggest {
  suggestions: AutosuggestSuggestion[] | AutosuggestSuggestionGroup[] | null;
  loading: boolean;
  loadingLabel?: string;
  loadingDelayed?: number;
  notFoundLabel?: string;
  dsoChange: (e: DsoAutosuggestCustomEvent<string>) => void;
  dsoSelect: (e: DsoAutosuggestCustomEvent<AutosuggestSuggestion>) => void;
  dsoSearch: (e: DsoAutosuggestCustomEvent<string>) => void;
  children: TemplateResult | string;
  mark?: AutosuggestMarkFunction;
}

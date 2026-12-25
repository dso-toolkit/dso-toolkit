import {
  AdvancedSelectChangeEvent,
  AdvancedSelectGroup,
  AdvancedSelectOption,
  AdvancedSelectPlaceholder,
  AdvancedSelectRedirectEvent,
} from "dso-toolkit";

export interface AdvancedSelect {
  options: (AdvancedSelectOption<unknown> | AdvancedSelectGroup<unknown> | AdvancedSelectPlaceholder)[];
  active?: AdvancedSelectOption<unknown>;
  activeHint?: string;
  dsoChange?: (e: CustomEvent<AdvancedSelectChangeEvent<unknown>>) => void;
  dsoRedirect?: (e: CustomEvent<AdvancedSelectRedirectEvent>) => void;
}

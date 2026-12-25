import {
  AdvancedSelectChangeEvent,
  AdvancedSelectGroup,
  AdvancedSelectOption,
  AdvancedSelectPlaceholder,
  AdvancedSelectRedirectEvent,
  DsoAdvancedSelectCustomEvent,
} from "dso-toolkit";

export interface AdvancedSelect {
  options: (AdvancedSelectOption<unknown> | AdvancedSelectGroup<unknown> | AdvancedSelectPlaceholder)[];
  active?: AdvancedSelectOption<unknown>;
  activeHint?: string;
  dsoChange?: (e: DsoAdvancedSelectCustomEvent<AdvancedSelectChangeEvent<unknown>>) => void;
  dsoRedirect?: (e: DsoAdvancedSelectCustomEvent<AdvancedSelectRedirectEvent>) => void;
}

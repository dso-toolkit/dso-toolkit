import { AdvancedSelectRedirectEvent, DsoAdvancedSelectCustomEvent } from "dso-toolkit";
import { html } from "lit-html";
import { ifDefined } from "lit-html/directives/if-defined.js";

import { AdvancedSelect } from "./advanced-select.models.js";

export function advancedSelectTemplate({ options, active, activeHint, dsoChange, dsoRedirect }: AdvancedSelect) {
  return html` <dso-advanced-select
    .options=${options}
    .active=${ifDefined(active)}
    .activeHint=${ifDefined(activeHint)}
    @dsoChange=${dsoChange}
    @dsoRedirect=${(e: DsoAdvancedSelectCustomEvent<AdvancedSelectRedirectEvent>) => {
      if (!e.detail.isModifiedEvent) {
        e.detail.originalEvent.preventDefault();
      }

      dsoRedirect?.(e);
    }}
  ></dso-advanced-select>`;
}

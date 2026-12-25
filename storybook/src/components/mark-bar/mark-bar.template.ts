import { DsoMarkBarCustomEvent, MarkBarInputEvent } from "dso-toolkit";
import { html } from "lit-html";
import { ifDefined } from "lit-html/directives/if-defined.js";

import { MarkBar } from "./mark-bar.models.js";

export function markBarTemplate({
  current,
  totalCount,
  dsoInput,
  dsoClear,
  dsoNext,
  dsoPrevious,
  label,
  value,
}: MarkBar) {
  return html`<dso-mark-bar
    label=${ifDefined(label)}
    value=${ifDefined(value)}
    current=${current}
    total-count=${totalCount}
    @dsoInput=${(e: DsoMarkBarCustomEvent<MarkBarInputEvent>) => {
      e.stopPropagation();

      dsoInput?.(e);
    }}
    @dsoNext=${dsoNext}
    @dsoPrevious=${dsoPrevious}
    @dsoClear=${dsoClear}
  ></dso-mark-bar>`;
}

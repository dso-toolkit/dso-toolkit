import { html, nothing } from "lit-html";
import { classMap } from "lit-html/directives/class-map.js";
import { ifDefined } from "lit-html/directives/if-defined.js";

import { iconButtonTemplate } from "../icon-button/icon-button.template.js";
import { infoTemplate } from "../info/info.template.js";
import { infoButtonTemplate } from "../info-button/info-button.template.js";

import { FormGroupStatic } from "./form-group-static.models.js";

export function formGroupStaticTemplate(formGroup: FormGroupStatic) {
  const labelId = `${formGroup.id}-label`;
  const infoTextId = `${formGroup.id}-info-text`;

  const ariaDescribedBy = formGroup.info?.fixed && formGroup.info.active ? infoTextId : undefined;

  const info = html`
    ${formGroup.info?.fixed === false && formGroup.infoButton ? infoButtonTemplate(formGroup.infoButton) : nothing}
    ${formGroup.info?.active ? infoTemplate({ ...formGroup.info, id: infoTextId }) : nothing}
  `;

  const editButton = formGroup.edit
    ? iconButtonTemplate({
        variant: "tertiary",
        label: "Edit",
        icon: "pencil",
      })
    : nothing;

  return html`
    <fieldset
      class="form-group dso-static ${classMap({ "dso-edit": !!formGroup.edit })}"
      aria-labelledby=${labelId}
      aria-describedby=${ifDefined(ariaDescribedBy)}
    >
      <div class="dso-label-container">
        <span class="control-label" id=${labelId}>${formGroup.label}</span>
        ${info}
      </div>
      <div class="dso-field-container">${formGroup.value}${formGroup.edit ? html` ${editButton}` : nothing}</div>
    </fieldset>
  `;
}

import { ArgTypes } from "@storybook/web-components-vite";

import { FormGroupDatePicker } from "./form-group-date-picker.models.js";
import { FormGroupState } from "./form-group.base-model.js";

export interface FormGroupDatePickerArgs {
  id: string;
  label: string;
  state?: FormGroupState;
  required: boolean;
  disabled: boolean;
  errorText?: string;
  helpText?: string;
}

export const formGroupDatePickerArgs: Omit<FormGroupDatePickerArgs, "infoButtonHandler" | "infoCloseHandler"> = {
  id: "mijn-id",
  label: "Datum",
  required: false,
  disabled: false,
  errorText: "Dit moet u verplicht aanvinken",
};

export const formGroupDatePickerArgTypes: ArgTypes<FormGroupDatePickerArgs> = {
  id: {
    control: {
      type: "text",
    },
  },
  label: {
    control: {
      type: "text",
    },
  },
  state: {
    options: [undefined, "invalid", "valid"],
    control: {
      type: "select",
    },
  },
  required: {
    control: {
      type: "boolean",
    },
  },
  disabled: {
    control: {
      type: "boolean",
    },
  },
  errorText: {
    control: {
      type: "text",
    },
  },
  helpText: {
    control: {
      type: "text",
    },
  },
};

export function formGroupDatePickerArgsMapper(a: FormGroupDatePickerArgs): FormGroupDatePicker {
  return {
    group: "date-picker",
    id: a.id,
    label: a.label,
    required: a.required,
    disabled: a.disabled,
    state: a.state,
    errorText: a.errorText,
    helpText: a.helpText,
    datePicker: {
      disabled: a.disabled,
      invalid: a.state === "invalid",
    },
  };
}

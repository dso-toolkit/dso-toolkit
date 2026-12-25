import { DatePickerBlurEvent, DatePickerChangeEvent, DatePickerFocusEvent, DatePickerKeyboardEvent } from "dso-toolkit";

export interface DatePicker {
  id?: string;
  dsoDateChange?: (e: CustomEvent<DatePickerChangeEvent>) => void;
  dsoBlur?: (e: CustomEvent<DatePickerBlurEvent>) => void;
  dsoKeyUp?: (e: CustomEvent<DatePickerKeyboardEvent>) => void;
  dsoKeyDown?: (e: CustomEvent<DatePickerKeyboardEvent>) => void;
  dsoFocus?: (e: CustomEvent<DatePickerFocusEvent>) => void;
  value?: string;
  min?: string | number;
  max?: string | number;
  disabled?: boolean;
  autofocus?: boolean;
  invalid?: boolean;
  describedBy?: string;
  required?: boolean;
}

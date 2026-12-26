import {
  DatePickerBlurEvent,
  DatePickerChangeEvent,
  DatePickerFocusEvent,
  DatePickerKeyboardEvent,
  DsoDatePickerCustomEvent,
} from "dso-toolkit";

export interface DatePicker {
  id?: string;
  dsoDateChange?: (e: DsoDatePickerCustomEvent<DatePickerChangeEvent>) => void;
  dsoBlur?: (e: DsoDatePickerCustomEvent<DatePickerBlurEvent>) => void;
  dsoKeyUp?: (e: DsoDatePickerCustomEvent<DatePickerKeyboardEvent>) => void;
  dsoKeyDown?: (e: DsoDatePickerCustomEvent<DatePickerKeyboardEvent>) => void;
  dsoFocus?: (e: DsoDatePickerCustomEvent<DatePickerFocusEvent>) => void;
  value?: string;
  min?: string | number;
  max?: string | number;
  disabled?: boolean;
  autofocus?: boolean;
  invalid?: boolean;
  describedBy?: string;
  required?: boolean;
}

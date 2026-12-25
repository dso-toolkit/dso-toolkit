import { DsoRenvooiCustomEvent, RenvooiMarkFunction, RenvooiMarkItemHighlightEvent, RenvooiValue } from "dso-toolkit";

export interface Renvooi {
  value: RenvooiValue | RenvooiValue[];
  mark?: RenvooiMarkFunction;
  dsoRenvooiMarkItemHighlight?: (e: DsoRenvooiCustomEvent<RenvooiMarkItemHighlightEvent>) => void;
}

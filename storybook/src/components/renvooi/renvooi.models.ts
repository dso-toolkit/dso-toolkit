import { RenvooiMarkFunction, RenvooiValue } from "dso-toolkit";

export interface Renvooi {
  value: RenvooiValue | RenvooiValue[];
  mark?: RenvooiMarkFunction;
  dsoRenvooiMarkItemHighlight?: (e: CustomEvent) => void;
}

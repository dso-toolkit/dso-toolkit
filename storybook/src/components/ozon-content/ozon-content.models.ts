import {
  DsoOzonContentCustomEvent,
  MarkTextMarkFunction,
  OzonContentBegripResolver,
  OzonContentClickEvent,
  OzonContentInputType,
  OzonContentMarkItemHighlightEvent,
  OzonContentUrlResolver,
} from "dso-toolkit";

export interface OzonContent {
  content: OzonContentInputType;
  inline?: boolean;
  mark?: MarkTextMarkFunction;
  urlResolver?: OzonContentUrlResolver;
  dsoClick: (e: DsoOzonContentCustomEvent<OzonContentClickEvent>) => void;
  dsoOzonContentMarkItemHighlight: (e: DsoOzonContentCustomEvent<OzonContentMarkItemHighlightEvent>) => void;
  begripResolver?: OzonContentBegripResolver;
  annotated?: boolean;
}

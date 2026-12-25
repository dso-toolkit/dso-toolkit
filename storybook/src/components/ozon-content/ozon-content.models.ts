import {
  MarkTextMarkFunction,
  OzonContentBegripResolver,
  OzonContentClickEvent,
  OzonContentInputType,
  OzonContentUrlResolver,
} from "dso-toolkit";

export interface OzonContent {
  content: OzonContentInputType;
  inline?: boolean;
  mark?: MarkTextMarkFunction;
  urlResolver?: OzonContentUrlResolver;
  dsoClick: (e: CustomEvent<OzonContentClickEvent>) => void;
  dsoOzonContentMarkItemHighlight: (e: CustomEvent) => void;
  begripResolver?: OzonContentBegripResolver;
  annotated?: boolean;
}

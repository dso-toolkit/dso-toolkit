import {
  BadgeStatus,
  DocumentComponentAnnotationsWijzigactie,
  DocumentComponentInputType,
  DocumentComponentMarkFunction,
  DocumentComponentMarkItemHighlightEvent,
  DocumentComponentMode,
  DocumentComponentOpenToggleEvent,
  DocumentComponentOzonContentClickEvent,
  DocumentComponentRecursiveToggleEvent,
  DocumentComponentRecursiveToggleState,
  DocumentComponentTableOfContentsClickEvent,
  DocumentComponentToggleAnnotationEvent,
  DocumentComponentType,
  DocumentComponentWijzigactie,
  DsoDocumentComponentCustomEvent,
  LabelStatus,
  OzonContentBegripResolver,
  OzonContentUrlResolver,
} from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface DocumentComponent {
  alternativeTitle?: string;
  annotated?: boolean;
  badge?: string;
  badgeStatus?: BadgeStatus;
  badgeTooltip?: string;
  children?: TemplateResult | string;
  dsoAnnotationToggle?: (e: DsoDocumentComponentCustomEvent<DocumentComponentToggleAnnotationEvent>) => void;
  dsoOpenToggle?: (e: DsoDocumentComponentCustomEvent<DocumentComponentOpenToggleEvent>) => void;
  filtered?: boolean;
  gereserveerd?: DocumentComponentInputType;
  label?: string;
  labelStatus?: LabelStatus;
  headingLevel: number;
  inhoud?: DocumentComponentInputType;
  notApplicable?: boolean;
  open?: boolean;
  openAnnotation?: boolean;
  kop?: DocumentComponentInputType;
  type: DocumentComponentType;
  vervallen?: DocumentComponentInputType;
  wijzigactie?: DocumentComponentWijzigactie;
  annotationsWijzigactie?: DocumentComponentAnnotationsWijzigactie;
  recursiveToggle?: DocumentComponentRecursiveToggleState;
  dsoRecursiveToggle?: (e: DsoDocumentComponentCustomEvent<DocumentComponentRecursiveToggleEvent>) => void;
  mark?: DocumentComponentMarkFunction;
  mode: DocumentComponentMode;
  href?: string;
  dsoMarkItemHighlight?: (e: DsoDocumentComponentCustomEvent<DocumentComponentMarkItemHighlightEvent>) => void;
  dsoTableOfContentsClick?: (e: DsoDocumentComponentCustomEvent<DocumentComponentTableOfContentsClickEvent>) => void;
  dsoOzonContentClick?: (e: DsoDocumentComponentCustomEvent<DocumentComponentOzonContentClickEvent>) => void;
  ozonContentUrlResolver?: OzonContentUrlResolver;
  ozonContentBegripResolver?: OzonContentBegripResolver;
}

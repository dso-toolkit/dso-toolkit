import {
  AccordionSectionActiveChangeEvent,
  AccordionSectionAnimationEndEvent,
  AccordionSectionAnimationStartEvent,
  AccordionSectionHeading,
  AccordionSectionStatus,
  AccordionSectionToggleClickEvent,
  AccordionSectionWijzigactie,
  AccordionVariant,
  DsoAccordionSectionCustomEvent,
  IconAlias,
  LabelStatus,
  RenvooiValue,
} from "dso-toolkit";
import { TemplateResult } from "lit-html";

import { Badge } from "../badge/badge.models.js";

export interface Accordion {
  variant?: AccordionVariant;
  reverseAlign?: boolean;
  sections: AccordionSection[];
}

export interface AccordionSection {
  open?: boolean;
  handleTitle: RenvooiValue | RenvooiValue[];
  heading: AccordionSectionHeading;
  handleUrl?: string;
  wijzigactie?: AccordionSectionWijzigactie;
  statusDescription?: string;
  status?: AccordionSectionStatus;
  icon?: IconAlias;
  attachmentCount?: number;
  content?: TemplateResult | string;
  labelStatus?: LabelStatus;
  label?: string;
  activatable?: boolean;
  active?: boolean;
  badge?: Badge;
  dsoActiveChange?: (e: DsoAccordionSectionCustomEvent<AccordionSectionActiveChangeEvent>) => void;
  dsoToggleClick?: (e: DsoAccordionSectionCustomEvent<AccordionSectionToggleClickEvent>) => void;
  dsoAnimationStart?: (e: DsoAccordionSectionCustomEvent<AccordionSectionAnimationStartEvent>) => void;
  dsoAnimationEnd?: (e: DsoAccordionSectionCustomEvent<AccordionSectionAnimationEndEvent>) => void;
}

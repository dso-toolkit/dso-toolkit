import {
  AccordionHeading,
  AccordionSectionActiveChangeEvent,
  AccordionSectionAnimationEndEvent,
  AccordionSectionAnimationStartEvent,
  AccordionSectionStatus,
  AccordionSectionToggleClickEvent,
  AccordionSectionWijzigactie,
  AccordionVariant,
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
  heading: AccordionHeading;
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
  dsoActiveChange?: (e: CustomEvent<AccordionSectionActiveChangeEvent>) => void;
  dsoToggleClick?: (e: CustomEvent<AccordionSectionToggleClickEvent>) => void;
  dsoAnimationStart?: (e: CustomEvent<AccordionSectionAnimationStartEvent>) => void;
  dsoAnimationEnd?: (e: CustomEvent<AccordionSectionAnimationEndEvent>) => void;
}

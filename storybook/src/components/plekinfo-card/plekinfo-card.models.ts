import { DsoPlekinfoCardCustomEvent, PlekinfoCardClickEvent, PlekinfoCardWijzigactie } from "dso-toolkit";
import { TemplateResult } from "lit-html";

import { isObject } from "../../shared/is-object.js";
import { Label } from "../label/label.models.js";
import { Renvooi } from "../renvooi/renvooi.models.js";
import { SlideToggle } from "../slide-toggle/slide-toggle.models.js";

export interface PlekinfoCardItem {
  label: Renvooi | string;
  sublabel?: Renvooi | string;
  symbool: TemplateResult | string;
  meta?: Label;
  wijzigactie?: PlekinfoCardWijzigactie;
}

export interface PlekinfoCardBase {
  heading: Renvooi | string;
  href: string;
  targetBlank: boolean;
  active?: boolean;
  meta?: Label;
  wijzigactie?: PlekinfoCardWijzigactie;
  interaction?: SlideToggle;
  dsoPlekinfoCardClick?: (e: DsoPlekinfoCardCustomEvent<PlekinfoCardClickEvent>) => void;
}

export type PlekinfoCard = PlekinfoCardBase &
  (
    | {
        content?: TemplateResult | string;
        symbool: TemplateResult | string;
        items?: never;
      }
    | {
        content?: never;
        symbool?: never;
        items: PlekinfoCardItem[];
      }
  );

export function isPlekinfoCardInterface(object: unknown): object is PlekinfoCard {
  return isObject(object) && "targetBlank" in object;
}

import { CardClickEvent, DsoCardCustomEvent } from "dso-toolkit";
import { TemplateResult } from "lit-html";

import { isObject } from "../../shared/is-object.js";
import { Button } from "../button/button.models.js";
import { IconButton } from "../icon-button/icon-button.models.js";
import { InfoButton } from "../info-button/info-button.models.js";
import { Label } from "../label/label.models.js";
import { Link } from "../link/link.models.js";
import { Selectable } from "../selectable/selectable.models.js";
import { SlideToggle } from "../slide-toggle/slide-toggle.models.js";

export interface Card {
  label: string;
  href: string;
  active?: boolean;
  mode?: Link["mode"];
  selectable?: Selectable;
  content?: TemplateResult | string;
  interactions?: Array<Button | IconButton | Label | InfoButton | SlideToggle>;
  dsoCardClick?: (e: DsoCardCustomEvent<CardClickEvent>) => void;
}

export function isCardInterface(object: unknown): object is Card {
  return isObject(object) && !("targetBlank" in object) && !("status" in object);
}

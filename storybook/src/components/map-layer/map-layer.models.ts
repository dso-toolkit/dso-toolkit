import {
  DsoMapLayerCustomEvent,
  DsoMapLayerObjectCustomEvent,
  MapLayerActiveChangeEvent,
  MapLayerObjectActiveChangeEvent,
  Wijzigactie,
} from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface MapLayer {
  active?: boolean;
  activatable?: boolean;
  dsoActiveChange?: (e: DsoMapLayerCustomEvent<MapLayerActiveChangeEvent>) => void;
  nameSlot: TemplateResult | string;
  objects: MapLayerObject[];
  wijzigactie?: Wijzigactie;
  labelSlot?: TemplateResult | string;
}

export interface MapLayerObject {
  name: TemplateResult | string;
  dsoActiveChange?: (e: DsoMapLayerObjectCustomEvent<MapLayerObjectActiveChangeEvent>) => void;
  dsoMouseEnter?: (e: DsoMapLayerObjectCustomEvent<MouseEvent>) => void;
  dsoMouseLeave?: (e: DsoMapLayerObjectCustomEvent<MouseEvent>) => void;
  symboolCode?: string;
  active?: boolean;
  wijzigactie?: Wijzigactie;
  labelSlot?: TemplateResult | string;
}

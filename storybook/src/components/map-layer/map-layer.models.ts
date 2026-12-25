import { MapLayerActiveChangeEvent, MapLayerObjectActiveChangeEvent, Wijzigactie } from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface MapLayer {
  active?: boolean;
  activatable?: boolean;
  dsoActiveChange?: (e: CustomEvent<MapLayerActiveChangeEvent>) => void;
  nameSlot: TemplateResult | string;
  objects: MapLayerObject[];
  wijzigactie?: Wijzigactie;
  labelSlot?: TemplateResult | string;
}

export interface MapLayerObject {
  name: TemplateResult | string;
  dsoActiveChange?: (e: CustomEvent<MapLayerObjectActiveChangeEvent>) => void;
  dsoMouseEnter?: (e: CustomEvent<MouseEvent>) => void;
  dsoMouseLeave?: (e: CustomEvent<MouseEvent>) => void;
  symboolCode?: string;
  active?: boolean;
  wijzigactie?: Wijzigactie;
  labelSlot?: TemplateResult | string;
}

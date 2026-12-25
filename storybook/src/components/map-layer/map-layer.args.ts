import { ArgTypes } from "@storybook/web-components-vite";
import { Wijzigactie } from "dso-toolkit";
import { TemplateResult } from "lit-html";
import { HandlerFunction } from "storybook/actions";
import { fn } from "storybook/test";

import { argTypeAction } from "../../shared/arg-type-action.js";

import { MapLayer, MapLayerObject } from "./map-layer.models.js";

export interface MapLayerArgs {
  active: boolean;
  activatable: boolean;
  dsoActiveChange: HandlerFunction;
  dsoMouseEnter: HandlerFunction;
  dsoMouseLeave: HandlerFunction;
  wijzigactie?: Wijzigactie;
  objectWijzigactie?: Wijzigactie;
}

export const mapLayerArgs: MapLayerArgs = {
  active: false,
  activatable: true,
  dsoActiveChange: fn(),
  dsoMouseEnter: fn(),
  dsoMouseLeave: fn(),
};

export const mapLayerArgTypes: ArgTypes<MapLayerArgs> = {
  active: {
    control: {
      type: "boolean",
    },
  },
  activatable: {
    control: {
      type: "boolean",
    },
  },
  wijzigactie: {
    control: {
      type: "select",
    },
    options: [undefined, "voegtoe", "verwijder"],
  },
  objectWijzigactie: {
    control: {
      type: "select",
    },
    options: [undefined, "voegtoe", "verwijder"],
  },
  dsoActiveChange: argTypeAction(),
  dsoMouseEnter: argTypeAction(),
  dsoMouseLeave: argTypeAction(),
};

export function mapLayerArgsMapper(
  a: MapLayerArgs,
  objects: MapLayerObject[],
  nameSlot: TemplateResult | string,
  labelSlot?: TemplateResult | string,
): MapLayer {
  return {
    ...a,
    nameSlot,
    labelSlot,
    dsoActiveChange: (e) => a.dsoActiveChange(e.detail),
    objects: objects.map((o) => {
      return {
        ...o,
        wijzigactie: a.objectWijzigactie,
        dsoMouseEnter: () => a.dsoMouseEnter(),
        dsoMouseLeave: () => a.dsoMouseLeave(),
      };
    }),
  };
}

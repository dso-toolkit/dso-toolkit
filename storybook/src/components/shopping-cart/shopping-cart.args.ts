import { ArgTypes } from "@storybook/web-components-vite";
import { ShoppingCartItemMode, ShoppingCartMode } from "dso-toolkit";
import { HandlerFunction } from "storybook/actions";

import { argTypeAction } from "../../shared/arg-type-action.js";
import { noControl } from "../../shared/no-control.js";

import { ShoppingCart, ShoppingCartItem } from "./shopping-cart.models.js";

export interface ShoppingCartArgs {
  _implementation: "html/css" | "core";
  collapsable?: boolean;
  collapsed?: boolean;
  hideSummary?: boolean;
  removeAll?: boolean;
  isOpen?: boolean;
  items: ShoppingCartItem[];
  shoppingcartTitleTag: "h2" | "h3";
  shoppingcartTitle: string;
  mode?: ShoppingCartMode;
  editable?: boolean;
  removable?: boolean;
  itemMode?: ShoppingCartItemMode;
  warning?: boolean;
  click: HandlerFunction;
  dsoClick: HandlerFunction;
  dsoEdit: HandlerFunction;
  dsoDelete: HandlerFunction;
  dsoClose: HandlerFunction;
  dsoSubmit: HandlerFunction;
}

export const shoppingCartArgTypes: ArgTypes<ShoppingCartArgs> = {
  collapsable: {
    if: { arg: "_implementation", eq: "html/css" },
    control: {
      type: "boolean",
    },
  },
  collapsed: {
    if: { arg: "_implementation", eq: "html/css" },
    control: {
      type: "boolean",
    },
  },
  hideSummary: {
    if: { arg: "_implementation", eq: "html/css" },
    control: {
      type: "boolean",
    },
  },
  removeAll: {
    if: { arg: "_implementation", eq: "html/css" },
    control: {
      type: "boolean",
    },
  },
  isOpen: {
    if: { arg: "_implementation", eq: "html/css" },
    control: {
      type: "boolean",
    },
  },
  mode: noControl(),
  editable: noControl(),
  removable: noControl(),
  itemMode: {
    if: { arg: "_implementation", eq: "core" },
    control: {
      type: "select",
      options: ["view", "edit"],
    },
  },
  warning: {
    if: { arg: "_implementation", eq: "core" },
    control: {
      type: "boolean",
    },
  },
  items: noControl(),
  shoppingcartTitleTag: {
    if: { arg: "_implementation", eq: "html/css" },
    options: ["h2", "h3"],
    control: {
      type: "select",
    },
  },
  shoppingcartTitle: {
    control: {
      type: "text",
    },
  },
  click: argTypeAction(),
  dsoClick: argTypeAction(),
  dsoEdit: argTypeAction(),
  dsoDelete: argTypeAction(),
  dsoClose: argTypeAction(),
  dsoSubmit: argTypeAction(),
  _implementation: noControl(),
};

export function shoppingCartArgsMapper(a: ShoppingCartArgs): ShoppingCart {
  return {
    collapsable: a.collapsable,
    collapsed: a.collapsed,
    hideSummary: a.hideSummary,
    removeAll: a.removeAll,
    isOpen: a.isOpen,
    mode: a.mode,
    items: a.items.map((item) => ({
      ...item,
      editable: a.editable ?? item.editable,
      removable: a.removable ?? item.removable,
      form: item.form && {
        ...item.form,
        dsoSubmit: (event) => {
          event.preventDefault();
          a.dsoSubmit(event);
        },
      },
      dsoClose: (event) => a.dsoClose(event.detail),
      dsoEdit: (event) => a.dsoEdit(event.detail),
      dsoDelete: (event) => a.dsoDelete(event.detail),
    })),
    titleTag: a.shoppingcartTitleTag,
    title: a.shoppingcartTitle,
  };
}

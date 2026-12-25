import {
  DsoShoppingCartItemCustomEvent,
  ShoppingCartItemCloseEvent,
  ShoppingCartItemDeleteEvent,
  ShoppingCartItemEditEvent,
  ShoppingCartItemMode,
  ShoppingCartMode,
} from "dso-toolkit";
import { TemplateResult } from "lit-html";

import { Button } from "../button/button.models.js";
import { Form } from "../form/form.models.js";
import { IconButton } from "../icon-button/icon-button.models.js";

export interface ShoppingCart {
  // HTML/CSS Shopping cart
  collapsable?: boolean;
  collapsed?: boolean;
  hideSummary?: boolean;
  removeAll?: boolean;
  isOpen?: boolean;
  // Core Shopping cart
  mode?: ShoppingCartMode;
  button?: Button | IconButton;
  warning?: TemplateResult | string;
  // shared
  items: ShoppingCartItem[];
  title: string;
  titleTag?: string;
}

export interface ShoppingCartItem {
  // HTML/CSS Shopping cart item
  additive?: string;
  edit?: boolean;
  readonly?: boolean;
  id?: string;
  // Core Shopping cart item
  mode?: ShoppingCartItemMode;
  info?: string;
  editable?: boolean;
  removable?: boolean;
  form?: Form;
  // shared
  label: string;
  warning?: string;
  subitems?: ShoppingCartItem[];
  dsoEdit?: (e: DsoShoppingCartItemCustomEvent<ShoppingCartItemEditEvent>) => void;
  dsoDelete?: (e: DsoShoppingCartItemCustomEvent<ShoppingCartItemDeleteEvent>) => void;
  dsoClose?: (e: DsoShoppingCartItemCustomEvent<ShoppingCartItemCloseEvent>) => void;
}

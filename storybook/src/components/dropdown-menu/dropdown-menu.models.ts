import { DropdownMenuItemClickEvent, DropdownMenuVariant, DsoDropdownMenuItemCustomEvent } from "dso-toolkit";

export interface DropdownMenu {
  label: string;
  variant: DropdownMenuVariant;
  checkable?: boolean;
  groups: DropdownMenuGroup[];
}

export interface DropdownMenuGroup {
  label?: string;
  items: DropdownMenuItemLink[] | DropdownMenuItemButton[];
}

interface DropdownMenuItem {
  label: string;
  checked?: boolean;
  dsoClick: (e: DsoDropdownMenuItemCustomEvent<DropdownMenuItemClickEvent>) => void;
}

export interface DropdownMenuItemLink extends DropdownMenuItem {
  type: "link";
  href: string;
}

export interface DropdownMenuItemButton extends DropdownMenuItem {
  type: "button";
}

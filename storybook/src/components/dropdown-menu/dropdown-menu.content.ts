import { fn } from "storybook/test";

import { DropdownMenuGroup, DropdownMenuItemLink } from "./dropdown-menu.models.js";

const clickAction = fn().mockName("dsoClick");
const dsoClick: DropdownMenuItemLink["dsoClick"] = (e) => clickAction(e.detail);

export function versions(): DropdownMenuGroup[] {
  return [
    {
      label: "Versies",
      items: [
        { type: "link", href: "#", label: "10.6.0", dsoClick },
        { type: "link", href: "#", label: "10.5.0", dsoClick },
        { type: "link", href: "#", label: "10.4.0", dsoClick },
      ],
    },
    {
      items: [{ type: "link", href: "#", label: "master", dsoClick }],
    },
    {
      label: "Branch releases",
      items: [
        { type: "link", href: "#", label: "#500-Margins-Testbuilds", dsoClick },
        { type: "link", href: "#", label: "#611-Pager-component-uitbreiden", checked: true, dsoClick },
        { type: "link", href: "#", label: "#663-Dropdown-button-toegankelijk-maken", dsoClick },
      ],
    },
  ];
}

export function settings(): DropdownMenuGroup[] {
  return [
    {
      items: [
        { type: "button", label: "Bewerken", dsoClick },
        { type: "button", label: "Verwijderen", dsoClick },
      ],
    },
  ];
}

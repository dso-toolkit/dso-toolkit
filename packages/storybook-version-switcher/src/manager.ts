import { addons, types } from "storybook/manager-api";

import { VersionSwitcher } from "./version-switcher.js";

const addonId = "version-switcher";

addons.register(addonId, () => {
  addons.add(addonId, {
    type: types.TOOLEXTRA,
    title: "Versies",
    render: VersionSwitcher,
  });
});

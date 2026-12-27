import { DsoHeaderCustomEvent, HeaderEvent } from "dso-toolkit";
import { html } from "lit-html";
import { ifDefined } from "lit-html/directives/if-defined.js";

import { logoTemplate } from "../logo/logo.template.js";

import { Header } from "./header.models.js";

export function headerTemplate({
  label,
  labelUrl,
  logoUrl,
  ribbon,
  mainMenu,
  compact,
  authStatus,
  loginUrl,
  logoutUrl,
  showHelp,
  helpUrl,
  userProfileUrl,
  userProfileName,
  userHomeUrl,
  userHomeActive,
  dsoHeaderClick,
}: Header) {
  return html`<dso-header
    .mainMenu=${mainMenu}
    compact=${ifDefined(compact)}
    auth-status=${ifDefined(authStatus)}
    login-url=${ifDefined(loginUrl)}
    logout-url=${ifDefined(logoutUrl)}
    ?show-help=${showHelp}
    help-url=${ifDefined(helpUrl)}
    user-profile-url=${ifDefined(userProfileUrl)}
    user-profile-name=${ifDefined(userProfileName)}
    user-home-url=${ifDefined(userHomeUrl)}
    user-home-active=${ifDefined(userHomeActive)}
    @dsoHeaderClick=${(e: DsoHeaderCustomEvent<HeaderEvent>) => {
      if (!e.detail.isModifiedEvent) {
        e.detail.originalEvent.preventDefault();
      }

      dsoHeaderClick?.(e);
    }}
  >
    <div slot="logo">${logoTemplate({ label, ribbon, labelUrl, logoUrl })}</div>
  </dso-header>`;
}

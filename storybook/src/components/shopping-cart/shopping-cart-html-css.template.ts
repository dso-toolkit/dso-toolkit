import { html, nothing } from "lit-html";
import { ifDefined } from "lit-html/directives/if-defined.js";

import { IconAlias } from "../icon/icon.models.js";
import { iconTemplate } from "../icon/icon.template.js";

import { ShoppingCart, ShoppingCartItem } from "./shopping-cart.models.js";

/** Local markup until HTML/CSS Shopping Cart is removed in #4010. Not a shared Button variant. */
function legacyIconOnlyButton({
  variant,
  modifier,
  label,
  icon,
}: {
  variant: "tertiary" | null;
  modifier: string;
  label: string;
  icon: IconAlias;
}) {
  const className = [variant ? `dso-${variant}` : undefined, modifier].filter(Boolean).join(" ");

  return html`<button type="button" class=${className}>
    <span class="sr-only">${label}</span>
    ${iconTemplate({ icon })}
  </button>`;
}

function accumulateItems(items: ShoppingCartItem[]) {
  return items.reduce<ShoppingCartItem[]>((t, item) => t.concat(item), []);
}

function countItems(items: ShoppingCartItem[]) {
  return accumulateItems(items).length;
}

function hasWarning(items: ShoppingCartItem[]) {
  for (const item of items) {
    if ("subitems" in item) {
      if (item.subitems?.some((subitem) => subitem.warning)) {
        return true;
      }
    } else if ("warning" in item) {
      if (item.warning) {
        return true;
      }
    }
  }

  return false;
}

export function shoppingCartTemplate({
  collapsable,
  collapsed,
  hideSummary,
  removeAll,
  isOpen,
  items,
  titleTag,
  title,
}: ShoppingCart) {
  return html`
    <!-- START DEPRECATED: use <dso-shopping-cart> -->
    ${titleTag === "h2" ? html`<h2>${title}</h2>` : html`<h3>${title}</h3>`}

    <div class="dso-shopping-cart">
      <div class="dso-contents">
        ${
          items.length > 0
            ? html`
                ${
                  !hideSummary
                    ? html`
                        ${
                          collapsable
                            ? html`<button
                                type="button"
                                class="dso-status"
                                aria-expanded=${ifDefined(collapsed ? "false" : "true")}
                              >
                                ${iconTemplate({ icon: "chevron-right" })} U heeft ${countItems(items)}
                                activiteit${countItems(items) > 1 ? html`en` : nothing} gekozen
                              </button>`
                            : html`
                                <span class="dso-status"
                                  >U heeft ${countItems(items)} activiteit${countItems(items) > 1 ? html`en` : nothing}
                                  gekozen</span
                                >
                              `
                        }
                        ${
                          removeAll
                            ? legacyIconOnlyButton({
                                modifier: "dso-delete",
                                variant: null,
                                label: "Verwijder alle activiteiten",
                                icon: "trash",
                              })
                            : nothing
                        }
                      `
                    : nothing
                }
                ${
                  !collapsed
                    ? html`
                        <ul class="dso-items">
                          ${items.map(
                            (item) => html`
                              <li>
                                ${
                                  item.subitems && hasWarning(item.subitems)
                                    ? html`
                                        ${iconTemplate({ icon: "status-warning" })}
                                        <span class="sr-only">waarschuwing</span>
                                      `
                                    : nothing
                                }
                                ${item.label}
                                ${
                                  !item.readonly && !item.edit && item.additive
                                    ? html`<span class="dso-additive">${item.additive}</span>`
                                    : nothing
                                }
                                ${
                                  !item.readonly
                                    ? html`
                                        ${
                                          item.edit
                                            ? html`
                                                <div class="dso-edit-additive">
                                                  <label for="additive-${item.id}">Bewerk toevoeging</label>
                                                  <input
                                                    type="text"
                                                    class="dso-edit-name"
                                                    id="additive-${item.id}"
                                                    value=${item.additive}
                                                  />
                                                </div>
                                              `
                                            : nothing
                                        }
                                        ${
                                          !item.edit
                                            ? legacyIconOnlyButton({
                                                modifier: "dso-edit-cart-item",
                                                variant: "tertiary",
                                                label: "Naam veranderen van " + item.label,
                                                icon: "pencil",
                                              })
                                            : nothing
                                        }
                                      `
                                    : nothing
                                }
                                ${
                                  !item.edit
                                    ? legacyIconOnlyButton({
                                        modifier: "dso-delete",
                                        variant: null,
                                        label: "Verwijder " + item.label,
                                        icon: "trash",
                                      })
                                    : nothing
                                }
                                ${
                                  item.subitems
                                    ? html`
                                        <ul class="dso-subitems">
                                          ${item.subitems.map(
                                            (subitem) => html`
                                              <li>
                                                ${
                                                  subitem.warning &&
                                                  html`
                                                    ${iconTemplate({ icon: "status-warning" })}
                                                    <span class="sr-only">waarschuwing</span>
                                                  `
                                                }
                                                ${subitem.label}
                                                ${legacyIconOnlyButton({
                                                  modifier: "dso-delete",
                                                  variant: null,
                                                  label: "Verwijder " + subitem.label,
                                                  icon: "trash",
                                                })}
                                              </li>
                                            `,
                                          )}
                                        </ul>
                                      `
                                    : nothing
                                }
                              </li>
                            `,
                          )}
                        </ul>
                      `
                    : nothing
                }
              `
            : html`<p class="dso-empty">U heeft nog geen activiteiten gekozen</p>`
        }
      </div>

      ${
        items && hasWarning(items) && isOpen
          ? html`
              <p class="dso-warning">
                <strong>Let op:</strong> Voor de werkzaamheden met een ${iconTemplate({ icon: "status-warning" })} zijn
                geen maatregelen opgenomen in dit overzicht met maatregelen. Dit betekent niet dat er geen voorschriften
                en maatregelen van toepassing zijn.
              </p>
            `
          : nothing
      }
    </div>
    <!-- END DEPRECATED -->
  `;
}

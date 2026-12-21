import { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit-html";

import { Link } from "../../components/link/link.models.js";
import { linkTemplate } from "../../components/link/link.template.js";
import { examplePageMeta } from "../../example-page-meta.js";

import "./link-on-color.scss";

const meta: Meta = {
  ...examplePageMeta(),
  title: "Patronen/Link on color",
};

export default meta;

const backgrounds = [
  { id: "white", label: "Wit" },
  { id: "light-blue", label: "Lichtblauw (on light)" },
  { id: "pale-yellow", label: "Lichtgeel (on light)" },
  { id: "mauve", label: "Mauve (on dark)" },
];

const linkExample = "./iframe.html?id=html-css-link--link-with-icon";

const otherLinks: { kind: string; link: Link }[] = [
  {
    kind: "Download Link",
    link: { label: "Download voorbeeldgegevens (JSON)", url: "./ozon-response-bal.json", mode: "download" },
  },
  {
    kind: "External Link",
    link: { label: "Rijksoverheid", url: "https://www.rijksoverheid.nl/", mode: "extern" },
  },
  { kind: "Link With Icon (voor)", link: { label: "Voorbeeld met icoon", url: linkExample, icon: { icon: "search" } } },
  {
    kind: "Link With Icon (achter)",
    link: { label: "Bekijk het Link-voorbeeld", url: linkExample, icon: { icon: "chevron-right" }, iconMode: "after" },
  },
  { kind: "Mail Link With Icon", link: { label: "Mail ons", url: "mailto:no-reply@dso-toolkit.nl" } },
  { kind: "Phone Link With Icon", link: { label: "Bel ons", url: "tel:012-34567891" } },
];

export const LinkOnColor: StoryObj = {
  name: "Link on color",
  render: () => html`
    <main class="link-on-color" id="link-on-color">
      <h1 class="sr-only">Link on color</h1>
      ${backgrounds.map(({ id, label }) => {
        const headingId = `link-on-color-${id}`;
        return html`
          <section class="link-on-color__panel link-on-color__panel--${id}" aria-labelledby=${headingId}>
            <h2 class="sr-only" id=${headingId}>${label}</h2>
            <nav aria-label=${`Voorbeeldnavigatie op ${label}`}>
              <dl class="link-on-color__examples">
                ${renderExample({
                  kind: "Default",
                  link: { label: "Link-documentatie", url: `./?path=/docs/html-css-link--docs&link-on-color=${id}` },
                })}
                ${renderExample({
                  kind: "Current",
                  link: { label: "Link on color", url: "#link-on-color", ariaCurrent: "page" },
                })}
              </dl>
            </nav>
            <dl class="link-on-color__examples">
              ${otherLinks.map(renderExample)}
              ${renderExample({
                kind: "In-page Link",
                link: { label: `Spring naar: ${label}`, url: `#${headingId}` },
              })}
            </dl>
          </section>
        `;
      })}
    </main>
  `,
};

function renderExample({ kind, link }: (typeof otherLinks)[number]) {
  return html`
    <div>
      <dt>${kind}</dt>
      <dd>${linkTemplate(link)}</dd>
    </div>
  `;
}

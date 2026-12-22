import { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit-html";

import { highlightBoxTemplate } from "../../components/highlight-box/highlight-box.template.js";
import { LinkListArgs, linkListArgTypes, linkListArgsMapper } from "../../components/link-list/link-list.args.js";
import { links, linksWithCurrent, navLinks } from "../../components/link-list/link-list.content.js";
import { LinkListType } from "../../components/link-list/link-list.models.js";
import { linkListTemplate } from "../../components/link-list/link-list.template.js";

import "./link-on-color.scss";

type LinkListStory = StoryObj<LinkListArgs>;

const meta: Meta<LinkListArgs> = {
  title: "Patronen/Link List",
  argTypes: {
    ...linkListArgTypes,
    navLabel: {
      control: {
        disable: true,
      },
    },
  },
  args: {
    links: links(),
  },
  render: (args) => linkListTemplate(linkListArgsMapper(args)),
};

export default meta;

export const InHighlightBox: LinkListStory = {
  render: (args) => {
    const linkList = linkListTemplate(linkListArgsMapper(args));

    return html`
      ${highlightBoxTemplate({ content: linkList })} ${highlightBoxTemplate({ content: linkList, yellow: true })}
      ${highlightBoxTemplate({ content: linkList, border: true })}
      ${highlightBoxTemplate({
        content: linkList,
        dropShadow: true,
        white: true,
      })}
    `;
  },
};

export const InNav: LinkListStory = {
  args: {
    links: navLinks(),
    navLabel: "Projecttaken",
    type: LinkListType.Ul,
  },
};

export const InFooter: LinkListStory = {
  args: {
    links: linksWithCurrent(),
    navLabel: "Footernavigatie",
  },
  render: (args) => html`<footer>${linkListTemplate(linkListArgsMapper(args))}</footer>`,
};

const backgrounds = [
  { id: "white", label: "Wit" },
  { id: "light-blue", label: "Lichtblauw (on light)" },
  { id: "pale-yellow", label: "Lichtgeel (on light)" },
  { id: "mauve", label: "Mauve (on dark)" },
];

export const OnColor: LinkListStory = {
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
  },
  render: () => html`
    <main class="link-on-color" id="link-list-on-color">
      <h1 class="sr-only">Link List on color</h1>
      ${backgrounds.map(({ id, label }) => {
        const headingId = `link-list-on-color-${id}`;
        return html`
          <section class="link-on-color__panel link-on-color__panel--${id}" aria-labelledby=${headingId}>
            <h2 class="sr-only" id=${headingId}>${label}</h2>
            ${linkListTemplate({
              navLabel: `Voorbeeldnavigatie op ${label}`,
              links: [
                {
                  label: "Link List-documentatie",
                  url: `./?path=/docs/html-css-link-list--docs&link-list-on-color=${id}`,
                },
                { label: "Link List on color", url: "#link-list-on-color", ariaCurrent: "page" },
                { label: "Rijksoverheid", url: "https://www.rijksoverheid.nl/", mode: "extern" },
                { label: "Download voorbeeldgegevens (JSON)", url: "./ozon-response-bal.json", mode: "download" },
              ],
            })}
          </section>
        `;
      })}
    </main>
  `,
};

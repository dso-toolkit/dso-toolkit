import { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit-html";

import { LinkArgs, linkArgTypes, linkArgsMapper } from "./link.args.js";
import { Link } from "./link.models.js";
import { linkTemplate } from "./link.template.js";

import "./link.stories.scss";

type LinkStory = StoryObj<LinkArgs>;

const meta: Meta<LinkArgs> = {
  title: "HTML|CSS/Link",
  argTypes: linkArgTypes,
  render: (args) => linkTemplate(linkArgsMapper(args)),
};

export default meta;

export const Default: LinkStory = {
  args: {
    label: "Home",
    url: "#",
  },
};

export const Current: LinkStory = {
  args: {
    ...Default.args,
    ariaCurrent: "page",
  },
};

export const DownloadLink: LinkStory = {
  args: {
    label: "Download Afvalkalender 2017",
    url: "afvalkalender.pdf",
    mode: "download",
  },
};

export const ExternalLink: LinkStory = {
  args: {
    label: "Een link naar Google",
    url: "http://www.google.nl",
    mode: "extern",
  },
};

export const LinkWithIcon: LinkStory = {
  args: {
    label: "Product zoeken",
    url: "#",
    icon: "search",
  },
};

export const MailLinkWithIcon: LinkStory = {
  args: {
    label: "noreply@dso-toolkit.nl",
    url: "mailto:no-reply@dso-toolkit.nl",
  },
};

export const PhoneLinkWithIcon: LinkStory = {
  args: {
    label: "Bel ons",
    url: "tel:012-34567891",
  },
};

const colorModeLinks: Link[] = [
  { label: "Home", url: "#", ariaCurrent: "page" },
  { label: "Vergunningen", url: "#vergunningen" },
  { label: "Rijksoverheid", url: "https://www.rijksoverheid.nl/", mode: "extern" },
  { label: "Download de afvalkalender", url: "afvalkalender.pdf", mode: "download" },
];

function renderColorMode(mode: "light" | "dark", label: string) {
  return html`
    <nav class="dso-storybook-link-on-${mode}" aria-label=${label}>
      <ul>
        ${colorModeLinks.map((link) => html`<li>${linkTemplate(link)}</li>`)}
      </ul>
    </nav>
  `;
}

export const OnLightColorMode: LinkStory = {
  name: "On Light color mode",
  render: () => renderColorMode("light", "Links op een lichte achtergrond"),
};

export const OnDarkColorMode: LinkStory = {
  name: "On Dark color mode",
  render: () => renderColorMode("dark", "Links op een donkere achtergrond"),
};

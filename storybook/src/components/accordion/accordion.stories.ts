import { Meta, StoryObj } from "@storybook/web-components-vite";

import { children } from "../badge/badge.content.js";

import { AccordionArgs, accordionArgTypes, accordionArgs, accordionArgsMapper } from "./accordion.args.js";
import {
  activatableSections,
  addonsSections,
  alignmentSections,
  anchorSections,
  animatedFormGroupSections,
  basicSections,
  cmsContent,
  compactSections,
  nestedCompactSections,
  nestedSections,
  renvooiSections,
  segmentationSections,
} from "./accordion.content.js";
import { accordionTemplate } from "./accordion.template.js";
import { manageAccordionState } from "./manage-accordion-state.js";
import { manageSingleOpenPerAccordion } from "./manage-single-open-per-accordion.js";
import { manageSingleOpenPerContainer } from "./manage-single-open-per-container.js";

type AccordionStory = StoryObj<AccordionArgs>;

const meta: Meta<AccordionArgs> = {
  title: "Core/Accordion",
  argTypes: accordionArgTypes,
  args: accordionArgs,
};

export default meta;

const badgeChildren = children();

export const Default: AccordionStory = {
  args: {
    label: "Attentie",
    labelStatus: "attention",
  },
  render: (args) => accordionTemplate(accordionArgsMapper(args, basicSections(), badgeChildren)),
};

export const Activatable: AccordionStory = {
  args: {
    variant: "compact-black",
    activatable: true,
    active: true,
  },
  render: (args) => accordionTemplate(accordionArgsMapper(args, activatableSections(), badgeChildren)),
};

export const Compact: AccordionStory = {
  args: {
    variant: "compact",
  },
  render: (args) => accordionTemplate(accordionArgsMapper(args, compactSections(), badgeChildren)),
};

export const CompactBlack: AccordionStory = {
  args: {
    variant: "compact-black",
  },
  render: (args) => accordionTemplate(accordionArgsMapper(args, basicSections(), badgeChildren)),
};

export const Neutral: AccordionStory = {
  args: {
    variant: "neutral",
  },
  render: (args) => accordionTemplate(accordionArgsMapper(args, basicSections(), badgeChildren)),
};

export const Segmentation: AccordionStory = {
  args: {
    variant: "segmentation",
  },
  render: (args) => {
    const sections = args.variant === "segmentation" ? segmentationSections() : basicSections();

    return accordionTemplate(accordionArgsMapper(args, sections, badgeChildren));
  },
};

export const Conclusion: AccordionStory = {
  args: {
    variant: "conclusion",
  },
  render: (args) => accordionTemplate(accordionArgsMapper(args, basicSections(), badgeChildren)),
};

export const HandleAnchors: AccordionStory = {
  render: (args) => accordionTemplate(accordionArgsMapper(args, anchorSections(), badgeChildren)),
};

export const Nested: AccordionStory = {
  args: {
    open: true,
  },
  render: (args) => accordionTemplate(accordionArgsMapper(args, nestedSections(), badgeChildren)),
};

export const NestedCompactBlack: AccordionStory = {
  args: {
    variant: "compact-black",
    open: true,
    heading: "h3",
  },
  render: (args) => accordionTemplate(accordionArgsMapper(args, nestedCompactSections(args.variant), badgeChildren)),
};

export const AddonsSections: AccordionStory = {
  render: (args) => accordionTemplate(accordionArgsMapper(args, addonsSections(), badgeChildren)),
};

export const AlignmentSections: AccordionStory = {
  render: (args) => accordionTemplate(accordionArgsMapper(args, alignmentSections(), badgeChildren)),
};

export const RenvooiSections: AccordionStory = {
  args: {
    variant: "compact-black",
  },
  render: (args) => accordionTemplate(accordionArgsMapper(args, renvooiSections(), badgeChildren)),
};

export const AnimatedFormGroupSections: AccordionStory = {
  args: {
    open: true,
  },
  render: (args) => accordionTemplate(accordionArgsMapper(args, animatedFormGroupSections(), badgeChildren)),
};

function renderCmsContent(manageState: (container: HTMLElement) => void) {
  const container = document.createElement("div");
  container.className = "dso-rich-content";

  manageState(container);

  container.innerHTML = cmsContent();

  return container;
}

export const ReceptStateBeherenOpEenHogerNiveau: AccordionStory = {
  name: "Recept: State beheren op een hoger niveau",
  parameters: {
    controls: { disable: true },
  },
  render: () => renderCmsContent(manageAccordionState),
};

export const ReceptEenSectieOpenPerAccordion: AccordionStory = {
  name: "Recept: Eén sectie open per Accordion",
  parameters: {
    controls: { disable: true },
  },
  render: () => renderCmsContent(manageSingleOpenPerAccordion),
};

export const ReceptEenSectieOpenPerContainer: AccordionStory = {
  name: "Recept: Eén sectie open per container",
  parameters: {
    controls: { disable: true },
  },
  render: () => renderCmsContent(manageSingleOpenPerContainer),
};

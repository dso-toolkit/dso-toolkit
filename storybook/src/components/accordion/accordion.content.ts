import { AccordionVariant } from "dso-toolkit";
import { html } from "lit-html";

import { getAnimatedFormContent } from "../../example-pages/Patronen/animated-form.content.js";
import { iconTemplate } from "../icon/icon.template.js";
import { richContentTemplate } from "../rich-content/rich-content.template.js";

import { AccordionSection } from "./accordion.models.js";
import { accordionTemplate } from "./accordion.template.js";

function section1(): AccordionSection {
  return {
    handleTitle: "Is het verplicht om de Vergunningcheck te doen?",
    heading: "h2",
    content: html`<p>
        Nee, de Vergunningcheck is niet verplicht. Het is een hulpmiddel waarmee u kunt zien of u een vergunning nodig
        heeft of melding moet doen.
      </p>
      <p>
        Wel kunt u meteen na de check een aanvraag of melding starten. Een aantal gegevens uit de Vergunningcheck wordt
        dan meegenomen in de aanvraag of melding.
      </p>`,
  };
}

function section2(): AccordionSection {
  return {
    handleTitle: "Voor hoeveel locaties kan ik de Vergunningcheck doen?",
    heading: "h2",
    content: html`<div class="dso-rich-content">
      <h5>Toelichting</h5>
      <p>
        Er is aanvullende informatie nodig om te kunnen bepalen wat u moet doen volgens de regels van de gemeente, het
        waterschap, de provincie en het Rijk. Mogelijk moet u voorafgaand aan uw werkzaamheden een vergunning aanvragen,
        melding doen of informatie geven.
      </p>
      <h5>Voorbereiding</h5>
      <p>
        Neem contact op met de gemeente en het waterschap. Zij helpen u verder. Houd de informatie bij de hand die te
        maken heeft met 'Bouwwerk of deel van een bouwwerk slopen, of asbest verwijderen'.
      </p>
      <h5>Sanerings- en verplaatsingslocatie agrarisch bedrijf</h5>
      <p>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://identifier.overheid.nl/join/id/regdata/pv30/2023/locatiegroep_6b52b6b882854b0d989513c22c96b19f/nld@2023-12-07;1"
          class="ext-io-ref"
          title="Opent andere website in nieuw tabblad"
          ><span>/join/id/regdata/pv30/2023/locatiegroep_6b52b6b882854b0d989513c22c96b19f/nld@2023-12-07;1</span
          >${iconTemplate({ icon: "external-link" })}</a
        >
      </p>
    </div>`,
  };
}

function section3(): AccordionSection {
  return {
    handleTitle: "Hoe lang duurt de Vergunningcheck?",
    heading: "h2",
    content: html`De Vergunningcheck duurt ongeveer vijf minuten per gekozen werkzaamheid. Het is wel belangrijk dat u
    alle benodigde informatie bij de hand heeft.`,
  };
}

function section4(): AccordionSection {
  return {
    handleTitle: "Wat kan ik met de uitkomst van de Vergunningcheck?",
    heading: "h2",
    content: richContentTemplate({
      children: html`
        <ul>
          <li>Locatie 1</li>
          <li>
            Locatie 2
            <div class="dso-info">
              ${richContentTemplate({
                children: html`<p><strong>Let op:</strong> <i>voorbehoud A bij Locatie 2.</i></p>`,
              })}
            </div>
          </li>
          <li>
            Locatie 3
            <ul>
              <li>Locatie 3.1</li>
              <li>Locatie 3.2</li>
            </ul>
          </li>
        </ul>
      `,
    }),
  };
}

function sectionWithHeadings(): AccordionSection {
  return {
    handleTitle: "Inhoudsopgave",
    heading: "h2",
    open: true,
    content: html`<h2>Aanvullende regels</h2>
      <h3>Uit andere besluiten</h3>
      <h4>Uit hoofdregeling omgevingsplan</h4>`,
  };
}

export function basicSections(): AccordionSection[] {
  return [
    section1(),
    section2(),
    {
      ...section3(),
      open: true,
    },
    section4(),
  ];
}

export function segmentationSections(): AccordionSection[] {
  return basicSections().map((section) => ({
    ...section,
    content: html`<div style="padding-inline: 16px">${section.content}</div>`,
  }));
}

export function compactSections(): AccordionSection[] {
  return [...basicSections(), sectionWithHeadings()];
}

export function anchorSections(): AccordionSection[] {
  return [
    {
      ...section1(),
      handleUrl: "#",
    },
    {
      ...section2(),
      handleUrl: "#",
    },
    {
      ...section3(),
      handleUrl: "#",
      open: true,
    },
    {
      ...section4(),
      handleUrl: "#",
    },
  ];
}

export function nestedSections(): AccordionSection[] {
  return [
    section1(),
    {
      ...section2(),
      content: html`${richContentTemplate({ children: html`<p><strong>hallo</strong> dit is content</p>` })}
      ${accordionTemplate({
        sections: [
          {
            handleTitle: "(Genest) Voor hoeveel locaties kan ik de Vergunningcheck doen?",
            heading: "h4",
            content: richContentTemplate({
              children: html` <p><strong>hallo</strong> dit is content</p> `,
            }),
          },
          {
            handleTitle: "(Genest) Hoe lang duurt de Vergunningcheck?",
            heading: "h4",
            open: true,
            content: richContentTemplate({
              children: html`
                De Vergunningcheck duurt ongeveer vijf minuten per gekozen werkzaamheid. Het is wel belangrijk dat u
                alle benodigde informatie bij de hand heeft.
              `,
            }),
          },
        ],
      })}
      ${richContentTemplate({ children: html` <p><strong>hallo</strong> dit is content na de nested section</p> ` })}`,
    },
    section3(),
    section4(),
  ];
}

function nestedCompactAccordion(variant: AccordionVariant | undefined) {
  return accordionTemplate({
    variant,
    sections: [
      {
        handleTitle: "(Genest) Voor hoeveel locaties kan ik de Vergunningcheck doen?",
        heading: "h4",
        content: richContentTemplate({
          children: html`<p><strong>hallo</strong> dit is content</p>`,
        }),
      },
      {
        handleTitle: "(Genest) Hoe lang duurt de Vergunningcheck?",
        heading: "h4",
        content: richContentTemplate({
          children: html`<p><strong>hallo</strong> dit is content</p>`,
        }),
      },
    ],
  });
}

export function nestedCompactSections(variant: AccordionVariant | undefined): AccordionSection[] {
  return [
    {
      handleTitle: "Geneste Accordion als laatste element",
      heading: "h3",
      open: true,
      content: nestedCompactAccordion(variant),
    },
    {
      handleTitle: "Geneste Accordion met rich content erna",
      heading: "h3",
      open: true,
      content: html`${nestedCompactAccordion(variant)}
      ${richContentTemplate({ children: html`<p><strong>hallo</strong> dit is content na de nested section</p>` })}`,
    },
  ];
}

export function addonsSections(): AccordionSection[] {
  return [
    {
      ...section1(),
      icon: "user-outline",
    },
    {
      ...section1(),
      status: "danger",
      icon: "user-outline",
      open: true,
    },
    {
      ...section1(),
      status: "danger",
      statusDescription: "5 van 8 beantwoord",
    },
    {
      ...section1(),
      status: "danger",
      statusDescription: "5 van 8 beantwoord",
    },
    {
      ...section1(),
      attachmentCount: 2,
    },
    {
      ...section1(),
      attachmentCount: 2,
    },
  ];
}

export function alignmentSections(): AccordionSection[] {
  return [
    {
      ...section1(),
      icon: "user-outline",
      open: true,
    },
    {
      ...section2(),
      icon: "user-outline",
    },
    {
      ...section3(),
      icon: "user-outline",
    },
  ];
}

export function renvooiSections(): AccordionSection[] {
  return [
    {
      ...section1(),
    },
    {
      ...section1(),
      wijzigactie: "verwijder",
    },
    {
      ...section1(),
      wijzigactie: "voegtoe",
      open: true,
    },
    {
      ...section1(),
      handleTitle: {
        was: "Voor hoeveel locaties kan ik de Vergunningcheck doen?",
        wordt: "Voor hoeveel locaties mag ik de Vergunningcheck doen?",
      },
    },
    {
      ...section1(),
      handleTitle: [
        {
          was: "Voor hoeveel locaties kan ik de Vergunningcheck doen?",
          wordt: "Voor hoeveel locaties mag ik de Vergunningcheck doen?",
        },
        " - ",
        { toegevoegd: "Zit er een limiet aan Vergunningchecks?" },
      ],
    },
  ];
}

export function activatableSections(): AccordionSection[] {
  return [
    {
      ...section1(),
      activatable: true,
    },
    {
      ...section1(),
      wijzigactie: "verwijder",
      activatable: true,
      active: true,
    },
    {
      ...section1(),
      wijzigactie: "voegtoe",
      open: true,
      activatable: true,
    },
    {
      ...section1(),
      handleTitle: {
        was: "Voor hoeveel locaties kan ik de Vergunningcheck doen?",
        wordt: "Voor hoeveel locaties mag ik de Vergunningcheck doen?",
      },
      activatable: true,
    },
    {
      ...section1(),
      handleTitle: [
        {
          was: "Voor hoeveel locaties kan ik de Vergunningcheck doen?",
          wordt: "Voor hoeveel locaties mag ik de Vergunningcheck doen?",
        },
        " - ",
        { toegevoegd: "Zit er een limiet aan Vergunningchecks?" },
      ],
      activatable: true,
    },
  ];
}

export function animatedFormGroupSections(): AccordionSection[] {
  const content = getAnimatedFormContent();

  return [
    section1(),
    {
      handleTitle: "Wie zijn er bij dit project betrokken?",
      heading: "h2",
      content,
    },
    section3(),
    section4(),
  ];
}

export function cmsContent(): string {
  return `
    <h2>Vergunningcheck</h2>
    <p>Met de Vergunningcheck ziet u of u een vergunning nodig heeft of een melding moet doen.</p>
    <dso-accordion>
      <dso-accordion-section handle-title="Is de Vergunningcheck verplicht?" heading="h3">
        <p>Nee, de Vergunningcheck is niet verplicht.</p>
      </dso-accordion-section>
      <dso-accordion-section handle-title="Wat heb ik nodig?" heading="h3">
        <p>Dat hangt af van wat u gaat doen.</p>
        <dso-accordion>
          <dso-accordion-section handle-title="Voor een dakkapel" heading="h4">
            <p>De maten van de dakkapel en de plek op het dak.</p>
          </dso-accordion-section>
          <dso-accordion-section handle-title="Voor een schutting" heading="h4">
            <p>De hoogte van de schutting en de plek op het perceel.</p>
          </dso-accordion-section>
        </dso-accordion>
      </dso-accordion-section>
    </dso-accordion>
    <p>Na de check kunt u meteen een aanvraag of melding starten.</p>
    <dso-accordion>
      <dso-accordion-section handle-title="Hoe lang duurt een aanvraag?" heading="h3" open>
        <p>U krijgt meestal binnen acht weken antwoord.</p>
      </dso-accordion-section>
    </dso-accordion>
  `;
}

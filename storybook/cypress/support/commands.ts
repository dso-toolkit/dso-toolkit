// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

/// <reference types="cypress" />

import * as axe from "axe-core";
import { Options } from "cypress-axe";

import { cypressStyling } from "./cypress-styling";

export {};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace -- De namespace wordt opgelegd vanuit Cypress
  namespace Cypress {
    interface Chainable {
      /**
       * Checks if element is within the viewport. Useful for scrollIntoView testing.
       * Remeasures the element's position on each retry until the assertions pass or Cypress times out,
       * allowing scrolling and layout to settle in CI.
       */
      isWithinViewport(): Chainable<JQuery<HTMLElement>>;

      /**
       * Executes cypress-axe checkA11y only after hydrated web-components exist in the Dom
       */
      dsoCheckA11y(context?: string, options?: Options): Chainable<void>;
    }
  }
}

Cypress.Commands.add("isWithinViewport", { prevSubject: "element" }, (subject) => {
  const windowInnerWidth = Cypress.config(`viewportWidth`);
  const windowInnerHeight = Cypress.config(`viewportHeight`);

  return cy.wrap(subject, { log: false }).should(([element]) => {
    const { top, right, bottom, left } = element.getBoundingClientRect();
    expect(top, "top").to.be.within(0, windowInnerHeight);
    expect(right, "right").to.be.within(0, windowInnerWidth);
    expect(bottom, "bottom").to.be.within(0, windowInnerHeight);
    expect(left, "left").to.be.within(0, windowInnerWidth);
  });
});

// Automatically apply styles after visiting a new page
Cypress.Commands.overwrite("visit", (originalFn, url, options) => {
  // @ts-expect-error -- https://github.com/cypress-io/cypress/issues/19564
  return originalFn(url, options).then(() => {
    cypressStyling();
  });
});

/**
 * violationCallback function to show details on accessibility violations
 */
function terminalLog(violations: axe.Result[]) {
  cy.task(
    "error",
    `${violations.length} accessibility violation${
      violations.length === 1 ? "" : "s"
    } ${violations.length === 1 ? "was" : "were"} detected`,
  );
  // pluck specific keys to keep the table readable
  const violationData = violations.map(({ id, impact, description, nodes }) => ({
    id,
    impact,
    description,
    nodes: nodes.length,
  }));

  cy.task("table", violationData);
}

Cypress.Commands.add("dsoCheckA11y", (context, options) => {
  // https://stackoverflow.com/questions/79530199/testing-storybook-with-cypress-gets-axe-is-already-running-error
  return cy.window().then(async (win) => {
    if (!win.axe) {
      throw new Error("Axe is not loaded");
    }

    while ("_running" in win.axe && win.axe._running) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }

    return cy.get(context).should("exist", { log: false }).checkA11y(context, options, terminalLog);
  });
});

import { WaitForAccordion } from "./wait-for-accordion";
import { WaitForComponent } from "./wait-for-component.interface";
import { WaitForHeader } from "./wait-for-header";
import { WaitForOnboardingTip } from "./wait-for-onboarding-tip";
import { WaitForTable } from "./wait-for-table";

const waitableComponents: WaitForComponent<HTMLElement>[] = [
  new WaitForAccordion(),
  new WaitForHeader(),
  new WaitForOnboardingTip(),
  new WaitForTable(),
];

export function waitForComponents() {
  cy.get("body")
    .should("have.class", "sb-show-main")
    .get("#root-inner")
    .should("exist")
    .and("be.visible")
    .document()
    .then((doc) => {
      const dsoComponents = Array.from(doc.querySelectorAll("*")).filter((el) => el.tagName.startsWith("DSO-"));

      if (dsoComponents.length > 0) {
        cy.log(prettyPrintResults(dsoComponents));
        cy.get("*")
          .filter((_, el) => el.tagName.startsWith("DSO-"))
          .should("have.class", "hydrated")
          .then(($components) => {
            $components.each((_, el) => {
              waitableComponents.find((c) => c.is(el))?.wait(el);
            });
          });
      }
    });

  // Wacht tot alle eindige CSS transitions/animaties (ook in shadow roots) klaar zijn. Een full-page
  // screenshot meet de paginahoogte vooraf; als de pagina tijdens het scrollen nog van hoogte verandert,
  // verschuift het laatste blok en ontstaat er een diff.
  cy.document().should((doc) => {
    expect(runningAnimations(doc), "running CSS transitions/animations").to.deep.equal([]);
  });
}

/**
 * Wacht tot alle (async ge-preloade) webfonts geladen zijn, zodat image snapshots niet
 * afhangen van het moment waarop een font binnenkomt.
 */
export function waitForFonts() {
  cy.document().then((doc) => doc.fonts.ready);
  cy.document().its("fonts.status").should("equal", "loaded");
}

function runningAnimations(root: Document | ShadowRoot): string[] {
  const finiteRunning = root
    .getAnimations()
    .filter((a) => a.playState === "running" && Number.isFinite(a.effect?.getComputedTiming().endTime))
    .map((a) =>
      a instanceof CSSTransition ? a.transitionProperty : a instanceof CSSAnimation ? a.animationName : a.id,
    );

  const shadowRoots = Array.from(root.querySelectorAll("*"))
    .map((el) => el.shadowRoot)
    .filter((shadowRoot): shadowRoot is ShadowRoot => !!shadowRoot);

  return finiteRunning.concat(...shadowRoots.map(runningAnimations));
}

function prettyPrintResults(dsoComponents: Element[]) {
  const results = dsoComponents.reduce<Record<string, number>>((acc, element) => {
    const tagName = element.tagName.toLowerCase();
    acc[tagName] = (acc[tagName] || 0) + 1;

    return acc;
  }, {});

  return `DSO components found: ${JSON.stringify(results)}`;
}

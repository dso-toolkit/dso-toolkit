import { AccordionInternalState } from "./accordion.interfaces";

const states = new WeakMap<HTMLDsoAccordionElement, AccordionInternalState>();

export function setAccordionState(accordion: HTMLDsoAccordionElement, state: AccordionInternalState): void {
  states.set(accordion, state);
}

/**
 * Returns the state of an Accordion synchronously. A `@Method()` on Accordion can't be used for this: with the lazy
 * loader, Stencil resolves it after all sections have loaded, so Accordion and Accordion Section would wait on each other.
 */
export function getAccordionState(accordion: HTMLDsoAccordionElement): AccordionInternalState | undefined {
  return states.get(accordion);
}

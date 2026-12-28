export function manageSingleOpenPerAccordion(container: HTMLElement) {
  const eventSource: Pick<HTMLDsoAccordionSectionElement, "addEventListener"> = container;

  eventSource.addEventListener(
    "dsoToggleClick",
    (e) => {
      if (e.detail.open) {
        // Alleen de secties die direct in dezelfde Accordion staan. Een geneste Accordion telt dus apart.
        e.target
          .closest("dso-accordion")
          ?.querySelectorAll<HTMLDsoAccordionSectionElement>(":scope > dso-accordion-section")
          .forEach((section) => {
            section.open = false;
          });
      }

      e.target.open = e.detail.open;
    },
    { capture: true },
  );
}

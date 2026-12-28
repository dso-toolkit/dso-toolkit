export function manageSingleOpenPerContainer(container: HTMLElement) {
  const eventSource: Pick<HTMLDsoAccordionSectionElement, "addEventListener"> = container;

  eventSource.addEventListener(
    "dsoToggleClick",
    (e) => {
      if (e.detail.open) {
        container.querySelectorAll("dso-accordion-section").forEach((section) => {
          // Een sectie waar de geopende sectie in zit, blijft open.
          if (!section.contains(e.target)) {
            section.open = false;
          }
        });
      }

      e.target.open = e.detail.open;
    },
    { capture: true },
  );
}

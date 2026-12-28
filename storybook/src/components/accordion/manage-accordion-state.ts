export function manageAccordionState(container: HTMLElement) {
  const eventSource: Pick<HTMLDsoAccordionSectionElement, "addEventListener"> = container;

  eventSource.addEventListener(
    "dsoToggleClick",
    (e) => {
      e.target.open = e.detail.open;
    },
    { capture: true },
  );
}

/**
 * Determines whether an event originated inside one or more of the given elements,
 * based on `event.composedPath()`. `null` and `undefined` elements are skipped.
 */
export function isEventInside(elements: Element | (Element | null | undefined)[], event: Event): boolean {
  const path = event.composedPath();
  const candidates = Array.isArray(elements) ? elements : [elements];

  return candidates.some((element) => !!element && path.includes(element));
}

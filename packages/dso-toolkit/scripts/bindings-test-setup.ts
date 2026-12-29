// jsdom mist deze browser-API's, en componenten gebruiken ze bij het laden of het eerste renderen.

class ResizeObserverStub {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

function stub(target: object, name: string, value: unknown): void {
  if (!(name in target)) {
    Object.defineProperty(target, name, { configurable: true, writable: true, value });
  }
}

stub(globalThis, "ResizeObserver", ResizeObserverStub);
stub(window, "matchMedia", (media: string) =>
  Object.assign(new EventTarget(), { matches: false, media, addListener() {}, removeListener() {} }),
);
stub(HTMLDialogElement.prototype, "showModal", () => {});
stub(HTMLDialogElement.prototype, "close", () => {});
stub(HTMLElement.prototype, "showPopover", () => {});
stub(HTMLElement.prototype, "hidePopover", () => {});

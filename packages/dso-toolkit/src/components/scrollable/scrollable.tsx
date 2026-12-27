import { Component, Element, Event, EventEmitter, Method, Prop, State, h } from "@stencil/core";
import { clsx } from "clsx";

import { ScrollableScrollEndEvent, ScrollableScrollPosition } from "./scrollable.interfaces";

// Accumulate resized targets in a Set and flush once per animation frame.
const pendingTargets = new Set<HTMLDsoScrollableElement>();
let flushRafId: number | null = null;

function flushPendingTargets() {
  flushRafId = null;
  pendingTargets.forEach((el) => el._setScrollState());
  pendingTargets.clear();
}

const resizeObserver = new ResizeObserver((entries) => {
  entries.forEach((entry) => {
    const el = getScrollableComponentFromResizeObserverEntry(entry);
    if (el) {
      pendingTargets.add(el);
    }
  });

  // RAF throttling, to prevent multiple calls to flushPendingTargets within the same frame
  if (flushRafId === null) {
    flushRafId = requestAnimationFrame(flushPendingTargets);
  }
});

function getScrollableComponentFromResizeObserverEntry({
  target,
}: ResizeObserverEntry): HTMLDsoScrollableElement | undefined {
  if (target.parentNode instanceof ShadowRoot && isDsoScrollableComponent(target.parentNode.host)) {
    return target.parentNode.host;
  }

  if (target.parentElement && isDsoScrollableComponent(target.parentElement)) {
    return target.parentElement;
  }

  return undefined;
}

function isDsoScrollableComponent(element: Element): element is HTMLDsoScrollableElement {
  return element.tagName === "DSO-SCROLLABLE";
}

/**
 * @slot - Content to be made scrollable inside the container.
 */
@Component({
  tag: "dso-scrollable",
  styleUrl: "scrollable.scss",
  shadow: true,
})
export class Scrollable {
  // One MutationObserver per instance because of https://github.com/whatwg/dom/issues/126
  private mutationObserver = new MutationObserver((entries) =>
    entries.forEach(({ target }) => {
      const element = target.parentElement?.closest("dso-scrollable");
      if (element !== this.host) {
        return;
      }

      this._setScrollState();
    }),
  );

  private scrollContainerDiv?: HTMLDivElement;

  private shadowContainerDiv?: HTMLDivElement;

  @Element()
  host!: HTMLDsoScrollableElement;

  /** @internal Prevent the dso-scroll-container from receiving focus */
  @Prop()
  _preventFocus: boolean = false;

  /**
   * Event emitted when the scrollbar has reached top or bottom.
   */
  @Event({ bubbles: false })
  dsoScrollEnd!: EventEmitter<ScrollableScrollEndEvent>;

  @State()
  scrollPosition: ScrollableScrollPosition = "noScroll";

  /**
   * @internal
   */
  @Method()
  async _setScrollState() {
    if (!this.host.isConnected) {
      return;
    }

    const scrollPosition = this.getScrollPosition();
    if (this.scrollPosition !== scrollPosition) {
      this.scrollPosition = scrollPosition;

      if (this.scrollPosition === "top" || this.scrollPosition === "bottom") {
        this.dsoScrollEnd.emit({ scrollEnd: this.scrollPosition });
      }
    }
  }

  private get slottedElements() {
    return Array.from(this.host.children);
  }

  private getScrollPosition(): ScrollableScrollPosition {
    if (!this.scrollContainerDiv) {
      return "noScroll";
    }

    const { scrollHeight, clientHeight, scrollTop } = this.scrollContainerDiv;

    // At certain browser zoom levels (e.g. 25-50%), scrollHeight and clientHeight are
    // rounded independently, causing a false overflow of up to ~8px. Returning "noScroll"
    // keeps overflow-y: hidden (via CSS) which prevents the scrollbar from appearing.
    if (scrollHeight - clientHeight < 8) {
      return "noScroll";
    }

    if (scrollTop === 0) {
      return "top";
    }

    if (scrollHeight - scrollTop - clientHeight < 1) {
      return "bottom";
    }

    if (scrollTop > 0) {
      return "middle";
    }

    return "noScroll";
  }

  componentDidLoad(): void {
    this.mutationObserver.observe(this.host, {
      characterData: true,
      attributes: false,
      childList: false,
      subtree: true,
    });

    if (this.shadowContainerDiv instanceof HTMLDivElement) {
      resizeObserver.observe(this.shadowContainerDiv);
    }

    this.slottedElements.forEach((element) => resizeObserver.observe(element));
  }

  disconnectedCallback(): void {
    if (this.shadowContainerDiv instanceof HTMLDivElement) {
      resizeObserver.unobserve(this.shadowContainerDiv);
    }

    this.mutationObserver.disconnect();

    this.slottedElements.forEach((element) => resizeObserver.unobserve(element));
  }

  render() {
    return (
      <div ref={(el) => (this.shadowContainerDiv = el)} class="dso-shadow-container">
        <div
          ref={(el) => (this.scrollContainerDiv = el)}
          class={clsx("dso-scroll-container", {
            [`dso-scroll-${this.scrollPosition}`]: this.scrollPosition !== "noScroll",
          })}
          onScroll={() => this._setScrollState()}
          tabIndex={this._preventFocus ? -1 : undefined}
        >
          <slot></slot>
        </div>
      </div>
    );
  }
}

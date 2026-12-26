import { autoUpdate, computePosition, flip, offset, size } from "@floating-ui/dom";
import {
  Component,
  ComponentInterface,
  Element,
  Host,
  Listen,
  Method,
  Prop,
  State,
  forceUpdate,
  h,
} from "@stencil/core";
import { createStore } from "@stencil/store";
import { v4 as uuidv4 } from "uuid";

import { isEventInside } from "../../utils/is-event-inside";

import {
  DropdownMenuInternalState,
  DropdownMenuItemClickEvent,
  DropdownMenuTabbable,
  DropdownMenuVariant,
} from "./dropdown-menu.interfaces";

/**
 * @slot - Menu items and content displayed inside the dropdown menu options list.
 */
@Component({
  tag: "dso-dropdown-menu",
  styleUrl: "dropdown-menu.scss",
  shadow: true,
})
export class DropdownMenu implements ComponentInterface {
  private readonly dropdownMenuState: DropdownMenuInternalState;

  @Element()
  host!: HTMLDsoDropdownMenuElement;

  constructor() {
    const { state } = createStore<DropdownMenuInternalState>({
      checkable: false,
    });

    this.dropdownMenuState = state;
  }

  private button?: HTMLButtonElement;

  /**
   * Whether the menu items are checkable.
   */
  @Prop({ reflect: true })
  get checkable(): boolean {
    return this.dropdownMenuState.checkable;
  }
  set checkable(value: boolean) {
    this.dropdownMenuState.checkable = value || false;

    forceUpdate(this.host);
  }

  /**
   * The label of the Dropdown Menu Button
   */
  @Prop({ reflect: true })
  label: string | undefined;

  /**
   * The variant of the Button to toggle the menu
   */
  @Prop({ reflect: true })
  variant: DropdownMenuVariant = "secondary";

  @State()
  open = false;

  @Listen("dsoClick", { capture: true })
  dsoClickHandler(event: CustomEvent<DropdownMenuItemClickEvent>) {
    if (this.open && event.target instanceof HTMLElement) {
      this.toggleOptions(false);
    }
  }

  @Listen("pointerdown", { target: "document", capture: true })
  onDocumentPointerDown(event: PointerEvent) {
    this.pointerDownOutside = this.open && !isEventInside(this.host, event);
  }

  @Listen("pointercancel", { target: "document", capture: true })
  onDocumentPointerCancel() {
    this.pointerDownOutside = false;
  }

  @Listen("pointerup", { target: "document", capture: true })
  onDocumentPointerUp() {
    if (this.open && this.pointerDownOutside) {
      this.toggleOptions(false);
    }

    this.pointerDownOutside = false;
  }

  @Listen("blur", { target: "window" })
  onWindowBlur() {
    if (this.open) {
      this.toggleOptions(false);
    }
  }

  @Listen("keydown", { target: "document" })
  onDocumentKeyDown(event: KeyboardEvent) {
    if (this.open && event.key === "Escape" && !event.defaultPrevented) {
      event.preventDefault();
      this.escape();
    }
  }

  /**
   * @internal
   */
  @Method()
  async _getState(): Promise<DropdownMenuInternalState> {
    return this.dropdownMenuState;
  }

  private cleanUp: ReturnType<typeof autoUpdate> | undefined;
  private popoverElement: HTMLDivElement | undefined;
  private popoverFrameId?: number;
  private pendingPopoverConstraints?: { availableWidth: number; availableHeight: number };
  private pointerDownOutside = false;

  private dropdownMenuTabbables(withButton: boolean): DropdownMenuTabbable[] {
    const menuItems = this.host.isConnected
      ? Array.from(
          this.host.querySelectorAll<HTMLDsoDropdownMenuItemElement>(
            ":scope > dso-dropdown-menu-group > dso-dropdown-menu-item",
          ),
        )
      : [];

    return withButton ? [this.host, ...menuItems] : menuItems;
  }

  componentDidRender() {
    // Only position the popover while it is open. autoUpdate runs on its own ResizeObserver;
    // keeping it active on a closed (hidden) popover computes bogus constraints that force a
    // same-frame correction on the next open.
    if (this.open && this.button && this.popoverElement && !this.cleanUp) {
      const element = this.popoverElement;
      const referenceElement = this.button;
      let initialUpdate = true;

      const applyPopoverStyles = (x: number, y: number) => {
        if (!element.isConnected) {
          return;
        }

        if (this.pendingPopoverConstraints) {
          const scrollElement = element.querySelector<HTMLElement>("dso-scrollable") ?? element;

          Object.assign(scrollElement.style, {
            maxHeight: `${this.pendingPopoverConstraints.availableHeight}px`,
            maxInlineSize: `${this.pendingPopoverConstraints.availableWidth}px`,
          });
        }

        Object.assign(element.style, {
          left: `${x}px`,
          top: `${y}px`,
        });
      };

      const autoUpdateCleanUp = autoUpdate(referenceElement, element, () => {
        computePosition(referenceElement, element, {
          strategy: "fixed",
          middleware: [
            offset(2),
            flip({
              padding: 2,
            }),
            size({
              apply: ({ availableHeight, availableWidth }) => {
                // No direct DOM writes here: this callback runs inside the autoUpdate
                // ResizeObserver cycle and would trigger "ResizeObserver loop completed
                // with undelivered notifications". The constraints are applied together
                // with the position, see applyPopoverStyles.
                this.pendingPopoverConstraints = { availableWidth, availableHeight };
              },
            }),
          ],
          placement: "bottom-start",
        }).then(({ x, y }) => {
          if (initialUpdate) {
            // The first update runs outside the ResizeObserver cycle and is applied
            // directly so the popover does not show up unpositioned.
            initialUpdate = false;
            applyPopoverStyles(x, y);

            return;
          }

          // Defer DOM writes until the next frame so ResizeObserver notifications can
          // settle before the popover mutates its own layout again.
          if (this.popoverFrameId !== undefined) {
            cancelAnimationFrame(this.popoverFrameId);
          }

          this.popoverFrameId = requestAnimationFrame(() => {
            this.popoverFrameId = undefined;
            applyPopoverStyles(x, y);
          });
        });
      });

      this.cleanUp = () => {
        if (this.popoverFrameId !== undefined) {
          cancelAnimationFrame(this.popoverFrameId);
          this.popoverFrameId = undefined;
        }

        autoUpdateCleanUp();
      };
    }
  }

  private toggleOptions(force?: boolean) {
    this.open = force ?? !this.open;

    if (this.popoverElement?.isConnected) {
      this.popoverElement.togglePopover(this.open);
    }

    if (this.open) {
      requestAnimationFrame(() => this.moveFocusTo(this.firstItem(false)));
    }

    if (!this.open && this.cleanUp) {
      this.cleanUp();
      this.cleanUp = undefined;
    }
  }

  disconnectedCallback() {
    this.toggleOptions(false);
  }

  private focusOutListener = (event: FocusEvent) => {
    if (this.open && event.relatedTarget !== null && !this.isInsideDropdownMenu(event.relatedTarget)) {
      this.toggleOptions(false);
    }
  };

  private isInsideDropdownMenu(element: EventTarget): boolean {
    return element instanceof Node && (this.host.contains(element) || !!this.host.shadowRoot?.contains(element));
  }

  private get lastItem() {
    return this.dropdownMenuTabbables(true).at(-1);
  }

  private firstItem(withButton: boolean) {
    return this.dropdownMenuTabbables(withButton)[0];
  }

  private moveFocusToPrevious(focussedElement: HTMLElement, withButton = true) {
    const tabbables = this.dropdownMenuTabbables(withButton);
    const index = tabbables.findIndex((element) => element === focussedElement);
    const next = this.dropdownMenuTabbables(withButton)[index - 1] ?? this.lastItem;

    this.moveFocusTo(next);
  }

  private moveFocusToNext(focussedElement: HTMLElement, withButton = true) {
    const tabbables = this.dropdownMenuTabbables(withButton);
    const index = tabbables.findIndex((element) => element === focussedElement);
    const next = this.dropdownMenuTabbables(withButton)[index + 1] ?? this.firstItem(withButton);

    this.moveFocusTo(next);
  }

  private moveFocusTo(element: HTMLDsoDropdownMenuElement | HTMLDsoDropdownMenuItemElement | undefined) {
    if (!element) {
      return;
    }

    if (element === this.host && this.button) {
      this.button.focus();

      return;
    }

    if ("_dsoFocus" in element) {
      element._dsoFocus();
    }
  }

  private keyDownHandler = (event: KeyboardEvent) => {
    if (!(event.target instanceof HTMLElement)) {
      return;
    }

    if (event.defaultPrevented || !this.open) {
      return;
    }

    switch (event.key) {
      case "Tab":
        if (event.shiftKey) {
          this.moveFocusToPrevious(event.target);
        } else {
          this.moveFocusToNext(event.target);
        }
        break;
      case "ArrowDown":
        this.moveFocusToNext(event.target, false);
        break;
      case "ArrowUp":
        this.moveFocusToPrevious(event.target, false);
        break;
      case "Escape":
        this.escape();
        break;
      default:
        return;
    }

    event.preventDefault();
  };

  private escape = () => {
    this.button?.focus();
    this.toggleOptions(false);
  };

  render() {
    const buttonId = uuidv4();

    return (
      <Host onFocusout={this.focusOutListener} onKeyDown={this.keyDownHandler}>
        {this.label && (
          <button
            id={buttonId}
            class={`dso-${this.variant}`}
            type="button"
            onClick={() => this.toggleOptions()}
            aria-expanded={this.open.toString()}
            aria-haspopup="menu"
            ref={(element) => (this.button = element)}
          >
            {this.label}
            <dso-icon icon={this.open ? "chevron-up" : "chevron-down"} />
          </button>
        )}
        <div
          popover="manual"
          class="dso-dropdown-options"
          aria-labelledby={buttonId}
          role="menu"
          ref={(element) => (this.popoverElement = element)}
        >
          <dso-scrollable>
            <slot />
          </dso-scrollable>
        </div>
      </Host>
    );
  }
}

import { Component, ComponentInterface, Element, Host, Listen, Prop, State, h } from "@stencil/core";
import { clsx } from "clsx";

import { ToggletipController } from "../../functional-components/tooltip/toggletip.controller";
import { TooltipController } from "../../functional-components/tooltip/tooltip.controller";
import { Tooltip } from "../../functional-components/tooltip/tooltip.functional-component";
import { TooltipPlacement } from "../../functional-components/tooltip/tooltip.interfaces";
import { isEventInside } from "../../utils/is-event-inside";

import { BadgeStatus } from "./badge.interfaces";

/**
 * @slot - The message inside the badge.
 * @slot toggletip - An optional slot to place `Rich Content` in. When present the badge will be interactive (a
 * button) and toggles a Tooltip with information.
 */
@Component({
  tag: "dso-badge",
  styleUrl: "badge.scss",
  shadow: true,
})
export class Badge implements ComponentInterface {
  private buttonElRef?: HTMLButtonElement;
  private tooltipElRef?: HTMLDivElement;
  private tooltipArrowElRef?: HTMLSpanElement;
  private toggletipElRef?: HTMLDivElement;
  private toggletipArrowElRef?: HTMLSpanElement;
  private mutationObserver?: MutationObserver;
  private restrictContentElement?: HTMLElement;
  private pointerDownInside = false;

  private tooltipController = new TooltipController({
    getReferenceElement: () => this.buttonElRef,
    getTipElement: () => this.tooltipElRef,
    getTipArrowElement: () => this.tooltipArrowElRef,
    getPlacement: () => "top",
    showDelay: 500,
  });

  private toggletipController = new ToggletipController({
    getReferenceElement: () => this.buttonElRef,
    getTipElement: () => this.toggletipElRef,
    getTipArrowElement: () => this.toggletipArrowElRef,
    getRestrictContentElement: () => this.restrictContentElement,
    getPlacement: () => this.toggletipPlacement,
  });

  @Element()
  host!: HTMLDsoBadgeElement;

  /**
   * The status of the Badge.
   */
  @Prop({ reflect: true })
  status?: BadgeStatus;

  /**
   * The label of the interactive Badge with Toggletip. It is shown in the Tooltip and added to the accessible name,
   * after the visible text of the Badge.
   */
  @Prop({ reflect: true })
  label?: string;

  /**
   * The placement of the toggletip on click of the interactive Badge with Toggletip.
   */
  @Prop({ reflect: true })
  toggletipPlacement: TooltipPlacement = "top";

  @State()
  toggletipActive = false;

  @State()
  hasToggletip = false;

  private handleToggle() {
    this.tooltipController.notifyClick();
    this.toggletipActive = !this.toggletipActive;
    this.handleHideTooltip();
  }

  private handleShowTooltip = () => {
    this.tooltipController.show();
  };

  private handleHideTooltip = () => {
    this.tooltipController.hide();
  };

  @Listen("keydown", { target: "document" })
  onDocumentKeyDown(event: KeyboardEvent) {
    if (this.toggletipActive && event.key === "Escape") {
      this.toggletipActive = false;
    }
  }

  @Listen("focusin", { target: "document", capture: true })
  onDocumentFocusIn(event: FocusEvent) {
    if (this.toggletipActive && !this.pointerDownInside && !isEventInside(this.host, event)) {
      this.toggletipActive = false;
    }
  }

  private focusOutListener = (event: FocusEvent) => {
    const nextTarget = event.relatedTarget;

    if (
      this.toggletipActive &&
      !this.pointerDownInside &&
      nextTarget instanceof Node &&
      !this.host.contains(nextTarget) &&
      !this.host.shadowRoot?.contains(nextTarget)
    ) {
      this.toggletipActive = false;
    }
  };

  // Bij touch kan Chromium na pointerup nog mousedown afvuren vóór de focuswisseling.
  // Daarom bewaken we ook de periode tussen mousedown en mouseup.
  @Listen("pointerdown", { target: "document", capture: true })
  @Listen("mousedown", { target: "document", capture: true })
  onDocumentPointerDown(event: MouseEvent) {
    this.pointerDownInside = this.toggletipActive && isEventInside(this.host, event);

    if (this.toggletipActive && !this.pointerDownInside) {
      this.toggletipActive = false;
    }
  }

  @Listen("pointerup", { target: "document", capture: true })
  @Listen("mouseup", { target: "document", capture: true })
  @Listen("pointercancel", { target: "document", capture: true })
  onDocumentPointerEnd() {
    this.pointerDownInside = false;
  }

  componentDidRender() {
    if (!this.hasToggletip) {
      this.tooltipController.hide();
      this.toggletipController.dispose();

      return;
    }

    this.toggletipController.update(this.toggletipActive);
  }

  connectedCallback(): void {
    this.mutationObserver = new MutationObserver(() => {
      this.hasToggletip = !!this.host.querySelector("[slot='toggletip']");
    });

    this.mutationObserver.observe(this.host, {
      childList: true,
      attributes: true,
    });
  }

  disconnectedCallback() {
    this.toggletipController.dispose();
    this.tooltipController.dispose();

    this.mutationObserver?.disconnect();

    delete this.mutationObserver;
  }

  render() {
    return (
      (this.hasToggletip && (
        <Host onFocusout={this.focusOutListener}>
          <button
            ref={(el) => (this.buttonElRef = el)}
            type="button"
            class="toggletip-button"
            onMouseEnter={this.handleShowTooltip}
            onMouseLeave={this.handleHideTooltip}
            onFocus={this.handleShowTooltip}
            onBlur={this.handleHideTooltip}
            onClick={() => this.handleToggle()}
          >
            <span
              class={clsx(
                "dso-badge",
                "interactive",
                { [`badge-${this.status}`]: this.status },
                { toggled: this.toggletipActive },
              )}
            >
              <slot></slot>
            </span>
            {this.label && [" ", <span class="sr-only">{this.label}</span>]}
          </button>
          <Tooltip
            tipElementRef={(element) => (this.tooltipElRef = element)}
            tipArrowElementRef={(element) => (this.tooltipArrowElRef = element)}
          >
            {this.label}
          </Tooltip>
          <Tooltip
            tipElementRef={(element) => (this.toggletipElRef = element)}
            tipArrowElementRef={(element) => (this.toggletipArrowElRef = element)}
          >
            <dso-scrollable ref={(element) => (this.restrictContentElement = element)}>
              <slot name="toggletip" />
            </dso-scrollable>
          </Tooltip>
        </Host>
      )) ||
      (!this.hasToggletip && (
        <span class={clsx("dso-badge", { [`badge-${this.status}`]: this.status })}>
          <slot></slot>
        </span>
      ))
    );
  }
}

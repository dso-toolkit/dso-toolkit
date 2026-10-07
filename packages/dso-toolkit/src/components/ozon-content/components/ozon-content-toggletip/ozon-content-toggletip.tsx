import { Component, ComponentInterface, Element, Fragment, Listen, Prop, State, h } from "@stencil/core";

import { ToggletipController } from "../../../../functional-components/tooltip/toggletip.controller";
import { Tooltip } from "../../../../functional-components/tooltip/tooltip.functional-component";
import { isEventInside } from "../../../../utils/is-event-inside";
import { IconAlias } from "../../../icon/icon.interfaces";

/**
 * Private component, do not use.
 *
 * @slot - A slot to place the main content inside the toggletip overlay.
 * @slot label - A slot to place the trigger label text of the toggletip.
 */
@Component({
  tag: "dso-ozon-content-toggletip",
  styleUrl: "./ozon-content-toggletip.scss",
  shadow: true,
})
export class OzonContentToggletip implements ComponentInterface {
  private container: HTMLSpanElement | undefined;
  private tooltipElRef: HTMLDivElement | undefined;
  private tooltipArrowElRef: HTMLSpanElement | undefined;
  private restrictContentElement: HTMLElement | undefined;

  private toggletipController = new ToggletipController({
    getReferenceElement: () => this.container,
    getTipElement: () => this.tooltipElRef,
    getTipArrowElement: () => this.tooltipArrowElRef,
    getRestrictContentElement: () => this.restrictContentElement,
    getPlacement: () => "top",
  });

  @Element()
  host!: HTMLDsoOzonContentToggletipElement;

  /**
   * The alias of the icon in the button.
   */
  @Prop({ reflect: true })
  icon?: IconAlias;

  @State()
  active = false;

  @Listen("click", { target: "window" })
  handleWindowClick(event: MouseEvent) {
    if (!this.active) return;

    if (!isEventInside([this.host, this.tooltipElRef], event)) {
      this.toggle();
      return;
    }

    if (isEventInside([this.tooltipElRef], event) && this.isEventOnButton(event)) {
      this.toggle();
    }
  }

  private isEventOnButton(event: Event): boolean {
    return event.composedPath().some((target) => target instanceof HTMLElement && target.tagName === "BUTTON");
  }

  private toggle = () => {
    this.active = !this.active;
  };

  private keyDownHandler = (event: KeyboardEvent) => {
    switch (event.key) {
      case "Escape":
        this.active = false;
        return;
      case " ":
      case "Enter":
        this.toggle();
        return;
      default:
        return;
    }
  };

  componentDidRender() {
    this.toggletipController.update(this.active);
  }

  disconnectedCallback() {
    this.toggletipController.dispose();
  }

  render() {
    return (
      <Fragment>
        <span
          aria-describedby={this.active ? "toggletip-tooltip" : undefined}
          aria-expanded={this.active.toString()}
          class="toggletip-button"
          role="button"
          tabIndex={0}
          onClick={this.toggle}
          onKeyDown={this.keyDownHandler}
          ref={(element) => (this.container = element)}
        >
          {this.icon && (
            <Fragment>
              <span class="toggletip-label">
                <slot name="label" />
              </span>
              {/* Word joiner: prevents a line break between label text and icon */}
              {"\u2060"}
              <dso-icon icon={this.icon} />
            </Fragment>
          )}
          {!this.icon && <slot name="label" />}
        </span>
        <Tooltip
          id="toggletip-tooltip"
          tipElementRef={(element) => (this.tooltipElRef = element)}
          tipArrowElementRef={(element) => (this.tooltipArrowElRef = element)}
        >
          <dso-scrollable
            ref={(element) => (this.restrictContentElement = element)}
            id="toggletip-content"
            aria-live="polite"
          >
            <slot />
          </dso-scrollable>
        </Tooltip>
      </Fragment>
    );
  }
}

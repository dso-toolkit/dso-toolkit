import {
  Component,
  ComponentInterface,
  Element,
  Event,
  EventEmitter,
  Host,
  Listen,
  Method,
  Prop,
  State,
  h,
} from "@stencil/core";

import { ToggletipController } from "../../functional-components/tooltip/toggletip.controller";
import { Tooltip } from "../../functional-components/tooltip/tooltip.functional-component";
import { TooltipPlacement } from "../../functional-components/tooltip/tooltip.interfaces";
import { isEventInside } from "../../utils/is-event-inside";

import { InfoButtonToggleEvent } from "./info-button.interfaces";

/**
 * @slot toggletip - A slot for content displayed inside the info button toggletip.
 */
@Component({
  tag: "dso-info-button",
  shadow: true,
  styleUrl: "info-button.scss",
})
export class InfoButton implements ComponentInterface {
  private button?: HTMLDsoIconButtonElement;
  private toggletipElRef?: HTMLDivElement;
  private toggletipArrowElRef?: HTMLSpanElement;
  private mutationObserver?: MutationObserver;
  private restrictContentElement?: HTMLElement;

  private toggletipController = new ToggletipController({
    getReferenceElement: () => this.button,
    getTipElement: () => this.toggletipElRef,
    getTipArrowElement: () => this.toggletipArrowElRef,
    getRestrictContentElement: () => this.restrictContentElement,
    getPlacement: () => this.toggletipPlacement,
  });

  @Element()
  host!: HTMLDsoInfoButtonElement;

  /**
   * Whether the InfoButton is active.
   */
  @Prop({ reflect: true })
  active = false;

  /**
   * The label.
   */
  @Prop({ reflect: true })
  label = "Toelichting bij optie";

  /**
   * The placement of the Toggletip on click.
   */
  @Prop({ reflect: true })
  toggletipPlacement: TooltipPlacement = "top";

  /**
   * The id of the element (e.g. `<dso-info>`) that is expanded or collapsed by this Info Button. The element must be
   * in the same document or shadow root as the Info Button. When a toggletip is present, this property is ignored.
   * Without a toggletip, `aria-expanded` is only set when `controls` is provided.
   */
  @Prop({ reflect: true })
  controls?: string;

  /**
   * Emitted when the user activates the Info Button.
   */
  @Event({ bubbles: false })
  dsoToggle!: EventEmitter<InfoButtonToggleEvent>;

  @State()
  toggletipActive = false;

  @State()
  hasToggletip = false;

  /**
   * Listen early to `focusin` at document level and only closes when `composedPath()` shows focus moved outside this component; this is more reliable in Safari.
   */
  @Listen("focusin", { target: "document", capture: true })
  onDocumentFocusIn(event: FocusEvent) {
    this.handleOutsideEvent(event);
  }

  /**
   * Also catches clicks without focus via `pointerdown` and closes when `composedPath()` shows interaction outside the component, including Safari.
   */
  @Listen("pointerdown", { target: "document", capture: true })
  onDocumentPointerDown(event: PointerEvent) {
    this.handleOutsideEvent(event);
  }

  /**
   * To set focus to the toggle button.
   */
  @Method()
  async setFocus() {
    this.button?.setFocus?.();
  }

  private handleOutsideEvent = (event: Event) => {
    if (!this.toggletipActive) {
      return;
    }

    if (!isEventInside(this.host, event)) {
      this.closeToggletip();
    }
  };

  private handleToggle(originalEvent: MouseEvent) {
    if (this.hasToggletip) {
      this.toggletipActive = !this.toggletipActive;
    } else {
      this.dsoToggle.emit({ originalEvent, active: !this.active });
    }
  }

  private keyDownHandler = (event: KeyboardEvent) => {
    if (!this.toggletipActive) {
      return;
    }

    if (event.key === "Escape") {
      this.closeToggletip();
    }
  };

  private closeToggletip() {
    this.toggletipActive = false;

    this.toggletipController.update(false);
  }

  private getControlsElement(): HTMLElement | undefined {
    const root = this.host.getRootNode();

    return this.controls && (root instanceof Document || root instanceof ShadowRoot)
      ? (root.getElementById(this.controls) ?? undefined)
      : undefined;
  }

  componentDidRender() {
    this.toggletipController.update(this.hasToggletip && this.toggletipActive);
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
    this.mutationObserver?.disconnect();

    delete this.mutationObserver;
  }

  render() {
    const controlsElement = this.hasToggletip ? undefined : this.getControlsElement();
    const expanded = this.hasToggletip ? this.toggletipActive : this.controls ? this.active : undefined;
    const describedByElement = expanded ? (this.hasToggletip ? this.toggletipElRef : controlsElement) : undefined;

    return (
      <Host onKeyDown={this.keyDownHandler}>
        <dso-icon-button
          variant="tertiary"
          label={this.label}
          onDsoClick={(e) => this.handleToggle(e.detail.originalEvent)}
          icon={this.active || this.toggletipActive ? "info-solid" : "info-outline"}
          ref={(element) => (this.button = element)}
          expanded={expanded}
          controlsElement={controlsElement}
          describedByElement={describedByElement}
        />
        {this.hasToggletip && (
          <Tooltip
            tipElementRef={(element) => (this.toggletipElRef = element)}
            tipArrowElementRef={(element) => (this.toggletipArrowElRef = element)}
          >
            <dso-scrollable ref={(element) => (this.restrictContentElement = element)} aria-live="polite">
              <slot name="toggletip" />
            </dso-scrollable>
          </Tooltip>
        )}
      </Host>
    );
  }
}

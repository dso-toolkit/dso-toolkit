import {
  Component,
  ComponentInterface,
  Element,
  Event,
  EventEmitter,
  Fragment,
  Method,
  Prop,
  State,
  Watch,
  forceUpdate,
  h,
} from "@stencil/core";

import { createIdentifier } from "../../utils/create-identifier";

import { SelectableChangeEvent, SelectableType } from "./selectable.interfaces";

/**
 * @slot - The label for this control
 * @slot info - Rich Content to be slotted in Info.
 * @slot options - for further nested selectable options: `<ul class="dso-selectable-options" slot="options">` and wrap each Selectable in a `<li>`.
 */
@Component({
  tag: "dso-selectable",
  styleUrl: "selectable.scss",
  scoped: true,
})
export class Selectable implements ComponentInterface {
  /**
   * Type of Selectable.
   *
   * `checkbox`: Multiple options
   * `radio`: Single option.
   */
  @Prop()
  type!: SelectableType;

  /**
   * To set `<input id>` attribute for external references.
   */
  @Prop()
  identifier?: string;

  /**
   * Name of the Selectable. Can be used to group Selectables.
   */
  @Prop()
  name?: string;

  /**
   * The value of the Selectable.
   */
  @Prop()
  value?: string;

  /**
   * Set to true of the current value is not valid.
   */
  @Prop({ reflect: true })
  invalid?: boolean;

  /**
   * To link this control to the Info that describes it.
   * The property `infoFixed` should be set to true.
   * The slot `info` should be filled.
   *
   * Implemented with `aria-describedby` on the `<input>` element; works alongside `errormessage`.
   */
  @Prop()
  describedById?: string;

  /**
   * To link this control to an element containing an error message.
   *
   * The value is the id of the element containing the error message. Implemented with `aria-describedby` on the
   * `<input>` element; works alongside `describedById`.
   */
  @Prop()
  errormessage?: string;

  /**
   * To link this control to an element that labels it.
   */
  @Prop()
  labelledById?: string;

  /**
   * To disable the Selectable.
   */
  @Prop()
  disabled?: boolean;

  /**
   * To mark the Selectable as required.
   */
  @Prop()
  required?: boolean;

  /**
   * Mark the Selectable as checked
   */
  @Prop({ reflect: true })
  checked?: boolean;

  /**
   * An indeterminate state is neither true or false. It means the answer is somewhere in between.
   *
   * Can be used to indicate child Selectables that are a mix of checked and unchecked.
   */
  @Prop()
  indeterminate?: boolean;

  /**
   * Set to true if the Info should not be toggled and always visible.
   */
  @Prop()
  infoFixed?: boolean;

  /**
   * The accessible label of the close button of the Info. Make this specific, for example `Sluit toelichting [label]`.
   * Defaults to "Sluiten".
   */
  @Prop()
  infoCloseLabel?: string;

  /**
   * Emitted when the user checks or unchecks the Selectable.
   */
  @Event({ bubbles: false })
  dsoChange!: EventEmitter<SelectableChangeEvent>;

  @Element()
  host!: HTMLDsoSelectableElement;

  @State()
  infoActive = false;

  /**
   * Method to toggle the Info. Is set to `active` when passed.
   *
   * If `active` is not passed, Info is toggled to opposite value.
   * @param active
   */
  @Method()
  async toggleInfo(active?: boolean) {
    this.infoActive = active ?? !this.infoActive;
  }

  private mutationObserver?: MutationObserver;

  private fallbackIdentifier = createIdentifier("DsoSelectable");

  private infoIdentifier = createIdentifier("DsoSelectableInfo");

  private input: HTMLInputElement | undefined;

  private infoButton: HTMLDsoInfoButtonElement | undefined;

  private handleInfoClose = (): void => {
    this.infoActive = false;

    this.infoButton?.setFocus();
  };

  private handleOnChange = (e: Event): void => {
    const inputTarget = e.target instanceof HTMLInputElement ? e.target : undefined;

    this.dsoChange.emit({
      originalEvent: e,
      checked: !!inputTarget?.checked,
      name: this.name,
      value: this.value,
    });

    forceUpdate(this.host);
  };

  componentDidLoad(): void {
    this.mutationObserver?.disconnect();

    this.mutationObserver = new MutationObserver(() => forceUpdate(this.host));
    this.mutationObserver.observe(this.host, {
      childList: true,
    });

    this.setIndeterminate();
  }

  disconnectedCallback(): void {
    this.mutationObserver?.disconnect();
  }

  @Watch("indeterminate")
  setIndeterminate(): void {
    if (!(this.input instanceof HTMLInputElement) || this.type !== "checkbox") {
      return;
    }

    this.input.indeterminate = !!this.indeterminate;
  }

  render() {
    const hasInfo = !!this.host.querySelector('[slot="info"]');

    const describedBy =
      [hasInfo && this.infoFixed ? this.describedById : undefined, this.errormessage]
        .filter((value): value is string => value !== undefined)
        .join(" ") || undefined;

    return (
      <Fragment>
        <div class="dso-selectable-container">
          <div class="dso-selectable-input-wrapper">
            <input
              type={this.type}
              id={this.getIdentifier()}
              value={this.value}
              name={this.name}
              aria-invalid={this.invalid?.toString()}
              aria-describedby={describedBy}
              aria-labelledBy={this.labelledById}
              disabled={this.disabled}
              required={this.required}
              checked={this.checked}
              onChange={this.handleOnChange}
              ref={(el) => (this.input = el)}
            />
            {!this.labelledById ? (
              <label htmlFor={this.getIdentifier()}>
                <slot />
              </label>
            ) : (
              <label>
                <slot />
              </label>
            )}
          </div>
          {hasInfo && !this.infoFixed && (
            <dso-info-button
              active={this.infoActive}
              controls={this.infoIdentifier}
              onDsoToggle={(e) => (this.infoActive = e.detail.active)}
              ref={(el) => (this.infoButton = el)}
            ></dso-info-button>
          )}
        </div>
        {hasInfo && (
          <dso-info
            id={this.infoFixed ? this.describedById : this.infoIdentifier}
            fixed={this.infoFixed}
            active={this.infoActive}
            closeLabel={this.infoCloseLabel}
            onDsoClose={this.handleInfoClose}
          >
            <div>
              <slot name="info"></slot>
            </div>
          </dso-info>
        )}
        <slot name="options" />
      </Fragment>
    );
  }

  componentDidRender(): void {
    if (this.input && typeof this.checked === "boolean" && this.input.checked !== this.checked) {
      this.input.checked = this.checked;
    }
  }

  private getIdentifier(): string {
    return this.identifier ?? this.fallbackIdentifier;
  }
}

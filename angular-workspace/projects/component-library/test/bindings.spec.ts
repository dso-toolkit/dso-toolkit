import { Component, Type, reflectComponentType } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import * as bindings from "@dso-toolkit/angular";

import { bindingSamples } from "../../../../packages/dso-toolkit/scripts/bindings-test-samples";

const directives = bindings as unknown as Record<string, Type<unknown> | undefined>;

@Component({
  selector: "dso-test-host",
  template: "",
})
class HostComponent {
  props: Record<string, unknown> = {};
  listener = vi.fn();
}

describe("Angular bindings", () => {
  beforeEach(() => {
    vi.spyOn(console, "error");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(bindingSamples)("starts $tag", async ({ tag, className, props, propNames, eventNames }) => {
    const directive = directives[className];
    if (!directive) {
      throw new Error(`@dso-toolkit/angular exporteert ${className} niet`);
    }

    // Een ontbrekende output geeft in de template geen fout: Angular luistert dan alleen naar het DOM-event.
    const mirror = reflectComponentType(directive);
    expect.soft(mirror?.inputs.map(({ templateName }) => templateName).sort(), "inputs").toEqual([...propNames].sort());
    expect
      .soft(mirror?.outputs.map(({ templateName }) => templateName).sort(), "outputs")
      .toEqual([...eventNames].sort());

    const attributes = [
      ...Object.keys(props).map((name) => `[${name}]="props['${name}']"`),
      ...eventNames.map((name) => `(${name})="listener($event)"`),
    ];
    TestBed.overrideComponent(HostComponent, {
      set: { imports: [directive], template: `<${tag} ${attributes.join(" ")}></${tag}>` },
    });

    const fixture = TestBed.createComponent(HostComponent);
    const { listener } = fixture.componentInstance;
    fixture.componentInstance.props = props;
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();

    const element: Element | null = fixture.nativeElement.querySelector(tag);
    if (!element) {
      throw new Error(`${className} rendert geen <${tag}>`);
    }

    expect(customElements.get(tag), `<${tag}> is geregistreerd`).toBeDefined();

    for (const [name, value] of Object.entries(props)) {
      expect.soft(Reflect.get(element, name), `property ${name}`).toEqual(value);
    }

    for (const name of eventNames) {
      listener.mockClear();
      const event = new CustomEvent(name);
      element.dispatchEvent(event);
      expect.soft(listener, `event ${name}`).toHaveBeenCalledExactlyOnceWith(event);
    }

    // Stencil rendert asynchroon en meldt een fout alleen via console.error.
    await new Promise((resolve) => setTimeout(resolve, 30));
    fixture.destroy();

    expect(console.error).not.toHaveBeenCalled();
  });
});

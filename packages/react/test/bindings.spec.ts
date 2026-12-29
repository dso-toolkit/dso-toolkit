import * as bindings from "@dso-toolkit/react";
import { ComponentType, act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { bindingSamples } from "../../dso-toolkit/scripts/bindings-test-samples.js";

const components = bindings as unknown as Record<string, ComponentType<Record<string, unknown>> | undefined>;

describe("React bindings", () => {
  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.spyOn(console, "error");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it.each(bindingSamples)("starts $tag", async ({ tag, className, props, eventNames }) => {
    const component = components[className];
    if (!component) {
      throw new Error(`@dso-toolkit/react exporteert ${className} niet`);
    }

    const listeners = eventNames.map((name) => ({
      name,
      prop: `on${name.charAt(0).toUpperCase()}${name.slice(1)}`,
      listener: vi.fn(),
    }));

    const container = document.body.appendChild(document.createElement("div"));
    const root = createRoot(container);

    await act(async () => {
      root.render(
        createElement(component, {
          ...props,
          ...Object.fromEntries(listeners.map(({ prop, listener }) => [prop, listener])),
        }),
      );
    });

    const element = container.querySelector(tag);
    if (!element) {
      throw new Error(`${className} rendert geen <${tag}>`);
    }

    expect(customElements.get(tag), `<${tag}> is geregistreerd`).toBeDefined();

    for (const [name, value] of Object.entries(props)) {
      expect.soft(Reflect.get(element, name), `property ${name}`).toEqual(value);
    }

    for (const { name, prop, listener } of listeners) {
      listener.mockClear();
      const event = new CustomEvent(name);
      element.dispatchEvent(event);
      expect.soft(listener, `event ${name} via ${prop}`).toHaveBeenCalledExactlyOnceWith(event);
    }

    // Stencil rendert asynchroon en meldt een fout alleen via console.error.
    await new Promise((resolve) => setTimeout(resolve, 30));
    await act(async () => root.unmount());
    container.remove();

    expect(console.error).not.toHaveBeenCalled();
  });
});

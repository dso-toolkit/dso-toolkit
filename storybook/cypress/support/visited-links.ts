/**
 * Counts the green and mauve pixels the browser paints for an element. Computed styles intentionally hide visited
 * colors, so a screenshot is the only way to check them.
 */
export function countPaintedPixels(
  selector: string,
  name: string,
): Cypress.Chainable<{ green: number; mauve: number }> {
  let path: string;

  return cy
    .get(selector)
    .screenshot(name, {
      onAfterScreenshot: (_element, screenshot) => {
        path = screenshot.path;
      },
    })
    .then(() => cy.readFile(path, "base64"))
    .then((base64: string) => {
      const image = new Image();
      image.src = `data:image/png;base64,${base64}`;

      return image.decode().then(() => {
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext("2d");
        if (!context) {
          throw new Error("Cannot read the Link screenshot without a 2D canvas context");
        }

        context.drawImage(image, 0, 0);
        const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
        function countPixelsNear(red: number, green: number, blue: number) {
          let count = 0;
          for (let i = 0; i < data.length; i += 4) {
            // Screenshots can shift RGB values slightly depending on the browser's color profile.
            if (Math.hypot(data[i] - red, data[i + 1] - green, data[i + 2] - blue) <= 45) {
              count++;
            }
          }
          return count;
        }

        return { green: countPixelsNear(57, 135, 12), mauve: countPixelsNear(139, 74, 106) };
      });
    });
}

export function countPaintedPixelsByRegion(
  selector: string,
  name: string,
): Cypress.Chainable<{
  chevron: { green: number; mauve: number };
  label: { green: number; mauve: number };
}> {
  let path: string;
  let elementWidth: number;
  let labelStart: number;

  return cy
    .get(selector)
    .then(($element) => {
      const element = $element[0];
      const bounds = element.getBoundingClientRect();
      const range = element.ownerDocument.createRange();
      range.selectNodeContents(element);
      elementWidth = bounds.width;
      labelStart = range.getBoundingClientRect().left - bounds.left;

      return cy.wrap($element).screenshot(name, {
        onAfterScreenshot: (_element, screenshot) => {
          path = screenshot.path;
        },
      });
    })
    .then(() => cy.readFile(path, "base64"))
    .then((base64: string) => {
      const image = new Image();
      image.src = `data:image/png;base64,${base64}`;

      return image.decode().then(() => {
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext("2d");
        if (!context) {
          throw new Error("Cannot read the Link List screenshot without a 2D canvas context");
        }

        context.drawImage(image, 0, 0);
        const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
        const chevron = { green: 0, mauve: 0 };
        const label = { green: 0, mauve: 0 };
        const scale = image.naturalWidth / elementWidth;

        for (let i = 0; i < data.length; i += 4) {
          const x = ((i / 4) % canvas.width) / scale;
          const near = (red: number, green: number, blue: number) =>
            Math.hypot(data[i] - red, data[i + 1] - green, data[i + 2] - blue) <= 45;
          const region = x < labelStart ? chevron : label;

          if (near(57, 135, 12)) {
            region.green++;
          }
          if (near(139, 74, 106)) {
            region.mauve++;
          }
        }

        return { chevron, label };
      });
    });
}

/** Gives the link a URL that is not in the browser history, so it starts out unvisited. */
export function makeUnvisited(selector: string) {
  cy.get<HTMLAnchorElement>(selector).then(([link]) => {
    const url = new URL(link.href);
    url.searchParams.set("visited-state-test", crypto.randomUUID());
    link.href = url.href;
  });
}

/** Forces `:visited` through the Chromium DevTools protocol. */
export function forceVisited(selector: string) {
  const cdp = (command: string, params = {}) => Cypress.automation("remote:debugger:protocol", { command, params });

  cy.then(async () => {
    await cdp("DOM.enable");
    await cdp("CSS.enable");
    await cdp("DOM.getDocument");
    const { result } = await cdp("Runtime.evaluate", {
      expression: `document.querySelector('iframe.aut-iframe').contentDocument.querySelector(${JSON.stringify(selector)})`,
    });
    expect(result.objectId, JSON.stringify(result)).to.be.a("string");
    const { nodeId } = await cdp("DOM.requestNode", { objectId: result.objectId });
    expect(nodeId).to.be.greaterThan(0);
    await cdp("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: ["visited"] });
  });
}

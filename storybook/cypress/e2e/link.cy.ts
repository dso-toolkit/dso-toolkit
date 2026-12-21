describe("Link icon padding", () => {
  beforeEach(() => {
    cy.visit("http://localhost:45000/iframe.html?id=html-css-link--mail-link-with-icon");
  });

  it("keeps only the left padding for a mailto link with an extern class", () => {
    cy.get("a[href^='mailto:']")
      .invoke("addClass", "extern")
      .should("have.css", "padding-left", "24px")
      .and("have.css", "padding-right", "0px");
  });

  it("keeps only the left padding for a mailto link with a download class", () => {
    cy.get("a[href^='mailto:']")
      .invoke("addClass", "download")
      .should("have.css", "padding-left", "24px")
      .and("have.css", "padding-right", "0px");
  });
});

describe("Link states", () => {
  const linkOnColorUrl = "http://localhost:45000/iframe.html?id=patronen-link-on-color--link-on-color";

  function expectPaintedColor(selector: string, name: string, color: "green" | "mauve") {
    let path: string;

    cy.get(selector)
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

          const green = countPixelsNear(57, 135, 12);
          const mauve = countPixelsNear(139, 74, 106);
          const [expected, other] = color === "green" ? [green, mauve] : [mauve, green];
          expect(expected, `${name} paints ${color}`).to.be.greaterThan(Math.max(8, other));
        });
      });
  }

  it("uses the regular link styling when hovering or pressing the current link", () => {
    cy.visit(linkOnColorUrl);
    cy.get('#storybook-root section[aria-labelledby="link-on-color-white"] nav a[aria-current="page"]')
      .as("current")
      .realHover()
      .should("have.css", "font-weight", "400")
      .and("have.css", "color", "rgb(103, 108, 176)")
      .and("have.css", "text-decoration-line", "underline");

    cy.get("@current")
      .realMouseDown()
      .should("have.css", "font-weight", "400")
      .and("have.css", "color", "rgb(103, 108, 176)")
      .and("have.css", "text-decoration-line", "none")
      .realMouseUp();
  });

  it("gives each Default link a separate URL from the regular docs entry", () => {
    cy.visit(linkOnColorUrl);
    cy.get<HTMLAnchorElement>("#link-on-color nav a:not([aria-current])").should(($links) => {
      expect($links).to.have.length(4);
      const urls = $links.toArray().map((link) => new URL(link.href));

      expect(new Set(urls.map((url) => url.href)).size).to.eq(urls.length);
      for (const { searchParams } of urls) {
        expect(searchParams.get("path")).to.eq("/docs/html-css-link--docs");
        expect(searchParams.size).to.be.greaterThan(1);
      }
    });
  });

  it(
    "paints the forced Visited state mauve and keeps the inline icon green",
    { browser: { family: "chromium" } },
    () => {
      const icon = 'section[aria-labelledby="link-on-color-white"] a > dso-icon[icon="search"]';
      const text = `${icon} + span`;

      cy.visit(linkOnColorUrl);
      cy.get(icon)
        .closest<HTMLAnchorElement>("a")
        .then(([link]) => {
          const url = new URL(link.href);
          url.searchParams.set("visited-state-test", crypto.randomUUID());
          link.href = url.href;
        });
      cy.get("body").realHover({ position: "bottomRight" });
      cy.document().then((doc) => doc.fonts.ready);
      expectPaintedColor(text, "link-text-before-visit", "green");

      const cdp = (command: string, params = {}) => Cypress.automation("remote:debugger:protocol", { command, params });

      cy.then(async () => {
        await cdp("DOM.enable");
        await cdp("CSS.enable");
        await cdp("DOM.getDocument");
        const { result } = await cdp("Runtime.evaluate", {
          expression: `document.querySelector('iframe.aut-iframe').contentDocument.querySelector(${JSON.stringify(icon)}).closest('a')`,
        });
        expect(result.objectId, JSON.stringify(result)).to.be.a("string");
        const { nodeId } = await cdp("DOM.requestNode", { objectId: result.objectId });
        expect(nodeId).to.be.greaterThan(0);
        await cdp("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: ["visited"] });
      });

      // Computed styles intentionally hide visited colors; check the pixels the browser paints.
      expectPaintedColor(text, "link-text-after-visit", "mauve");
      expectPaintedColor(icon, "link-icon-after-visit", "green");
    },
  );

  for (const { surface, background, foreground, outline = foreground } of [
    {
      surface: "white",
      background: "rgb(255, 255, 255)",
      foreground: "rgb(57, 135, 12)",
      outline: "rgb(0, 140, 204)",
    },
    { surface: "light-blue", background: "rgb(225, 236, 247)", foreground: "rgb(0, 0, 0)" },
    { surface: "pale-yellow", background: "rgb(248, 246, 204)", foreground: "rgb(0, 0, 0)" },
    { surface: "mauve", background: "rgb(139, 74, 106)", foreground: "rgb(255, 255, 255)" },
  ]) {
    it(`shows every Link example and visible keyboard focus on ${surface}`, () => {
      cy.visit(linkOnColorUrl);
      cy.get("body").realHover({ position: "bottomRight" });
      const headingId = `link-on-color-${surface}`;
      cy.get(`section[aria-labelledby="${headingId}"]`)
        .as("showcase")
        .should("have.css", "background-color", background);
      cy.get("@showcase").find("a").should("have.length", 9);

      cy.get("@showcase")
        .find("nav a:not([aria-current])")
        .as("defaultLink")
        .should("have.css", "color", foreground)
        .and("have.css", "text-decoration-line", "underline");

      for (const selector of ["a.download", "a.extern", 'a[href^="mailto:"]', 'a[href^="tel:"]']) {
        cy.get("@showcase").find(selector).should("have.length", 1).and("not.have.css", "background-image", "none");
      }

      cy.get("@showcase").find('a.extern[target="_blank"] .sr-only').should("contain.text", "nieuw tabblad");
      cy.get("@showcase").find('a > dso-icon[icon="search"] + span').should("have.length", 1);
      cy.get("@showcase").find('a > span + dso-icon[icon="chevron-right"]').should("have.length", 1);
      cy.get("@showcase").find(`a[href="#${headingId}"]`).should("have.length", 1);

      cy.get("@showcase")
        .find('nav a[aria-current="page"]')
        .should("have.length", 1)
        .as("current")
        .should("have.css", "font-weight", "600")
        .and("have.css", "text-decoration-line", "none");

      cy.window().focus();
      cy.get("@defaultLink").focus();
      cy.realPress("Tab");
      cy.get("@current")
        .should("be.focused")
        .and("have.css", "outline-style", "solid")
        .and("have.css", "outline-color", outline)
        .and("have.css", "font-weight", "400")
        .and("have.css", "text-decoration-line", "underline");
    });
  }

  it("shows all Link examples together without accessibility violations", () => {
    cy.visit(linkOnColorUrl);
    cy.injectAxe();
    cy.dsoCheckA11y("#link-on-color");
  });

  it("restores the base Link palette on a nested white surface", () => {
    cy.visit(linkOnColorUrl);
    cy.get('section[aria-labelledby="link-on-color-mauve"]')
      .as("showcase")
      .then(([section]) => {
        const box = section.ownerDocument.createElement("dso-highlight-box");
        box.setAttribute("white", "");
        const link = section.ownerDocument.createElement("a");
        link.href = "#";
        link.className = "extern";
        link.textContent = "Bijlage";
        box.append(link);
        section.append(box);
      });

    cy.get("dso-highlight-box.hydrated").find("a").should("have.css", "color", "rgb(57, 135, 12)");
    cy.get("@showcase").contains("a.extern", "Rijksoverheid").should("have.css", "color", "rgb(255, 255, 255)");
  });

  it("marks one current page in Footer navigation and uses regular weight when interacting", () => {
    cy.visit("http://localhost:45000/iframe.html?id=html-css-link-list--in-footer");
    cy.get("body").realHover({ position: "bottomRight" });
    cy.get('footer nav[aria-label="Footernavigatie"]')
      .find('a[aria-current="page"]')
      .should("have.length", 1)
      .as("footerCurrent")
      .and("have.css", "font-weight", "600")
      .and("have.css", "text-decoration-line", "none");

    cy.injectAxe();
    cy.dsoCheckA11y("footer");

    cy.window().focus();
    cy.get('footer nav[aria-label="Footernavigatie"] a.download').focus();
    cy.realPress("Tab");
    cy.get("@footerCurrent")
      .should("be.focused")
      .and("have.css", "font-weight", "400")
      .and("have.css", "outline-style", "solid")
      .and("have.css", "text-decoration-line", "underline");
    cy.get("@footerCurrent").blur();

    cy.get("@footerCurrent")
      .realHover()
      .should("have.css", "font-weight", "400")
      .and("have.css", "text-decoration-line", "underline");

    cy.get("@footerCurrent")
      .realMouseDown()
      .should("have.css", "font-weight", "400")
      .and("have.css", "text-decoration-line", "none")
      .realMouseUp();
  });
});

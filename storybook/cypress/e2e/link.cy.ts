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
  it("uses the base interaction color without losing the Current state", () => {
    cy.visit("http://localhost:45000/iframe.html?id=html-css-link--current");
    cy.get("body").realHover({ position: "bottomRight" });

    cy.get("#storybook-root a")
      .should("have.length", 1)
      .and("have.attr", "aria-current", "page")
      .as("current")
      .should("have.css", "color", "rgb(57, 135, 12)")
      .and("have.css", "font-weight", "600")
      .and("have.css", "text-decoration-line", "none");

    cy.document().then((doc) => doc.fonts.ready);
    cy.get("@current").matchImageSnapshot("html-css-link--current");

    cy.get("@current")
      .realHover()
      .should("have.css", "color", "rgb(103, 108, 176)")
      .and("have.css", "font-weight", "600")
      .and("have.css", "text-decoration-line", "underline");

    cy.get("@current")
      .realMouseDown()
      .should("have.css", "color", "rgb(103, 108, 176)")
      .and("have.css", "text-decoration-line", "none")
      .realMouseUp();
  });

  for (const { mode, background, foreground } of [
    { mode: "light", background: "rgb(248, 246, 204)", foreground: "rgb(0, 0, 0)" },
    { mode: "dark", background: "rgb(139, 74, 106)", foreground: "rgb(255, 255, 255)" },
  ]) {
    it(`shows the Link variants and visible keyboard focus on ${mode} color`, () => {
      const storyId = `html-css-link--on-${mode}-color-mode`;

      cy.visit(`http://localhost:45000/iframe.html?id=${storyId}`);
      cy.get("body").realHover({ position: "bottomRight" });
      cy.get("nav").as("showcase").should("have.css", "background-color", background);
      cy.get("@showcase")
        .find("a.extern, a.download")
        .should("have.length", 2)
        .each(($link) => {
          expect($link.css("background-image")).not.to.equal("none");
        });
      cy.get("@showcase")
        .contains("a", "Vergunningen")
        .should("have.css", "color", foreground)
        .and("have.css", "text-decoration-line", "underline");
      cy.get("@showcase")
        .find('a[aria-current="page"]')
        .should("have.length", 1)
        .as("current")
        .should("have.css", "font-weight", "600")
        .and("have.css", "text-decoration-line", "none");

      cy.injectAxe();
      cy.dsoCheckA11y("nav");
      cy.document().then((doc) => doc.fonts.ready);
      cy.get("@showcase").matchImageSnapshot(storyId);

      cy.window().focus();
      cy.realPress("Tab");
      cy.get("@current")
        .should("be.focused")
        .and("have.css", "outline-style", "solid")
        .and("have.css", "outline-color", foreground)
        .and("have.css", "font-weight", "600");
    });
  }

  it("restores the base Link palette on a nested white surface", () => {
    cy.visit("http://localhost:45000/iframe.html?id=html-css-link--on-dark-color-mode");
    cy.get("nav").then(([nav]) => {
      const box = nav.ownerDocument.createElement("dso-highlight-box");
      box.setAttribute("white", "");
      const link = nav.ownerDocument.createElement("a");
      link.href = "#";
      link.className = "extern";
      link.textContent = "Bijlage";
      box.append(link);
      nav.append(box);
    });

    cy.get("dso-highlight-box.hydrated").find("a").should("have.css", "color", "rgb(57, 135, 12)");
    cy.get("nav > ul a.extern").should("have.css", "color", "rgb(255, 255, 255)");
  });

  it("marks one current page in Footer navigation", () => {
    cy.visit("http://localhost:45000/iframe.html?id=html-css-link-list--in-footer");
    cy.get('footer nav[aria-label="Footernavigatie"]')
      .find('a[aria-current="page"]')
      .should("have.length", 1)
      .and("have.css", "font-weight", "600")
      .and("have.css", "text-decoration-line", "none");

    cy.injectAxe();
    cy.dsoCheckA11y("footer");
  });
});

describe("Info Button", () => {
  const variants = ["default", "information"];

  const visitStory = (story: string) => cy.visit(`http://localhost:45000/iframe.html?id=core-info-button--${story}`);

  const getComponent = () => cy.get("dso-info-button.hydrated");

  const openAndAssert = (side: "top" | "bottom" | "left" | "right") => {
    getComponent()
      .realClick()
      .shadow()
      .find("> .dso-tooltip")
      .should("have.css", "visibility", "visible")
      .should("have.css", "opacity", "1");

    getComponent()
      .shadow()
      .find("> .dso-tooltip")
      .should(($tooltip) => {
        const tooltip = $tooltip[0].getBoundingClientRect();
        const button = ($tooltip[0].getRootNode() as ShadowRoot).host.getBoundingClientRect();

        const placement = {
          top: tooltip.bottom <= button.top,
          bottom: tooltip.top >= button.bottom,
          left: tooltip.right <= button.left,
          right: tooltip.left >= button.right,
        };

        expect(placement[side], `toggletip on ${side}`).to.equal(true);
      });

    cy.matchImageSnapshot(Cypress.currentTest.title);

    getComponent()
      .realClick()
      .shadow()
      .find("> .dso-tooltip")
      .should("have.css", "visibility", "hidden")
      .should("have.css", "opacity", "0");
  };

  // ---------- Variants ----------
  variants.forEach((variant) => {
    it(`${variant} should be accessible and match snapshot`, () => {
      visitStory(variant);
      cy.injectAxe();
      cy.dsoCheckA11y("dso-info-button.hydrated");

      getComponent().matchImageSnapshot(Cypress.currentTest.title);
    });
  });

  describe("information toggletip", () => {
    const tooltip = () => getComponent().shadow().find("> .dso-tooltip");
    const button = () => getComponent().shadow().find("dso-icon-button").shadow().find("button");

    beforeEach(() => {
      visitStory("information");
      cy.viewport(1400, 720);
    });

    it("should show the tooltip on hover", () => {
      getComponent().realHover().shadow().find("dso-icon-button").shadow().find(".dso-tooltip").should("be.visible");
    });

    const placements: { label: string; attr?: string; side: "top" | "bottom" | "left" | "right" }[] = [
      { label: "top (default)", side: "top" },
      { label: "bottom", attr: "bottom", side: "bottom" },
      { label: "left", attr: "left", side: "left" },
      { label: "right", attr: "right", side: "right" },
    ];

    placements.forEach(({ label, attr, side }) => {
      it(`should show the toggletip on ${label} on click`, () => {
        if (attr) {
          getComponent().invoke("attr", "toggletip-placement", attr);
        }

        openAndAssert(side);
      });
    });

    it("keeps the toggletip open on pointerdown inside and closes it on pointerdown outside", () => {
      const pointerDown = ($target: JQuery<HTMLElement>) => {
        const target = $target.get(0);
        const { PointerEvent } = target.ownerDocument.defaultView!;
        target.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true }));
      };

      getComponent().realClick();
      tooltip().should("be.visible").then(pointerDown);
      cy.window().then((win) => new Cypress.Promise((resolve) => win.requestAnimationFrame(() => resolve(null))));
      button().should("have.attr", "aria-expanded", "true");
      cy.get("body").then(pointerDown);
      tooltip().should("have.css", "visibility", "hidden");
    });

    it("closes the toggletip when focus moves outside without a pointer event", () => {
      cy.document().then((document) => {
        document.body.appendChild(document.createElement("button")).id = "outside-button";
      });

      getComponent().realClick();
      tooltip().should("be.visible");
      cy.get("#outside-button").focus();
      tooltip().should("have.css", "visibility", "hidden");
    });

    it("should update aria-expanded and visibility when toggletip is toggled via keyboard", () => {
      button().should("have.attr", "aria-expanded", "false");
      tooltip().should("have.css", "visibility", "hidden");
      button().should(($button) => expect($button[0]?.ariaDescribedByElements ?? []).to.be.empty);

      button().focus().should("have.focus");
      cy.realPress("Enter");

      button().should("have.attr", "aria-expanded", "true");
      tooltip().should("have.css", "visibility", "visible");
      tooltip().then(($tooltip) =>
        button().should(($button) => expect($button[0]?.ariaDescribedByElements).to.deep.equal([$tooltip[0]])),
      );

      cy.realPress("Escape");

      button().should("have.attr", "aria-expanded", "false");
      tooltip().should("have.css", "visibility", "hidden");
      button().should(($button) => expect($button[0]?.ariaDescribedByElements ?? []).to.be.empty);
    });
  });

  it("should only reflect active in aria-expanded when controls is set and there is no toggletip", () => {
    visitStory("default");

    const button = () => getComponent().shadow().find("dso-icon-button").shadow().find("button");

    getComponent().find("[slot='toggletip']").invoke("remove");

    button().should("not.have.attr", "aria-expanded");
    getComponent().invoke("prop", "active", true);
    button().should("not.have.attr", "aria-expanded");

    cy.document().then((doc) => {
      const target = doc.createElement("div");
      target.id = "info-button-controls-target";
      doc.body.append(target);
    });
    getComponent().invoke("prop", "controls", "info-button-controls-target");

    button().should("have.attr", "aria-expanded", "true");
    cy.get("#info-button-controls-target").then(($target) =>
      button().should(($button) => expect($button[0]?.ariaControlsElements).to.deep.equal([$target[0]])),
    );

    getComponent().invoke("prop", "active", false);
    button().should("have.attr", "aria-expanded", "false");
  });
});

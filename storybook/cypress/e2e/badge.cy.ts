import { emulateSafariMouseFocus } from "../support/focus-emulation";

describe("Badge", () => {
  const stories = ["attention", "error", "info", "outline", "plain", "primary", "success", "warning"];

  const visitStory = (story: string) => cy.visit(`http://localhost:45000/iframe.html?id=core-badge--${story}`);

  const getComponent = () => cy.get("dso-badge.hydrated").should("exist");

  const openAndAssert = () => {
    getComponent().shadow().find(".toggletip-button").realClick();
    getComponent()
      .shadow()
      .find(".dso-tooltip + .dso-tooltip")
      .should("have.css", "visibility", "visible")
      .should("have.css", "opacity", "1");

    cy.matchImageSnapshot(Cypress.currentTest.title);

    getComponent().shadow().find(".toggletip-button").realClick();
    getComponent()
      .shadow()
      .find(".dso-tooltip + .dso-tooltip")
      .should("have.css", "visibility", "hidden")
      .should("have.css", "opacity", "0");
  };

  // ---------- Variants ----------
  stories.forEach((story) => {
    it(`${story} should be accessible and match snapshot`, () => {
      visitStory(story);
      cy.injectAxe();
      cy.dsoCheckA11y("dso-badge.hydrated");
      getComponent().matchImageSnapshot(Cypress.currentTest.title);
    });
  });

  describe("WithToggletip toggletip", () => {
    beforeEach(() => {
      visitStory("with-toggletip");
      cy.viewport(1400, 720);
    });

    it("should be accessible with the visible text in the accessible name", () => {
      cy.injectAxe();
      cy.dsoCheckA11y("dso-badge.hydrated");
      getComponent().shadow().find(".toggletip-button").should("not.have.attr", "aria-label");
      getComponent().shadow().find(".toggletip-button .sr-only").should("have.text", "Toon toelichting");
    });

    it("should show the tooltip on hover", () => {
      getComponent()
        .realHover()
        .shadow()
        .find(".toggletip-button + .dso-tooltip")
        .should("have.css", "visibility", "visible")
        .should("have.css", "opacity", "1");
    });

    const toggletip = () => getComponent().shadow().find(".dso-tooltip + .dso-tooltip");
    const toggleButton = () => getComponent().shadow().find(".toggletip-button");
    const content = () => getComponent().find('[slot="toggletip"]');
    const nextFrame = () =>
      cy.window().then((win) => new Cypress.Promise((resolve) => win.requestAnimationFrame(() => resolve(null))));

    const openToggletip = () => {
      toggleButton().realClick();
      toggletip().should("have.css", "opacity", "1");
    };

    it("keeps the toggletip open when clicking its text and closes on Escape", { browser: "!firefox" }, () => {
      openToggletip();
      content().realClick();
      nextFrame();
      getComponent().shadow().find(".dso-badge").should("have.class", "toggled");
      cy.realPress("Escape");
      toggletip().should("have.css", "visibility", "hidden");
    });

    it("delivers a link click without mouse focus as in Safari", { browser: "!firefox" }, () => {
      const linkClick = cy.stub();
      content().invoke("html", '<a href="#">Meer informatie</a>');
      openToggletip();
      content()
        .find("a")
        .then(($link) => {
          $link.get(0)!.addEventListener("click", (event) => {
            event.preventDefault();
            linkClick();
          });
          emulateSafariMouseFocus($link);
        })
        .realClick();
      cy.wrap(linkClick).should("have.been.calledOnce");
      toggletip().should("have.css", "visibility", "visible");
    });

    it("closes on an outside pointerdown without moving focus", () => {
      openToggletip();
      cy.window().then((win) =>
        win.document.body.dispatchEvent(new win.PointerEvent("pointerdown", { bubbles: true, composed: true })),
      );
      toggletip().should("have.css", "visibility", "hidden");
    });

    it("closes when focus moves outside the badge without a click", () => {
      openToggletip();
      content().invoke("attr", "tabindex", "-1").focus().should("have.focus");
      toggletip().should("have.css", "visibility", "visible");
      cy.document().then((document) => document.body.appendChild(document.createElement("button")).focus());
      toggletip().should("have.css", "visibility", "hidden");
    });

    const placements = [
      { label: "top (default)" },
      { label: "bottom", attr: "bottom" },
      { label: "left", attr: "left" },
      { label: "right", attr: "right" },
    ];

    placements.forEach(({ label, attr }) => {
      it(`should show the toggletip on ${label} on click`, () => {
        getComponent().invoke("attr", "toggletip-placement", attr);

        openAndAssert();
      });
    });
  });
});

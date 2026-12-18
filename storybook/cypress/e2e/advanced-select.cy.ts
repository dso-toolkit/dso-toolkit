describe("AdvancedSelect", () => {
  it("is accessible", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-advanced-select--default");

    cy.injectAxe();
    cy.dsoCheckA11y("dso-advanced-select.hydrated");

    cy.get("dso-advanced-select").click().shadow().find(".groups-container").should("exist");

    cy.dsoCheckA11y("dso-advanced-select.hydrated");
  });

  it("matches snapshot closed", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-advanced-select--default");

    cy.get("dso-advanced-select.hydrated").matchImageSnapshot("advanced-select--default");
  });

  it("matches snapshot closed with badges below the button on a narrow viewport", () => {
    cy.viewport(400, 400);

    cy.visit("http://localhost:45000/iframe.html?id=core-advanced-select--default");

    cy.get("dso-advanced-select.hydrated").matchImageSnapshot("advanced-select--default-narrow-viewport");
  });

  it("matches snapshots", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-advanced-select--default");

    cy.get("dso-advanced-select.hydrated").click().shadow().find(".groups-container").should("exist");

    cy.matchImageSnapshot(`${Cypress.currentTest.title} - open`, {
      capture: "viewport",
    });
  });

  it("should show and hide options when active-option-button is clicked", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-advanced-select--default");

    cy.get("dso-advanced-select.hydrated").shadow().find("button.active-option").as("active-option-button");

    cy.get("@active-option-button")
      .should("not.have.class", "open")
      .find(".group-container")
      .should("not.exist")
      .get("@active-option-button")
      .click()
      .get("@active-option-button")
      .should("have.class", "open")
      .get("dso-advanced-select.hydrated")
      .shadow()
      .find(".groups-container")
      .should("exist")
      .find(".groups")
      .should("exist");
  });

  it("shows active option with aria-current and optionally with active hint when options are shown", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-advanced-select--default&args=activeIndex:2");

    cy.get("dso-advanced-select.hydrated").shadow().find("button.active-option").as("active-option-button");

    cy.get("@active-option-button")
      .click()
      .get("dso-advanced-select.hydrated")
      .shadow()
      .find(".option-active")
      .should("have.attr", "aria-current", "true");

    cy.get("@active-option-button")
      .click()
      .get("dso-advanced-select.hydrated")
      .shadow()
      .find(".groups .group:first .options li:first .option-hint")
      .should("not.exist");

    cy.get("dso-advanced-select.hydrated").invoke("prop", "activeHint", "Deze bekijkt u nu");

    cy.get("@active-option-button")
      .click()
      .get("dso-advanced-select.hydrated")
      .shadow()
      .find(".groups .group:nth-child(2) .options li:nth-child(2) .option-hint")
      .should("exist")
      .and("have.text", "(Deze bekijkt u nu)");
  });

  it("should show activeLabel on active option", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-advanced-select--default&args=activeIndex:2");

    cy.get("dso-advanced-select.hydrated").shadow().find("button.active-option").find("dso-label").should("exist");
  });

  it("closes the first badge toggletip when tabbing to the second badge", { browser: "!firefox" }, () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-advanced-select--default");

    const badge = (index: number) => cy.get("dso-advanced-select.hydrated").shadow().find("dso-badge").eq(index);
    const button = (index: number) => badge(index).shadow().find(".toggletip-button");
    const toggletip = (index: number) => badge(index).shadow().find(".dso-tooltip + .dso-tooltip");

    button(0).focus().should("have.focus");
    cy.realPress("Enter");
    toggletip(0).should("match", ":popover-open");
    cy.realPress("Tab");
    button(1).should("have.focus");
    toggletip(0).should("not.match", ":popover-open");
    cy.realPress("Enter");
    toggletip(1).should("match", ":popover-open");
    toggletip(0).should("not.match", ":popover-open");
  });

  it(
    "delegates focus to first interactive element when clicked on some non-interactive part",
    { browser: "!firefox" },
    () => {
      cy.visit("http://localhost:45000/iframe.html?id=core-advanced-select--default");

      cy.get("dso-advanced-select.hydrated")
        .shadow()
        .find(".badges")
        .should(($badges) => {
          expect($badges.find("dso-badge.hydrated")).to.have.length(2);
        })
        .realClick({ x: 4, y: 4 });

      cy.get("dso-advanced-select.hydrated").shadow().find("button.active-option").should("be.focused");
    },
  );

  it("delegates focus to first interactive element when focus() is called", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-advanced-select--default");

    cy.get("dso-advanced-select.hydrated")
      .invoke("get", 0)
      .as("advancedSelectElement")
      .invoke("focus")
      .get("dso-advanced-select.hydrated")
      .shadow()
      .find("button.active-option")
      .should("be.focused");
  });
});

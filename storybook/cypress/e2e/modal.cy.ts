describe("Modal", () => {
  beforeEach(() => {
    cy.visit("http://localhost:45000/iframe.html?id=core-modal--confirm")
      .get("dso-modal")
      .then(($modal) => {
        $modal.on("dsoClose", cy.stub().as("dsoCloseListener"));
      })
      .shadow()
      .as("dsoModal");
  });

  it("should be accessible", () => {
    cy.get("@dsoModal")
      .find(".dso-modal")
      .should("have.attr", "role", "dialog")
      .and("have.attr", "aria-modal", "true")
      .and("have.attr", "aria-labelledby")
      .get("@dsoModal")
      .find(".dso-dialog")
      .should("have.css", "opacity", "1");

    cy.injectAxe();
    cy.dsoCheckA11y("dso-modal.hydrated");

    cy.get("@dsoModal")
      .find(".dso-dialog")
      .find("#close-modal")
      .shadow()
      .find("button[aria-label='Sluiten'] > .dso-tooltip")
      .should("have.css", "visibility", "visible")
      .should("have.css", "opacity", "1");

    cy.matchImageSnapshot();
  });

  it("should pass role to dialog", () => {
    cy.get("dso-modal.hydrated")
      .invoke("prop", "dialogRole", "alert")
      .get("@dsoModal")
      .find(".dso-modal")
      .should("have.attr", "role", "alert");
  });

  it("should have English sr-only text", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-modal--confirm&globals=locale:en");
    cy.get("dso-modal.hydrated").shadow().find("#close-modal").shadow().find("button[aria-label='Close']");
  });

  it("should have sr-only Dutch text 'Dialoog' when modalTitle is not set", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-modal--loading");
    cy.get("dso-modal.hydrated").shadow().find(".dso-dialog .sr-only").should("have.text", "Dialoog");
  });

  it("should have sr-only English text 'Dialog' when modalTitle is not set", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-modal--loading&globals=locale:en");
    cy.get("dso-modal.hydrated").shadow().find(".dso-dialog .sr-only").should("have.text", "Dialog");
  });

  it("should have focus trap", () => {
    cy.get("@dsoModal")
      .find("#close-modal")
      .should("have.focus")
      .realPress("Tab")
      .get("@dsoModal")
      .find(".dso-body")
      .should("have.focus")
      .realPress("Tab")
      .get("dso-modal")
      .find('[slot="body"] > p > a')
      .should("have.focus")
      .realPress("Tab")
      .get("dso-modal")
      .find('[slot="body"] > p + p dso-info-button')
      .should("have.focus")
      .realPress("Tab")
      .get("dso-modal")
      .find("[slot='footer'] button.dso-secondary")
      .should("have.focus")
      .realPress("Tab")
      .get("dso-modal")
      .find("[slot='footer'] button.dso-primary")
      .should("have.focus")
      .realPress("Tab")
      .get("@dsoModal")
      .find("#close-modal")
      .should("not.have.focus");
  });

  it("should emit dsoClose event when user closes modal", () => {
    cy.get("@dsoModal").find("#close-modal").click().get("@dsoCloseListener").should("have.been.calledOnce");
  });

  it("should emit dsoClose event on escape press", { browser: "!firefox" }, () => {
    cy.get("@dsoModal").find("dialog.dso-modal:focus-within").should("exist");

    cy.realPress("Escape");
    cy.get("@dsoCloseListener").should("have.been.calledOnce");
  });

  it("should not emit dsoClose when mousedown starts in dialog and click ends outside", () => {
    cy.get("@dsoModal").find(".dso-body").trigger("mousedown", { force: true });
    cy.get("@dsoModal").find(".dso-modal").trigger("mouseup", "topLeft", { force: true });
    cy.get("@dsoModal").find(".dso-modal").trigger("click", "topLeft", { force: true });

    cy.get("@dsoCloseListener").should("not.have.been.called");
  });

  it("should not emit dsoClose when mousedown starts outside and mouseup ends in dialog", () => {
    cy.get("@dsoModal").find(".dso-modal").trigger("mousedown", "topLeft", { force: true });
    cy.get("@dsoModal").find(".dso-body").trigger("mouseup", { force: true });
    cy.get("@dsoModal").find(".dso-modal").trigger("click", "topLeft", { force: true });

    cy.get("@dsoCloseListener").should("not.have.been.called");
  });

  it("should not emit dsoClose on escape press if closable is false", () => {
    cy.get("dso-modal.hydrated").invoke("prop", "closable", false);
    cy.realPress("Escape");
    cy.get("@dsoCloseListener").should("not.have.been.called");
  });

  it("should not emit dsoClose upon disconnecting", () => {
    cy.get("dso-modal.hydrated").shadow().find(".dso-body").should("exist");

    cy.get("dso-modal").then(($dsoModal) => $dsoModal[0].addEventListener("dsoClose", cy.stub().as("close")));

    cy.get("dso-modal").invoke("remove").should("not.exist");

    cy.get("@close").should("not.have.been.called");
  });

  it("should return focus to previous element", () => {
    cy.visit("http://localhost:45000/iframe.html?id=patronen-modal-return-focus--modal-return-focus");

    cy.contains("Open modal").as("activate-button").click().should("not.have.focus");

    cy.get("dso-modal.hydrated").shadow().find("dialog").invoke("prop", "open").should("be.true");

    cy.realPress("Escape");

    cy.get("@activate-button").should("have.focus");
  });

  it("should be rendered in fullscreen", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-modal--fullscreen");

    cy.get("dso-modal.hydrated")
      .should("have.attr", "fullscreen")
      .get("dso-modal.hydrated")
      .shadow()
      .find(".dso-dialog")
      .should("have.css", "opacity", "1");

    cy.matchImageSnapshot();
  });

  it("should be rendered with Datepicker", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-modal--with-datepicker");

    cy.get("dso-modal.hydrated").shadow().find(".dso-dialog").should("have.css", "opacity", "1");

    cy.matchImageSnapshot();
  });

  it("should display modal correctly on top of background content", () => {
    cy.visit(
      "http://localhost:45000/iframe.html?id=patronen-modal-with-background-content--modal-with-background-content",
    );

    cy.get("dso-modal").shadow().find(".dso-dialog").should("have.css", "opacity", "1");

    cy.matchImageSnapshot();
  });
});

it("should wrap all sections in a single scrollable container on mobile layout", () => {
  cy.viewport(375, 667);

  cy.visit("http://localhost:45000/iframe.html?id=core-modal--confirm");

  cy.get("dso-modal").shadow().find(".dso-dialog > dso-scrollable").should("exist");

  cy.get("dso-modal").shadow().find(".dso-dialog > dso-scrollable .dso-header").should("exist");

  cy.get("dso-modal").shadow().find(".dso-dialog > dso-scrollable .dso-body").should("exist");

  cy.get("dso-modal").shadow().find(".dso-dialog > dso-scrollable .dso-footer").should("exist");
});

describe("Modal - keyboard", () => {
  it("should have keyboard accessible body container on desktop layout", () => {
    cy.viewport(1200, 800);
    cy.visit("http://localhost:45000/iframe.html?id=core-modal--passive");

    cy.get("dso-modal.hydrated").shadow().as("dsoModal");

    cy.get("@dsoModal").find("dialog.dso-modal").should("have.prop", "open", true);
    cy.get("@dsoModal").find(".dso-dialog").should("have.css", "opacity", "1");

    cy.get("@dsoModal").find(".dso-dialog > dso-scrollable > .dso-body").should("have.attr", "tabindex", "0");

    cy.get("@dsoModal").find("#close-modal.hydrated").should("have.focus").shadow().find("button").should("have.focus");

    cy.realPress("Tab");

    cy.get("@dsoModal").find(".dso-dialog > dso-scrollable > .dso-body").should("have.focus");
  });
});

describe("Modal - with Info", () => {
  it("should not emit dsoClose when an Info in the Modal is closed", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-modal--with-info");

    cy.get("dso-modal.hydrated").then(($modal) => $modal.on("dsoClose", cy.stub().as("modalCloseListener")));
    cy.get("dso-modal.hydrated dso-info.hydrated").then(($info) =>
      $info.on("dsoClose", cy.stub().as("infoCloseListener")),
    );

    cy.get("dso-modal.hydrated dso-info.hydrated").shadow().find("dso-icon-button").shadow().find("button").click();

    cy.get("@infoCloseListener").should("have.been.calledOnce");
    cy.get("@modalCloseListener").should("not.have.been.called");
  });
});

const url = "http://localhost:45000/iframe.html?id=core-viewer-grid--viewer-grid";
const urlWithNavbarActions = "http://localhost:45000/iframe.html?id=core-viewer-grid--with-navbar-actions";
const urlOverlayClosed = `${url}&args=overlayOpen:false`;
const urlOverlayOpened = `${url}&args=overlayOpen:true`;

describe("Viewer Grid", () => {
  beforeEach(() => {
    cy.viewport(1280, 600);
  });

  // ToDo: Fix the 'matches snapshots -- filter-panel-open - small viewport` in #3199
  it.skip("matches snapshots", () => {
    cy.visit(url);

    cy.get("dso-viewer-grid.hydrated")
      .as("viewer-grid")
      .invoke("attr", "main-size", "small")
      .invoke("attr", "main-panel-expanded", "")
      .invoke("attr", "document-panel-open", "")
      .invoke("attr", "document-panel-size", "small")
      .matchImageSnapshot(`${Cypress.currentTest.titlePath.join(" - ")} -- filter-panel-open-false - large viewport`);

    cy.get("@viewer-grid")
      .invoke("attr", "main-size", "medium")
      .invoke("attr", "main-panel-expanded", true)
      .invoke("attr", "document-panel-open", false)
      .invoke("attr", "filter-panel-title", "De titel van het filter paneel")
      .invoke("attr", "filter-panel-open", true)
      .wait(250)
      .matchImageSnapshot(`${Cypress.currentTest.titlePath.join(" - ")} -- filter-panel-open-true - large viewport`);

    cy.viewport(1124, 600)
      .wait(250)
      .get("@viewer-grid")
      .matchImageSnapshot(`${Cypress.currentTest.titlePath.join(" - ")} -- filter-panel-open - medium viewport`);

    cy.viewport(1024, 600)
      .get("@viewer-grid")
      .invoke("attr", "active-tab", "search")
      .wait(250)
      .matchImageSnapshot(`${Cypress.currentTest.titlePath.join(" - ")} -- filter-panel-open - small viewport`);
  });

  it("should be accessible (overlay closed)", () => {
    cy.visit(urlOverlayClosed);
    cy.injectAxe();
    cy.dsoCheckA11y("dso-viewer-grid.hydrated");
  });

  it("should be accessible (overlay opened)", () => {
    cy.visit(urlOverlayOpened);
    cy.injectAxe();
    cy.dsoCheckA11y("dso-viewer-grid.hydrated");
  });

  it("should display consumer-provided navbar actions in tab view", () => {
    cy.viewport(768, 600);
    cy.visit(urlWithNavbarActions);

    cy.injectAxe();
    cy.dsoCheckA11y("dso-viewer-grid.hydrated");

    cy.get("dso-viewer-grid.hydrated")
      .shadow()
      .find(".dso-navbar .dso-nav")
      .then(($tabs) => {
        cy.get('dso-icon-button[slot="navbar-actions"]').should(($action) => {
          const tabs = $tabs[0].getBoundingClientRect();
          const action = $action[0].getBoundingClientRect();
          expect(action.top + action.height / 2).to.be.closeTo(tabs.top + tabs.height / 2, 1);
        });
      });

    cy.get("dso-viewer-grid.hydrated")
      .find('dso-icon-button[slot="navbar-actions"]')
      .as("navbarAction")
      .should("be.visible")
      .and("have.attr", "label", "Printen")
      .shadow()
      .find("button")
      .should("have.attr", "aria-label", "Printen");

    const dsoClick = cy.stub();
    cy.get("@navbarAction").then(($action) => {
      $action[0].addEventListener("dsoClick", dsoClick);
    });

    cy.get("@navbarAction").shadow().find("button").focus().realPress("Enter");
    cy.wrap(dsoClick).should("have.been.calledOnce");

    cy.get("@navbarAction").shadow().find("button").click();
    cy.wrap(dsoClick).should("have.been.calledTwice");
  });

  it("should keep consumer-provided navbar actions above the underline at narrow widths", () => {
    cy.viewport(320, 600);
    cy.visit(urlWithNavbarActions);

    cy.get("dso-viewer-grid.hydrated")
      .shadow()
      .find(".dso-navbar-with-actions")
      .should(($navbar) => {
        expect($navbar).to.have.css("border-bottom-width", "1px");
        expect($navbar.find(".dso-nav")).to.have.css("border-bottom-width", "0px");
      })
      .then(($navbar) => {
        cy.get('dso-icon-button[slot="navbar-actions"]')
          .should("be.visible")
          .and(($action) => {
            const navbar = $navbar[0].getBoundingClientRect();
            const action = $action[0].getBoundingClientRect();
            expect(navbar.right - action.right).to.be.closeTo(4, 0.5);
          });
      });
  });

  it("should show the viewer grid", () => {
    cy.visit(url);

    cy.get("dso-viewer-grid.hydrated")
      .invoke("attr", "main-size", "small")
      .invoke("attr", "document-panel-size", "small")
      .invoke("attr", "document-panel-open", "")
      .then(($viewerGrid) => {
        $viewerGrid
          .on("dsoDocumentPanelSizeChange", cy.stub().as("dsoDocumentPanelSizeChange"))
          .on("dsoDocumentPanelSizeChangeAnimationEnd", cy.stub().as("dsoDocumentPanelSizeChangeAnimationEnd"))
          .on("dsoMainPanelToggle", cy.stub().as("dsoMainPanelToggle"));
      })
      .shadow()
      .as("viewerGrid")
      .find(".dso-document-panel")
      .should("exist")
      .get("dso-viewer-grid.hydrated")
      .invoke("attr", "main-panel-expanded", "")
      .get("@viewerGrid")
      .find(".dso-main-panel .toggle-button > dso-icon-button")
      .should("exist")
      .click()
      .get("@dsoMainPanelToggle")
      .should("have.been.calledOnce")
      .and("have.been.calledWith", Cypress.sinon.match.object)
      .its("firstCall.args.0.detail")
      .should("deep.include", { hide: true })
      .get("dso-viewer-grid.hydrated")
      .invoke("attr", "main-panel-hidden", "")
      .get("@viewerGrid")
      .find(".dso-main-panel .content")
      .should("have.class", "invisible");
  });

  it("should not show overlay", () => {
    cy.visit(urlOverlayClosed);
    cy.get("dso-viewer-grid.hydrated").shadow().find(".overlay").should("exist").and("not.have.attr", "open");
    cy.get("dso-viewer-grid.hydrated").matchImageSnapshot();
  });

  it("should show overlay", () => {
    cy.visit(urlOverlayOpened);
    cy.get("dso-viewer-grid.hydrated").shadow().find(".overlay").should("exist").and("have.attr", "open");
    cy.get("dso-viewer-grid.hydrated").matchImageSnapshot();
  });

  it("should emit closeOverlay", () => {
    cy.visit(urlOverlayOpened);
    cy.get("dso-viewer-grid.hydrated").then((c) => {
      c.get(0).addEventListener("dsoCloseOverlay", cy.stub().as("closeOverlay"));
    });
    cy.get("dso-viewer-grid.hydrated").shadow().find(".overlay-close-button").first().click();
    cy.get("@closeOverlay").should("have.been.calledOnce");
  });

  it("should focus close button on overlay open", () => {
    cy.visit(urlOverlayOpened);
    cy.get("dso-viewer-grid.hydrated").shadow().find(".overlay-close-button").should("be.focused");
  });

  it("should emit closeOverlay on escape", () => {
    cy.visit(url)
      .get("dso-viewer-grid.hydrated")
      .then((c) => {
        c.get(0).addEventListener("dsoCloseOverlay", cy.stub().as("closeOverlay"));
      })
      .invoke("attr", "overlay-open", "")
      .get("dso-viewer-grid.hydrated")
      .shadow()
      .find(".overlay:focus-within")
      .should("exist")
      .and("have.attr", "open")
      .realPress("Escape")
      .get("@closeOverlay")
      .should("have.been.calledOnce");
  });

  describe("Document Panel sizes", () => {
    const sizes = [
      { size: "small", minInlineSize: "375px", maxInlineSize: "623px" },
      { size: "medium", minInlineSize: "624px", maxInlineSize: "1024px" },
      { size: "large", minInlineSize: "768px", maxInlineSize: "1200px" },
    ];

    beforeEach(() => {
      cy.visit(url);
    });

    for (const { size, minInlineSize, maxInlineSize } of sizes) {
      it(`matches snapshot (${size})`, () => {
        cy.get("dso-viewer-grid.hydrated")
          .invoke("attr", "document-panel-open", "")
          .invoke("attr", "document-panel-size", size)
          .shadow()
          .find(".dso-document-panel")
          .should("be.visible")
          .and("have.css", "min-inline-size", minInlineSize)
          .and("have.css", "max-inline-size", maxInlineSize);

        cy.get("dso-viewer-grid.hydrated")
          .wait(250)
          .matchImageSnapshot(`${Cypress.currentTest.titlePath.join(" -- ")}`);
      });
    }
  });

  describe("Filter Panel", () => {
    const viewports = [
      { name: "normal view", width: 1600, height: 600 },
      { name: "tab view", width: 768, height: 600 },
    ];

    // Schakel transities in de shadow-DOM uit zodat de snapshot niet racet met de 200ms
    // slide-animatie van het filterpaneel (dat leidt tot flaky resultaten in de buildstraat).
    function disableViewerGridTransitions() {
      cy.get("dso-viewer-grid.hydrated").then(($el) => {
        const element = $el[0] as HTMLElement;
        const shadowRoot = element.shadowRoot;
        const view = element.ownerDocument.defaultView;

        if (!shadowRoot || !view) {
          throw new Error("dso-viewer-grid heeft geen shadowRoot of window");
        }

        const sheet = new view.CSSStyleSheet();
        sheet.replaceSync("* { transition: none !important; animation: none !important; }");
        shadowRoot.adoptedStyleSheets = [...shadowRoot.adoptedStyleSheets, sheet];
      });
    }

    for (const viewport of viewports) {
      describe(viewport.name, () => {
        beforeEach(() => {
          cy.viewport(viewport.width, viewport.height);
          cy.visit(url);
          disableViewerGridTransitions();
        });

        it("toggle", () => {
          const base = Cypress.currentTest.titlePath.join(" -- ");

          cy.get("dso-viewer-grid.hydrated")
            .invoke("attr", "filter-panel-title", "Titel van filterpaneel")
            .invoke("attr", "filter-panel-open", "");

          cy.get("dso-viewer-grid.hydrated")
            .shadow()
            .find(".filter-panel[open] h3")
            .should("be.visible")
            .and("contain.text", "Titel van filterpaneel");
          cy.get("dso-viewer-grid.hydrated").matchImageSnapshot(`${base} -- open`);

          cy.get("dso-viewer-grid.hydrated").invoke("attr", "filter-panel-open", null);

          cy.get("dso-viewer-grid.hydrated").shadow().find(".filter-panel").should("not.have.attr", "open");
          cy.get("dso-viewer-grid.hydrated").shadow().find(".filter-panel h3").should("not.exist");
          cy.get("dso-viewer-grid.hydrated").matchImageSnapshot(`${base} -- closed`);
        });
      });
    }
  });

  it("shows the correct title for the filter panel", () => {
    cy.visit(url)
      .get("dso-viewer-grid.hydrated")
      .invoke("attr", "filter-panel-title", "Laten we gaan filteren")
      .invoke("attr", "filter-panel-open", "")
      .shadow()
      .find(".filter-panel h3")
      .should("have.text", "Laten we gaan filteren");
  });

  it("should emit dsoCloseFilterPanel event", () => {
    cy.visit(url)
      .get("dso-viewer-grid.hydrated")
      .then((e) => e.on("dsoCloseFilterPanel", cy.stub().as("listener")))
      .invoke("attr", "filter-panel-title", "Filters")
      .invoke("attr", "filter-panel-open", "")
      .get("dso-viewer-grid.hydrated")
      .shadow()
      .find(".filter-panel .dso-close")
      .click();

    cy.get("@listener").should("be.calledOnce");
  });

  it('should say "Breedte documentpaneel: [smal / middel / breed]" upon size change', () => {
    cy.visit(url);

    cy.get("dso-viewer-grid.hydrated")
      .invoke("attr", "document-panel-open", "")
      .shadow()
      .as("root")
      .find(".sizing-buttons > span.sr-only")
      .should("have.attr", "aria-live", "polite");

    shouldHavePhrase("smal");

    expand();

    shouldHavePhrase("middel");

    expand();

    shouldHavePhrase("breed");

    shrink();

    shouldHavePhrase("middel");
  });

  it("should show tabs on small screen", () => {
    cy.visit(url);

    cy.viewport(400, 600)
      .get("dso-viewer-grid.hydrated")
      .then((e) => e.on("dsoActiveTabSwitch", cy.stub().as("dsoActiveTabSwitch")))
      .invoke("attr", "document-panel-open", "")
      .invoke("attr", "active-tab", "search")
      .shadow()
      .as("dsoViewerGrid")
      .find("nav")
      .should("exist")
      .and("be.visible")
      .get("@dsoViewerGrid")
      .find("nav > ul > li")
      .should("have.length", 3)
      .eq(0)
      .should("have.text", "Zoeken")
      .get("@dsoViewerGrid")
      .find(".map")
      .should("not.exist")
      .get("@dsoViewerGrid")
      .find(".dso-document-panel")
      .should("not.exist")
      .get("@dsoViewerGrid")
      .find(".dso-main-panel")
      .should("exist")
      .and("be.visible")
      .get("@dsoViewerGrid")
      .find("nav > ul > li")
      .should("have.length", 3)
      .eq(1)
      .should("have.text", "Kaart")
      .find("button")
      .realClick()
      .get("@dsoActiveTabSwitch")
      .should("have.been.calledOnce")
      .and("have.been.calledWith", Cypress.sinon.match.object)
      .its("firstCall.args.0.detail")
      .should("deep.include", { tab: "map" })
      .get("dso-viewer-grid.hydrated")
      .invoke("attr", "active-tab", "map")
      .shadow()
      .as("dsoViewerGrid")
      .find(".dso-main-panel")
      .should("not.exist")
      .get("@dsoViewerGrid")
      .find(".dso-document-panel")
      .should("not.exist")
      .get("@dsoViewerGrid")
      .find(".map")
      .should("exist")
      .and("be.visible")
      .get("@dsoViewerGrid")
      .find("nav > ul > li")
      .should("have.length", 3)
      .eq(2)
      .should("have.text", "Document")
      .find("button")
      .realClick()
      .get("@dsoActiveTabSwitch")
      .should("have.been.calledTwice")
      .and("have.been.calledWith", Cypress.sinon.match.object)
      .its("secondCall.args.0.detail")
      .should("deep.include", { tab: "document" })
      .get("dso-viewer-grid.hydrated")
      .invoke("attr", "active-tab", "document")
      .shadow()
      .as("dsoViewerGrid")
      .find(".dso-main-panel")
      .should("not.exist")
      .get("@dsoViewerGrid")
      .find(".map")
      .should("not.exist")
      .get("@dsoViewerGrid")
      .find(".dso-document-panel")
      .should("exist")
      .and("be.visible");
  });

  it("should update aria-current when active tab changes", () => {
    cy.viewport(400, 600);
    cy.visit(url);

    cy.get("dso-viewer-grid.hydrated").as("grid").invoke("prop", "activeTab", "search");

    cy.get("@grid").shadow().find("nav button").eq(0).should("have.attr", "aria-current", "page");

    cy.get("@grid").invoke("prop", "activeTab", "map");

    cy.get("@grid").shadow().find("nav button").eq(1).should("have.attr", "aria-current", "page");

    cy.get("@grid").shadow().find("nav button").eq(0).should("not.have.attr", "aria-current");
  });

  it("should only show the Document tab on mobile when documentPanelOpen is set", () => {
    cy.viewport(400, 600);
    cy.visit(url);

    cy.get("dso-viewer-grid.hydrated")
      .shadow()
      .find("nav > ul > li")
      .should("have.length", 2)
      .and("not.contain.text", "Document");

    cy.get("dso-viewer-grid.hydrated")
      .invoke("attr", "document-panel-open", "")
      .shadow()
      .find("nav > ul > li")
      .should("have.length", 3)
      .and("contain.text", "Document");
  });

  it("should not show Document tab or panel when no document is selected", () => {
    cy.viewport(400, 600);
    cy.visit(url);

    cy.get("dso-viewer-grid.hydrated")
      .shadow()
      .find("nav > ul > li")
      .should("have.length", 2)
      .and("not.contain.text", "Document");

    cy.get("dso-viewer-grid.hydrated")
      .invoke("attr", "active-tab", "document")
      .shadow()
      .find(".dso-document-panel")
      .should("not.exist");
  });

  it("should keep main panel content visible in mobile view even when mainPanelHidden is true", () => {
    cy.viewport(400, 600);
    cy.visit(url);

    cy.get("dso-viewer-grid.hydrated")
      .invoke("attr", "active-tab", "search")
      .invoke("attr", "main-panel-hidden", "")
      .shadow()
      .find(".dso-main-panel")
      .should("exist")
      .and("be.visible")
      .find(".content")
      .should("not.have.class", "invisible");
  });

  it("should have the correct aria-label on the filter panel", () => {
    cy.visit(url);
    cy.get("dso-viewer-grid.hydrated")
      .invoke("attr", "filter-panel-title", "Filter toegankelijkheidstest")
      .invoke("attr", "filter-panel-open", "");
    cy.get("dso-viewer-grid.hydrated")
      .shadow()
      .find(".filter-panel")
      .should("have.attr", "aria-label", "Filter toegankelijkheidstest");
  });

  it("should render h3 with sr-only class when no title is provided", () => {
    cy.visit(url);
    cy.get("dso-viewer-grid.hydrated").invoke("attr", "filter-panel-open", "");
    cy.get("dso-viewer-grid.hydrated").invoke("attr", "filter-panel-title", "");
    cy.get("dso-viewer-grid.hydrated").shadow().find(".filter-panel h3").should("have.class", "sr-only");
  });

  const stories = ["document-panel", "filter-panel", "viewer-grid"];

  for (const story of stories) {
    it(`should be accessible (${story})`, () => {
      cy.visit(`http://localhost:45000/iframe.html?id=core-viewer-grid--${story}`);
      cy.injectAxe();
      cy.dsoCheckA11y("dso-viewer-grid.hydrated");
    });

    it(`matches imageSnapshot (${story})`, () => {
      cy.visit(`http://localhost:45000/iframe.html?id=core-viewer-grid--${story}`);
      cy.get("dso-viewer-grid.hydrated").matchImageSnapshot(`${Cypress.currentTest.title} - ${story}`);
    });
  }
});

function shrink() {
  cy.get("dso-viewer-grid.hydrated")
    .shadow()
    .find(".shrink")
    .click()
    .get("dso-viewer-grid.hydrated")
    .then(($viewerGrid) => {
      const currentSize = $viewerGrid.attr("document-panel-size");

      $viewerGrid.attr("document-panel-size", currentSize === "large" ? "medium" : "small");
    });
}

function expand() {
  cy.get("dso-viewer-grid.hydrated")
    .shadow()
    .find(".expand")
    .click()
    .get("dso-viewer-grid.hydrated")
    .then(($viewerGrid) => {
      const currentSize = $viewerGrid.attr("document-panel-size");

      $viewerGrid.attr("document-panel-size", currentSize === "small" ? "medium" : "large");
    });
}

function shouldHavePhrase(size: string) {
  cy.get("dso-viewer-grid.hydrated")
    .shadow()
    .find(".sizing-buttons > span.sr-only")
    .should("have.text", `Breedte documentpaneel: ${size}`);
}

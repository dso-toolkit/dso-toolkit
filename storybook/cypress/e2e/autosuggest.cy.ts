function getVisibleAutosuggestListbox() {
  return cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("be.visible");
}

function waitForAutosuggestOptions(count: number) {
  getVisibleAutosuggestListbox().find("div[role='option']").should("have.length", count);
}

function observeAutosuggestChange() {
  cy.get("dso-autosuggest.hydrated").then((c) => {
    c.get(0).addEventListener("dsoChange", cy.stub().as("dsoChange"));
  });
}

function waitForAutosuggestListboxLayout() {
  cy.get("dso-autosuggest.hydrated")
    .find(".listbox-container")
    .should("be.visible")
    .should(($listboxContainer) => {
      const element = $listboxContainer.get(0);
      expect(element).to.not.equal(undefined);

      const computedStyle = getComputedStyle(element);
      const customMaxBlockSize = computedStyle.getPropertyValue("--_dso-autosuggest-max-block-size").trim();
      const maxBlockSize = computedStyle.maxBlockSize;

      expect(customMaxBlockSize).to.not.equal("");
      expect(maxBlockSize).to.not.equal("none");
    });
}

describe("Autosuggest", () => {
  beforeEach(() => {
    cy.visit("http://localhost:45000/iframe.html?id=core-autosuggest--example");
    cy.injectAxe();
  });

  it("should show suggestions after input", () => {
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
    cy.dsoCheckA11y("dso-autosuggest.hydrated");
    cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
    waitForAutosuggestOptions(10);
    waitForAutosuggestListboxLayout();
    cy.dsoCheckA11y("dso-autosuggest.hydrated");

    // Take the entire page, otherwise the list of suggestions will not be snapped
    cy.matchImageSnapshot();
  });

  it("should regexp-escape suggestions", () => {
    observeAutosuggestChange();
    cy.get("dso-autosuggest.hydrated input").focus().type("slopen (");
    cy.get("@dsoChange").should("have.been.calledWithMatch", { detail: "slopen (" });
    waitForAutosuggestOptions(2);
  });

  it("should have correct aria attributes", { browser: "!firefox" }, () => {
    observeAutosuggestChange();
    cy.get("dso-autosuggest.hydrated input")
      .should("have.attr", "aria-haspopup", "listbox")
      .should("have.attr", "aria-expanded", "false")
      .and("not.have.attr", "aria-controls");

    cy.get("dso-autosuggest.hydrated input")
      .should("have.attr", "aria-autocomplete", "list")
      .should("have.attr", "autocomplete", "off")
      .should("have.attr", "aria-activedescendant", "")
      .realClick()
      .realType("rotterdam");
    cy.get("@dsoChange").should("have.been.calledWithMatch", { detail: "rotterdam" });
    waitForAutosuggestOptions(10);
    cy.get("input").should("have.attr", "aria-expanded", "true");
    cy.dsoCheckA11y("dso-autosuggest.hydrated");

    cy.get("dso-autosuggest.hydrated")
      .find("div[role='listbox']")
      .then(($listbox) => cy.get("input").should("have.attr", "aria-controls", $listbox.prop("id")));

    cy.realPress("ArrowDown");
    cy.realPress("ArrowDown");

    cy.get("input").should("have.attr", "aria-activedescendant", "autosuggestInputId-2");

    cy.dsoCheckA11y("dso-autosuggest.hydrated");
  });

  it("escape should hide suggestions", { browser: "!firefox" }, () => {
    cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
    getVisibleAutosuggestListbox();
    cy.realPress("Escape");
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
  });

  it("ArrowDown should select first option", { browser: "!firefox" }, () => {
    observeAutosuggestChange();
    cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
    cy.get("@dsoChange").should("have.been.calledWithMatch", { detail: "rotterdam" });
    waitForAutosuggestOptions(10);
    cy.realPress("ArrowDown");
    cy.get("dso-autosuggest.hydrated").find("div[role='option']").eq(0).should("have.attr", "aria-selected", "true");
  });

  it("ArrowUp should select last option", { browser: "!firefox" }, () => {
    cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
    waitForAutosuggestOptions(10);
    cy.realPress("ArrowUp");
    cy.get("dso-autosuggest.hydrated").find("div[role='option']").eq(9).should("have.attr", "aria-selected", "true");
  });

  it("should pick option with keyboard navigation and not change input value", { browser: "!firefox" }, () => {
    cy.get("dso-autosuggest.hydrated").then((c) => {
      c.get(0).addEventListener("dsoSelect", cy.stub().as("dsoSelect"));
    });
    cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
    waitForAutosuggestOptions(10);
    cy.realPress("ArrowDown");
    cy.realPress("ArrowDown");
    cy.realPress("ArrowDown");
    cy.get("input").type("{enter}").invoke("val").should("eq", "rotterdam");
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
    cy.get("@dsoSelect").should("have.been.calledOnce");
  });

  it("mouse selects and deselects option", () => {
    observeAutosuggestChange();
    cy.get("dso-autosuggest.hydrated input").realClick().realType("rotterdam");
    cy.get("@dsoChange").should("have.been.calledWithMatch", { detail: "rotterdam" });
    getVisibleAutosuggestListbox().find("div[role='option']").eq(0).as("option").realHover();
    cy.get("@option")
      .should("have.attr", "aria-selected", "true")
      .get("body")
      .realHover({ position: "topLeft" })
      .get("@option")
      .should("have.attr", "aria-selected", "false");
  });

  it("mouse click should pick option and not change input value", () => {
    cy.get("dso-autosuggest.hydrated").then((c) => {
      c.get(0).addEventListener("dsoSelect", cy.stub().as("selected"));
    });
    cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
    getVisibleAutosuggestListbox().find("div[role='option']").eq(0).trigger("mouseenter").click();
    cy.get("input").invoke("val").should("eq", "rotterdam");
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
    cy.get("@selected").should("have.been.calledOnce");
  });

  it("should mark terms in options", () => {
    cy.get("dso-autosuggest.hydrated input").focus().type("rot dam");
    cy.get("dso-autosuggest.hydrated").find("div[role='option']").eq(0).find("mark").as("mark");
    cy.get("@mark").eq(0).should("contain", "Rot");
    cy.get("@mark").eq(1).should("contain", "dam");
    cy.get("@mark").eq(2).should("contain", "Rot");
    cy.get("@mark").eq(3).should("contain", "dam");
  });

  it("should ignore space after terms while marking terms", () => {
    observeAutosuggestChange();
    cy.get("dso-autosuggest.hydrated input").focus().type("u ");
    cy.get("@dsoChange").should("have.been.calledWithMatch", { detail: "u " });
    cy.get("dso-autosuggest.hydrated").find("div[role='option']").eq(0).find("mark").eq(0).should("contain", "U");
  });

  it("should show type in options", () => {
    cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
    waitForAutosuggestOptions(10);
    cy.get("dso-autosuggest.hydrated").find("div[role='option']").eq(0).should("not.contain", "adres in Rotterdam");
    cy.get("dso-autosuggest.hydrated").find("div[role='option']").eq(1).should("contain", "adres in Rotterdam");
  });

  it("should show suggestions on focus by keyboard with more than one result", { browser: "!firefox" }, () => {
    cy.get("dso-autosuggest").should("have.class", "hydrated");
    cy.get("input").focus().type("rotterdam");
    cy.get("dso-autosuggest.hydrated")
      .find(".listbox-container")
      .should("have.css", "--_dso-autosuggest-max-block-size");
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("be.visible");
    cy.realPress(["Shift", "Tab"]);
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
    cy.realPress("Tab");
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("be.visible");
    cy.get("dso-autosuggest.hydrated").find("div[role='option']").should("have.length", 10);
  });

  it("should not show suggestions on focus by keyboard with one result", { browser: "!firefox" }, () => {
    cy.get("dso-autosuggest").should("have.class", "hydrated");
    cy.get("input").focus().type("rotterdamse rijweg 15A");
    cy.get("dso-autosuggest.hydrated")
      .find(".listbox-container")
      .should("have.css", "--_dso-autosuggest-max-block-size");
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("be.visible");
    cy.realPress(["Shift", "Tab"]);
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
    cy.realPress("Tab");
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
  });

  it("should show suggestions on focus by mouse with more than one result", () => {
    cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
    waitForAutosuggestOptions(10);
    cy.get("body").click("bottomRight", { force: true });
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
    cy.get("input").click();
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("be.visible");
    cy.get("dso-autosuggest.hydrated").find("div[role='option']").should("have.length", 10);
  });

  it("should not show suggestions on focus by mouse with one result", () => {
    cy.get("dso-autosuggest.hydrated input").focus().type("rotterdamse rijweg 15A");
    waitForAutosuggestOptions(1);
    cy.get("body").click("bottomRight", { force: true });
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
    cy.get("input").click();
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
  });

  it("escape should not emit dsoChange event", { browser: "!firefox" }, () => {
    cy.get("dso-autosuggest.hydrated").then((c) => {
      c.get(0).addEventListener("dsoSelect", cy.stub().as("dsoSelect"));
    });
    cy.get("dso-autosuggest.hydrated input").focus().type("rot");
    getVisibleAutosuggestListbox();
    cy.realPress("Escape");
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
    cy.get("input").type("{enter}");
    cy.get("@dsoSelect").should("not.have.been.called");
  });

  it("should not emit dsoSearch event on suggestion select with mouse click", () => {
    cy.get("dso-autosuggest.hydrated").then((c) => {
      c.get(0).addEventListener("dsoSearch", cy.stub().as("dsoSearch"));
    });
    cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
    getVisibleAutosuggestListbox().find("div[role='option']").eq(0).trigger("mouseenter").click();
    cy.get("@dsoSearch").should("not.have.been.called");
  });

  it("should not emit dsoSearch event on suggestion select with enter", { browser: "!firefox" }, () => {
    cy.get("dso-autosuggest.hydrated").then((c) => {
      c.get(0).addEventListener("dsoSearch", cy.stub().as("dsoSearch"));
    });
    cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
    waitForAutosuggestOptions(10);
    cy.realPress("ArrowDown");
    cy.realPress("ArrowDown");
    cy.realPress("ArrowDown");
    cy.get("dso-autosuggest.hydrated").find("div[role='option']").eq(2).should("have.attr", "aria-selected", "true");
    cy.get("input").type("{enter}");
    cy.get("@dsoSearch").should("not.have.been.called");
  });

  it("should emit dsoSearch event on enter in input", () => {
    cy.get("dso-autosuggest.hydrated").then((c) => {
      c.get(0).addEventListener("dsoSearch", cy.stub().as("dsoSearch"));
    });
    cy.get("input").focus().type("rotterdam{enter}");
    cy.get("@dsoSearch").should("have.been.calledOnce").its("firstCall.args.0.detail").should("equal", "rotterdam");
  });

  it("should pass supplied object to dsoSelect event", () => {
    cy.get("dso-autosuggest.hydrated").then((c) => {
      c.get(0).addEventListener("dsoSelect", cy.stub().as("selected"));
    });
    cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
    waitForAutosuggestOptions(10);
    getVisibleAutosuggestListbox().find("div[role='option']").eq(3).trigger("mouseenter").click();
    cy.get("@selected").should("have.been.calledWithMatch", {
      detail: {
        type: "adres in Rotterdam",
        value: "Rotterdamse Rijweg 1A, 3043BE Rotterdam",
        item: 123,
      },
    });
  });

  it("should show progress indicator when loading attribute is set", () => {
    cy.get("dso-autosuggest.hydrated").invoke("attr", "loading", true);
    cy.get("dso-autosuggest.hydrated input").focus().type("ams");
    cy.get("dso-autosuggest.hydrated").find("dso-progress-indicator").should("be.visible");
    cy.get("dso-autosuggest.hydrated").find("[aria-live='polite']").should("contain.text", "Een moment geduld.");
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
  });

  it("should remove progress indicator when loading attribute is removed", () => {
    cy.get("dso-autosuggest.hydrated").invoke("attr", "loading", true);
    cy.get("dso-autosuggest.hydrated input").focus().type("ams");
    cy.get("dso-autosuggest.hydrated").its("0.suggestions").should("have.length", 20);
    cy.get("dso-autosuggest.hydrated").find("dso-progress-indicator").should("be.visible");
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
    cy.get("dso-autosuggest.hydrated").invoke("attr", "loading", false);
    cy.get("dso-progress-indicator").should("not.exist");
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("be.visible");
  });

  it("should show progress indicator with custom label when loadingLabel attribute is set", () => {
    cy.get("dso-autosuggest.hydrated").invoke("attr", "loading", true);
    cy.get("dso-autosuggest.hydrated").invoke("attr", "loading-label", "Patience");
    cy.get("dso-autosuggest.hydrated input").focus().type("ams");
    cy.get("dso-autosuggest.hydrated").find("dso-progress-indicator").should("be.visible");
    cy.get("dso-autosuggest.hydrated")
      .find("dso-progress-indicator")
      .shadow()
      .find(".dso-progress-indicator-label")
      .should("be.visible")
      .contains("Patience");
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
  });

  it("should delay progress indicator when loadingDelayed is set", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-autosuggest--example&args=loadingDelayed:1000");
    cy.get("input")
      .focus()
      .type("ams")
      .wait(200)
      .get("dso-autosuggest.hydrated")
      .invoke("attr", "loading", true)
      .find("dso-progress-indicator")
      .should("not.exist")
      .wait(1000)
      .get("dso-autosuggest.hydrated")
      .find("dso-progress-indicator")
      .should("be.visible")
      .wait(1500)
      .get("dso-autosuggest.hydrated")
      .invoke("attr", "loading", false)
      .find("dso-progress-indicator")
      .should("not.exist");
  });

  it("should show not found text in Dutch when no results are found", () => {
    cy.get("dso-autosuggest.hydrated input").focus().type("akjehfowef");
    getVisibleAutosuggestListbox();
    cy.get("dso-autosuggest.hydrated")
      .find("div[role='listbox'] div span mark")
      .should("be.visible")
      .contains("akjehfowef");
    cy.get("dso-autosuggest.hydrated")
      .find("div[role='listbox'] div span")
      .should("be.visible")
      .contains("is niet gevonden.");

    cy.matchImageSnapshot({ clip: { x: 0, y: 0, width: 1000, height: 150 } });
  });

  it("should show not found text in English when no results are found", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-autosuggest--example&globals=locale:en");
    cy.get("dso-autosuggest.hydrated input").focus().type("akjehfowef");
    getVisibleAutosuggestListbox();
    cy.get("dso-autosuggest.hydrated")
      .find("div[role='listbox'] div span mark")
      .should("be.visible")
      .contains("akjehfowef");
    cy.get("dso-autosuggest.hydrated")
      .find("div[role='listbox'] div span")
      .should("be.visible")
      .contains("was not found.");

    cy.matchImageSnapshot({ clip: { x: 0, y: 0, width: 1000, height: 150 } });
  });

  it("should escape special characters (only once)", () => {
    cy.get("dso-autosuggest.hydrated input").focus().type("'hardee");
    cy.get("dso-autosuggest.hydrated")
      .find("div[role='listbox'] div span mark")
      .should("be.visible")
      .contains("'hardee");
  });

  it("should show custom not found text when notFoundLabel attribute is set and no results are found", () => {
    cy.get("dso-autosuggest.hydrated").invoke("attr", "not-found-label", "Er zijn geen resultaten gevonden.");
    cy.get("dso-autosuggest.hydrated input").focus().type("akjehfowef");
    getVisibleAutosuggestListbox();
    cy.get("dso-autosuggest.hydrated")
      .find("div[role='listbox'] div span")
      .should("be.visible")
      .contains("Er zijn geen resultaten gevonden.");
  });

  it("should hide listbox when there is no input value", () => {
    cy.get("dso-autosuggest.hydrated input").focus().type("akjehfowef");
    getVisibleAutosuggestListbox().find("mark").should("have.text", "akjehfowef");
    cy.get("dso-autosuggest.hydrated input").focus().clear();
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
    cy.get("dso-autosuggest.hydrated input").focus().type("ams");
    getVisibleAutosuggestListbox().find("div[role='option']").first().should("contain", "Amsterdam");
    cy.get("dso-autosuggest.hydrated input").focus().clear();
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
  });

  it('should not show "not found" when suggestions are null', () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-autosuggest--minimal-3-characters");

    cy.get("#suggestions-demo")
      .as("pre")
      .should("have.text", "null")
      .get("input")
      .focus()
      .type("ddd")
      .get("dso-autosuggest.hydrated")
      .find("div[role='listbox']")
      .should("be.visible")
      .get("@pre")
      .should("have.text", "[]")
      .get("input")
      .focus()
      .realPress("Backspace")
      .get("dso-autosuggest.hydrated")
      .find("div[role='listbox']")
      .should("not.exist")
      .get("@pre")
      .should("have.text", "null");
  });

  it("should include type and extras in the accessible name of an option", () => {
    cy.get("dso-autosuggest.hydrated input").focus().type("omgevingsplan groningen");
    cy.get("dso-autosuggest.hydrated").find("div[role='option']").first().should("not.have.attr", "aria-label");
    cy.get("dso-autosuggest.hydrated")
      .find("div[role='option']")
      .first()
      .should(
        "have.text",
        "Omgevingsplan gemeente Groningen omgevingsplan (omgevingswet) In werking vanaf 01-01-2024 gemeente Groningen /akn/nl/act/gm0014/2020/omgevingsplan",
      );
    cy.dsoCheckA11y("dso-autosuggest.hydrated");
  });

  it("should mark suggestion based on consumer provided AutosuggestMarkItems", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-autosuggest--with-provided-mark-function");

    cy.get("dso-autosuggest.hydrated input").focus().type("gro");
    waitForAutosuggestOptions(2);

    cy.get("dso-autosuggest.hydrated")
      .find("div[role='option'] .suggestion-row .value")
      .should("contain", "evingsplan gemeente Groningen");

    cy.get("dso-autosuggest.hydrated").find("div[role='option'] .suggestion-row .value mark").should("contain", "Omg");

    cy.get("dso-autosuggest.hydrated")
      .find("div[role='option'] .suggestion-row .type")
      .should("contain", "evingsplan (")
      .and("contain", "evingswet)");
    cy.get("dso-autosuggest.hydrated").find("div[role='option'] .suggestion-row .type mark").should("contain", "omg");

    cy.get("dso-autosuggest.hydrated")
      .find("div[role='option'] .suggestion-row .extra")
      .should("contain", "Ontwerp ")
      .and("contain", "01-2024");
    cy.get("dso-autosuggest.hydrated").find("div[role='option'] .suggestion-row .extra mark").should("contain", "18-");

    cy.get("dso-autosuggest.hydrated")
      .find("div[role='option'] .suggestion-row .extra")
      .should("contain", "gemeente Gron")
      .and("contain", "en");
    cy.get("dso-autosuggest.hydrated").find("div[role='option'] .suggestion-row .extra mark").should("contain", "ing");

    cy.get("dso-autosuggest.hydrated")
      .find("div[role='option'] .suggestion-row .extra")
      .should("contain", "/akn/nl/act/gm0014/2020/")
      .and("contain", "evingsplan");
    cy.get("dso-autosuggest.hydrated").find("div[role='option'] .suggestion-row .extra mark").should("contain", "omg");
  });

  describe("in a narrow container", () => {
    beforeEach(() => {
      cy.visit("http://localhost:45000/iframe.html?id=core-autosuggest--with-provided-mark-function");
    });

    it("shows type and extras below the value at a viewport of 320px", () => {
      cy.viewport(320, 660);
      cy.get("input").focus().type("gro");
      waitForAutosuggestListboxLayout();
      cy.get("dso-autosuggest.hydrated")
        .find("div[role='option']")
        .should(($options) => {
          $options.each((_, option) => {
            expect(option.scrollWidth).to.be.at.most(option.clientWidth);
          });
        });
      cy.matchImageSnapshot({ capture: "viewport" });
    });

    it("follows the width of the container instead of the viewport", () => {
      cy.get("#storybook-root").invoke("css", "inline-size", "480px");
      cy.get("input").focus().type("gro");
      waitForAutosuggestListboxLayout();
      cy.matchImageSnapshot({ capture: "viewport" });
    });
  });

  it("should limit the block-size of the listbox-container to 10 items", () => {
    cy.get("input").focus().type("sugg");
    waitForAutosuggestListboxLayout();
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("be.visible");
    cy.matchImageSnapshot();
  });

  it("should limit the block-size of the listbox-container to the available block-size within viewport", () => {
    cy.viewport(1000, 338);
    cy.get("dso-autosuggest.hydrated input").focus().type("sugg");
    waitForAutosuggestListboxLayout();
    cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("be.visible");
    cy.matchImageSnapshot();
  });

  describe("click propagation", () => {
    beforeEach(() => {
      const documentClickSpy = cy.stub().as("documentClick");
      cy.document().then((doc) => doc.addEventListener("click", documentClickSpy));
    });

    it("option click propagates to document when stopPropagation is disabled (verifies click-through bug scenario)", () => {
      cy.window().then((win) => {
        cy.stub(win.Event.prototype, "stopPropagation");
      });

      cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
      getVisibleAutosuggestListbox().find("div[role='option']").eq(0).trigger("mouseenter").realClick();

      cy.get("@documentClick").should("have.been.called");
    });

    it("option click should not propagate to document (regression for click-through bug)", () => {
      cy.get("dso-autosuggest.hydrated input").focus().type("rotterdam");
      getVisibleAutosuggestListbox().find("div[role='option']").eq(0).trigger("mouseenter").click();

      cy.get("@documentClick").should("not.have.been.called");
    });
  });

  describe("with grouped items", () => {
    beforeEach(() => {
      cy.visit("http://localhost:45000/iframe.html?id=core-autosuggest--suggestion-groups");
      cy.injectAxe();
    });

    it("shows suggestions after input", () => {
      cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
      cy.dsoCheckA11y("dso-autosuggest.hydrated");
      cy.get("dso-autosuggest.hydrated input").focus().type("groep");
      waitForAutosuggestListboxLayout();
      cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("be.visible");
      cy.get("dso-autosuggest.hydrated").find("div[role='group']").should("have.length", 2);
      cy.get("dso-autosuggest.hydrated").find("div[role='option']").should("have.length", 12);
      cy.get("dso-autosuggest.hydrated")
        .find(".listbox-container")
        .shadow()
        .find(".dso-scroll-container")
        .should("have.class", "dso-scroll-top");
      cy.dsoCheckA11y("dso-autosuggest.hydrated", {
        rules: {
          // The combobox keeps focus and scrolls its active descendant into view.
          "scrollable-region-focusable": { enabled: false },
        },
      });

      // Take the entire page, otherwise the list of suggestions will not be snapped
      cy.matchImageSnapshot();
    });

    it("keeps focus on the combobox while scrolling the active option into view", { browser: "!firefox" }, () => {
      cy.get("dso-autosuggest.hydrated input").focus().type("groep");
      waitForAutosuggestOptions(12);
      waitForAutosuggestListboxLayout();

      for (let i = 0; i < 12; i++) {
        cy.realPress("ArrowDown");
      }

      cy.get("dso-autosuggest.hydrated input").should("be.focused");
      cy.get("dso-autosuggest.hydrated").should(($autosuggest) => {
        const input = $autosuggest.find("input").get(0);
        const option = $autosuggest.find("div[role='option']").get(11);
        const scrollContainer = $autosuggest[0]
          .querySelector(".listbox-container")
          ?.shadowRoot?.querySelector<HTMLElement>(".dso-scroll-container");
        const optionRect = option?.getBoundingClientRect();
        const scrollContainerRect = scrollContainer?.getBoundingClientRect();

        expect(option).to.not.equal(undefined);
        expect(scrollContainer).to.not.equal(null);
        expect(scrollContainer).to.not.equal(undefined);
        expect(option?.getAttribute("aria-selected")).to.equal("true");
        expect(input?.getAttribute("aria-activedescendant")).to.equal(option?.id);
        expect(scrollContainer?.scrollTop).to.be.greaterThan(0);
        expect(optionRect?.top).to.be.at.least(scrollContainerRect?.top);
        expect(optionRect?.bottom).to.be.at.most(scrollContainerRect?.bottom);
      });
    });

    it("ArrowDown selects first option", { browser: "!firefox" }, () => {
      cy.get("dso-autosuggest.hydrated input").focus().type("groep");
      waitForAutosuggestOptions(12);
      cy.realPress("ArrowDown");
      cy.get("dso-autosuggest.hydrated").find("div[role='option']").eq(0).should("have.attr", "aria-selected", "true");
    });

    it("ArrowUp selects last option", { browser: "!firefox" }, () => {
      cy.get("dso-autosuggest.hydrated input").focus().type("groep");
      waitForAutosuggestOptions(12);
      cy.realPress("ArrowUp");
      cy.get("dso-autosuggest.hydrated").find("div[role='option']").eq(11).should("have.attr", "aria-selected", "true");
    });

    it("ArrowDown and ArrowUp skips group labels", () => {
      cy.get("dso-autosuggest.hydrated input").focus().type("groep");
      waitForAutosuggestOptions(12);
      cy.realPress("ArrowDown");
      cy.realPress("ArrowDown");
      cy.realPress("ArrowDown");
      cy.realPress("ArrowDown");
      cy.get("dso-autosuggest.hydrated").find("div[role='option']").eq(3).should("have.attr", "aria-selected", "true");
      cy.realPress("ArrowUp");
      cy.get("dso-autosuggest.hydrated").find("div[role='option']").eq(2).should("have.attr", "aria-selected", "true");
    });
  });

  describe("Inside Search Bar", () => {
    beforeEach(() => {
      cy.visit("http://localhost:45000/iframe.html?id=core-autosuggest--in-searchbar");
    });

    it("should close suggestions when focus leaves the text input via Tab", { browser: "!firefox" }, () => {
      cy.get("dso-autosuggest.hydrated input").focus().type("ro");
      waitForAutosuggestOptions(12);

      cy.realPress("Tab");
      cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");
    });

    it("should reopen suggestions when focus returns to the text input", { browser: "!firefox" }, () => {
      cy.get("dso-autosuggest.hydrated input").focus().type("ro");
      waitForAutosuggestOptions(12);
      cy.realPress("Tab");
      cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");

      cy.realPress(["Shift", "Tab"]);
      cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("be.visible");
    });

    it("ignores arrow keys outside its own Search Bar", { browser: "!firefox" }, () => {
      cy.get("dso-autosuggest.hydrated input").focus().type("ro");
      waitForAutosuggestOptions(12);
      cy.realPress("Tab");
      cy.get("dso-autosuggest.hydrated [role='listbox']").should("not.exist");

      cy.document().then((document) => {
        document.body.appendChild(document.createElement("button")).id = "outside-button";
      });
      cy.get("#outside-button").focus().should("have.focus");

      for (const key of ["ArrowDown", "ArrowUp"] as const) {
        cy.realPress(key);
        cy.get("#outside-button").should("have.focus");
        cy.get("dso-autosuggest.hydrated [role='listbox']").should("not.exist");
      }
    });

    it(
      "should move focus to the text input and highlight the first suggestion on ArrowDown from a Search Bar button",
      { browser: "!firefox" },
      () => {
        cy.get("dso-autosuggest.hydrated input").focus().type("ro");
        waitForAutosuggestOptions(12);

        cy.realPress("Tab");
        cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("not.exist");

        cy.realPress("ArrowDown");
        cy.focused().should("have.attr", "role", "combobox");
        cy.get("dso-autosuggest.hydrated").find("div[role='listbox']").should("be.visible");
        cy.get("dso-autosuggest.hydrated")
          .find("div[role='option']")
          .eq(0)
          .should("have.attr", "aria-selected", "true");
      },
    );
  });
});

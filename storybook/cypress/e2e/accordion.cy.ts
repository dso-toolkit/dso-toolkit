import { IconAlias } from "dso-toolkit";

describe("Accordion", () => {
  beforeEach(() => {
    cy.visit("http://localhost:45000/iframe.html?id=core-accordion--default");
  });

  it("emits toggleClick events when user activates handle", () => {
    cy.get("dso-accordion.hydrated")
      .find("dso-accordion-section:nth-child(2)")
      .as("accordionSection")
      .then(($accordionSection) => {
        $accordionSection.on("dsoToggleClick", cy.stub().as("dsoToggleClick"));
      })
      .shadow()
      .find(".dso-section-handle")
      .click()
      .get("@dsoToggleClick")
      .should("be.calledOnce")
      .invoke("getCalls")
      .invoke("at", -1)
      .its("args.0.detail")
      .as("detail")
      .its("open")
      .should("eq", true)
      .get("@detail")
      .its("originalEvent")
      .should("exist");
  });

  it("emits dsoAnimationEnd events when user activates handle", () => {
    cy.get("dso-accordion.hydrated")
      .find("dso-accordion-section:nth-child(2)")
      .as("accordionSection")
      .invoke("prop", "open")
      .should("equal", false)
      .get("@accordionSection")
      .shadow()
      .find("dso-expandable")
      .should("have.class", "dso-animate-ready")
      .get("@accordionSection")
      .then(($accordionSection) => {
        $accordionSection.on("dsoAnimationEnd", cy.stub().as("dsoAnimationEnd"));
      })
      .shadow()
      .find(".dso-section-handle")
      .click()
      .get("@accordionSection")
      .invoke("prop", "open", true)
      .get("@dsoAnimationEnd")
      .should("be.calledOnce")
      .invoke("getCalls")
      .invoke("at", -1)
      .its("args.0.detail")
      .as("detail")
      .its("open")
      .should("equal", true)
      .get("@detail")
      .its("scrollIntoView")
      .should("exist");
  });

  it("should be accessible", () => {
    cy.injectAxe();
    cy.dsoCheckA11y("dso-accordion.hydrated");

    cy.get("dso-accordion.hydrated, dso-accordion-section.hydrated")
      .should("exist")
      .get("dso-accordion.hydrated")
      .matchImageSnapshot();
  });

  describe("Unbreakable content", () => {
    const longUrl =
      "https://www.example.nl/een/heel/lange/url/zonder/spaties/die/niet/kan/afbreken/regels-op-de-kaart/documenten";

    beforeEach(() => {
      cy.get("dso-accordion.hydrated")
        .invoke("css", "width", "320px")
        .find("dso-accordion-section:nth-child(3)")
        .as("section")
        .invoke("prop", "open", true);
    });

    const assertWidth = (content: string) => {
      cy.get("@section")
        .invoke("append", content)
        .shadow()
        .find("dso-expandable")
        .shadow()
        .find(".slot-container")
        .should(($slotContainer) => expect($slotContainer[0]?.offsetWidth).to.be.at.most(320));
    };

    it("keeps a wide table from widening the expandable", () => {
      assertWidth(`
      <table style="width: 600px;">
        <tr><td>Brede tabelcel die de container niet mag opduwen</td></tr>
      </table>
    `);
    });

    it("keeps a long URL within the expandable", () => {
      assertWidth(`<p>${longUrl}</p>`);
    });

    it("keeps a long URL in a closed nested section within the expandable", () => {
      assertWidth(`<dso-accordion>
        <dso-accordion-section handle-title="Nested"><p>${longUrl}</p></dso-accordion-section>
      </dso-accordion>`);
    });
  });

  it("should render handle as <a> when handleUrl is set", () => {
    const href = "#hekkie";

    cy.get("dso-accordion.hydrated")
      .find("dso-accordion-section")
      .first()
      .as("dsoAccordionSection")
      .shadow()
      .find(".dso-section-handle > button")
      .should("exist")
      .get("@dsoAccordionSection")
      .invoke("attr", "handle-url", href)
      .shadow()
      .find(".dso-section-handle > a")
      .should("have.attr", "href", href);
  });

  it("should render the correct heading element", () => {
    const headings = ["h2", "h3", "h4", "h5"];

    headings.forEach((heading) => {
      cy.get("dso-accordion.hydrated")
        .find("dso-accordion-section")
        .first()
        .invoke("attr", "heading", heading)
        .as("dsoAccordionSection")
        .shadow()
        .find(`${heading}.dso-section-handle`)
        .should("exist");
    });
  });

  it("should render state icon and text", () => {
    const statusMap: Record<string, { text: string; icon: IconAlias }> = {
      success: { text: "succes:", icon: "status-success" },
      info: { text: "info:", icon: "status-info-solid" },
      warning: { text: "waarschuwing:", icon: "status-warning" },
      error: { text: "fout:", icon: "status-error" },
    };

    Object.entries(statusMap).forEach(([key, entry]) => {
      cy.get("dso-accordion.hydrated")
        .find("dso-accordion-section")
        .first()
        .invoke("attr", "status", key)
        .shadow()
        .find(".dso-section-handle > button, .dso-section-handle > a")
        .as("dsoAccordionHandle")
        .find("span.sr-only")
        .should("contain.text", entry.text)
        .get("@dsoAccordionHandle")
        .find(".dso-section-handle-addons dso-icon")
        .should("have.prop", "icon", entry.icon);
    });
  });

  it("should render statusDescription", () => {
    const statusDescription = "5 van 8 antwoorden beantwoord";

    cy.get("dso-accordion.hydrated")
      .find("dso-accordion-section")
      .first()
      .as("accordionSection")
      .invoke("attr", "status-description", statusDescription)
      .shadow()
      .find(".dso-section-handle .dso-status")
      .should("contain.text", statusDescription);

    cy.get("@accordionSection").matchImageSnapshot(`${Cypress.currentTest.title} -- status description`);
  });

  it("should render the handle correctly in reverseAlign mode", () => {
    cy.get("dso-accordion.hydrated")
      .as("dsoAccordion")
      .find("dso-accordion-section")
      .shadow()
      .find(".dso-section-handle > button, .dso-section-handle > a")
      .as("dsoAccordionHandle")
      .find("dso-icon:first-child")
      .should("exist")
      .get("@dsoAccordion")
      .invoke("prop", "reverseAlign")
      .should("eq", false)
      .get("@dsoAccordion")
      .invoke("attr", "reverse-align", "")
      .invoke("prop", "reverseAlign")
      .should("eq", true)
      .get("@dsoAccordionHandle")
      .children("dso-icon")
      .should("not.exist")
      .get("@dsoAccordionHandle")
      .find(".dso-section-handle-addons")
      .children("dso-icon")
      .should("exist");

    cy.get("@dsoAccordion").matchImageSnapshot(`${Cypress.currentTest.title} -- reverse-align mode`);
  });

  it("should focus handle element with AccordionSection.focusHandle()", () => {
    cy.get("dso-accordion-section")
      .invoke("get", 0)
      .as("section")
      .invoke("focusHandle")
      .get("@section")
      .should("have.focus");
  });

  it("should show a label on an AccordionSection", () => {
    cy.get("dso-accordion")
      .find("dso-accordion-section:nth-child(2)")
      .as("accordionSection")
      .invoke("prop", "labelStatus", null)
      .invoke("prop", "label", null)
      .shadow()
      .find("dso-label")
      .should("not.exist")
      .get("@accordionSection")
      .invoke("prop", "labelStatus", "warning")
      .invoke("prop", "label", "Bepaald")
      .shadow()
      .find("dso-label")
      .as("dso-label")
      .should("exist")
      .and("have.text", "Bepaald")
      .get("@dso-label")
      .shadow()
      .find(".dso-label.dso-label-warning")
      .should("exist");
  });

  it("should render renvooi in the section-handle", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-accordion--compact-black");

    cy.get("dso-accordion.hydrated")
      .find("dso-accordion-section:nth-child(2)")
      .as("accordionSection")
      .shadow()
      .find("dso-renvooi")
      .shadow()
      .find("span.text")
      .should("exist")
      .get("@accordionSection")
      .invoke("prop", "handleTitle", { toegevoegd: "Dit is toegevoegde tekst" })
      .shadow()
      .find("dso-renvooi")
      .shadow()
      .find("ins")
      .should("exist")
      .and("have.text", "Dit is toegevoegde tekst");

    cy.get("@accordionSection").matchImageSnapshot(`${Cypress.currentTest.title} -- toegevoegde tekst`);

    cy.get("@accordionSection")
      .invoke("prop", "handleTitle", { verwijderd: "Dit is verwijderde tekst" })
      .shadow()
      .find("dso-renvooi")
      .shadow()
      .find("del")
      .should("exist")
      .and("have.text", "Dit is verwijderde tekst");

    cy.get("@accordionSection").matchImageSnapshot(`${Cypress.currentTest.title} -- verwijderde tekst`);

    cy.get("@accordionSection")
      .invoke("prop", "handleTitle", { was: "Dit was de tekst", wordt: "Dit is de tekst" })
      .shadow()
      .find("dso-renvooi")
      .shadow()
      .find("del")
      .should("exist")
      .and("have.text", "Dit was de tekst")
      .get("@accordionSection")
      .shadow()
      .find("dso-renvooi")
      .shadow()
      .find("ins")
      .should("exist")
      .and("have.text", "Dit is de tekst");

    cy.get("@accordionSection").matchImageSnapshot(`${Cypress.currentTest.title} -- was wordt`);

    cy.get("@accordionSection")
      .invoke("prop", "handleTitle", [
        { was: "Dit was de tekst", wordt: "Dit is de tekst" },
        {
          toegevoegd: "Nog meer toegevoegde tekst",
        },
      ])
      .shadow()
      .find("dso-renvooi")
      .should("exist")
      .shadow()
      .find("del")
      .and("have.text", "Dit was de tekst")
      .get("@accordionSection")
      .shadow()
      .find("dso-renvooi")
      .shadow()
      .find("ins")
      .eq(0)
      .should("exist")
      .and("have.text", "Dit is de tekst")
      .get("@accordionSection")
      .shadow()
      .find("dso-renvooi")
      .shadow()
      .find("ins")
      .eq(1)
      .should("exist")
      .and("have.text", "Nog meer toegevoegde tekst");

    cy.get("@accordionSection").matchImageSnapshot(`${Cypress.currentTest.title} -- was wordt toegevoegd`);
  });

  it("should render wijzigactie in the section", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-accordion--compact-black");

    cy.get("dso-accordion.hydrated")
      .find("dso-accordion-section:nth-child(1)")
      .as("accordionSection")
      .invoke("prop", "wijzigactie", "voegtoe")
      .should("have.class", "dso-accordion-wijzigactie-voegtoe")
      .matchImageSnapshot(`${Cypress.currentTest.title} -- Toegevoegd`)
      .get("@accordionSection")
      .invoke("prop", "wijzigactie", "verwijder")
      .should("have.class", "dso-accordion-wijzigactie-verwijder")
      .matchImageSnapshot(`${Cypress.currentTest.title} -- Verwijderd`);
  });

  describe("Nested", () => {
    it("shows a nested accordion", () => {
      cy.visit("http://localhost:45000/iframe.html?id=core-accordion--nested");

      cy.get("dso-accordion.hydrated:has(dso-accordion.hydrated) > dso-accordion-section:nth-child(2)")
        .shadow()
        .find("h2")
        .should("exist")
        .and("be.visible")
        .and("have.css", "background-color", "rgb(139, 74, 106)")
        .get("dso-accordion.hydrated:has(dso-accordion.hydrated)")
        .matchImageSnapshot();
    });
  });

  describe("Animated From Group Section", () => {
    beforeEach(() => {
      cy.visit("http://localhost:45000/iframe.html?id=core-accordion--animated-form-group-sections");

      cy.get("dso-accordion.hydrated")
        .find("dso-accordion-section:nth-child(2)")
        .as("accordionSection")
        .then(($accordionSection) => {
          $accordionSection.on("dsoAnimationStart", cy.stub().as("dsoAnimationStart"));
          $accordionSection.on("dsoAnimationEnd", cy.stub().as("dsoAnimationEnd"));
        });
    });

    it("should not trigger 'dsoAnimationStart' and 'dsoAnimationEnd' on accordion section", () => {
      cy.get("@accordionSection").find("#eigenaar-verzoek-radio-1").click();

      cy.get("@dsoAnimationStart").should("not.be.calledOnce");

      cy.get("@accordionSection").find("#eigenaar-verzoek-radio-2").click();

      cy.get("@dsoAnimationEnd").should("not.be.calledOnce");
    });
  });

  describe("Activatable", () => {
    beforeEach(() => {
      cy.visit("http://localhost:45000/iframe.html?id=core-accordion--activatable");

      cy.get("dso-accordion.hydrated")
        .find("dso-accordion-section:nth-child(2)")
        .as("accordionSection")
        .then(($accordionSection) => {
          $accordionSection.on("dsoActiveChange", cy.stub().as("dsoActiveChange"));
        });
    });

    it("shows a Slide Toggle", () => {
      cy.get("@accordionSection").shadow().find("dso-slide-toggle").should("exist");

      cy.get("dso-accordion.hydrated").should("exist").and("be.visible").matchImageSnapshot();
    });

    it("does not show a Slide Toggle", () => {
      cy.get("@accordionSection")
        .invoke("prop", "activatable", "false")
        .shadow()
        .find("dso-slide-toggle")
        .should("not.exist");
    });

    it("emits dsoActiveChange with current true and next false", () => {
      cy.get("@accordionSection")
        .shadow()
        .find("dso-slide-toggle")
        .should("exist")
        .click()
        .get("@dsoActiveChange")
        .should("be.calledOnce")
        .invoke("getCalls")
        .invoke("at", -1)
        .its("args.0.detail")
        .as("detail")
        .its("current")
        .should("be.true")
        .get("@detail")
        .its("next")
        .should("be.false")
        .get("@detail")
        .its("originalEvent")
        .should("exist");
    });

    it("emits dsoActiveChange with current false and next true", () => {
      cy.get("@accordionSection")
        .invoke("prop", "active", "false")
        .shadow()
        .find("dso-slide-toggle")
        .should("exist")
        .click()
        .get("@dsoActiveChange")
        .should("be.calledOnce")
        .invoke("getCalls")
        .invoke("at", -1)
        .its("args.0.detail")
        .as("detail")
        .its("current")
        .should("be.false")
        .get("@detail")
        .its("next")
        .should("be.true")
        .get("@detail")
        .its("originalEvent")
        .should("exist");
    });
  });

  describe("Compact", () => {
    beforeEach(() => {
      cy.visit("http://localhost:45000/iframe.html?id=core-accordion--compact");
    });

    it("renders every section in the variant of the accordion", () => {
      cy.get("dso-accordion.hydrated")
        .find("dso-accordion-section")
        .then(($sections) => {
          // Bewust zonder retry: de variant moet al bij de eerste render aanwezig zijn.
          expect($sections).to.have.length.greaterThan(0);
          $sections.each((_, section) => {
            expect(section).to.have.class("dso-accordion-compact");
            expect(section).not.to.have.attr("hidden");
          });
        });
    });

    it("shows h2, h3 and h4 with color: colors.grijs-90", () => {
      cy.injectAxe();
      cy.dsoCheckA11y("dso-accordion.hydrated");

      cy.get("dso-accordion.hydrated").matchImageSnapshot({ failureThreshold: 0 });
    });
  });

  ["compact", "compact-black"].forEach((variant) => {
    describe(`Nested ${variant}`, () => {
      beforeEach(() => {
        cy.visit(`http://localhost:45000/iframe.html?id=core-accordion--nested-compact-black&args=variant:${variant}`);
      });

      it("hides the bottom border of the last nested section only when the nested accordion is the last element", () => {
        cy.get("dso-accordion.hydrated").first().children("dso-accordion-section").as("sections");

        cy.get("@sections")
          .eq(0)
          .children("dso-accordion")
          .children("dso-accordion-section")
          .last()
          .should("have.class", `dso-accordion-${variant}`)
          .and("have.css", "border-bottom-style", "none");

        cy.get("@sections")
          .eq(1)
          .children("dso-accordion")
          .children("dso-accordion-section")
          .last()
          .should("have.class", `dso-accordion-${variant}`)
          .and("have.css", "border-bottom-style", "solid");

        cy.get("dso-accordion.hydrated").first().matchImageSnapshot();
      });

      it("places the last nested section directly on the bottom border when the nested accordion is the last element", () => {
        cy.get("dso-accordion.hydrated").first().children("dso-accordion-section").as("sections");

        [0, 1].forEach((index) => {
          cy.get("@sections")
            .eq(index)
            .should(($section) => {
              const section = $section[0];
              const nestedAccordion = section.querySelector(":scope > dso-accordion");

              if (!nestedAccordion) {
                throw new Error("nested dso-accordion not found");
              }

              const gap = section.getBoundingClientRect().bottom - nestedAccordion.getBoundingClientRect().bottom;

              if (index === 0) {
                expect(gap, "gap below nested accordion as last element").to.be.closeTo(0, 0.5);
              } else {
                expect(gap, "gap below nested accordion followed by rich content").to.be.greaterThan(8);
              }
            });
        });
      });

      it("hides the bottom border of the last nested section when the nested accordion is the last element in a wrapper", () => {
        cy.get("dso-accordion.hydrated").first().children("dso-accordion-section").as("sections");

        cy.get("@sections")
          .eq(0)
          .children("dso-accordion")
          .then(($accordion) => $accordion.wrap("<div>"));

        cy.get("@sections")
          .eq(1)
          .children(":not([slot])")
          .then(($children) => $children.wrapAll("<div>"));

        cy.get("@sections")
          .eq(0)
          .children("div")
          .children("dso-accordion")
          .children("dso-accordion-section")
          .last()
          .should("have.class", `dso-accordion-${variant}`)
          .and("have.css", "border-bottom-style", "none");

        cy.get("@sections")
          .eq(1)
          .children("div")
          .children("dso-accordion")
          .children("dso-accordion-section")
          .last()
          .should("have.class", `dso-accordion-${variant}`)
          .and("have.css", "border-bottom-style", "solid");

        cy.get("@sections")
          .eq(0)
          .then(($section) => {
            const section = $section[0];
            const wrapper = section.querySelector(":scope > div");

            if (!wrapper) {
              throw new Error("wrapper not found");
            }

            const gap = section.getBoundingClientRect().bottom - wrapper.getBoundingClientRect().bottom;

            expect(gap, "gap below wrapped nested accordion as last element").to.be.closeTo(0, 0.5);
          });
      });
    });
  });
});

describe("Accordion - Segmentation", () => {
  it("omits the attachment counter only while using segmentation", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-accordion--segmentation");
    cy.get("dso-accordion.hydrated").first().as("accordion").invoke("prop", "variant", "default");
    cy.get("@accordion").children("dso-accordion-section").first().as("section").invoke("prop", "attachmentCount", 2);
    cy.get("@section").shadow().find("dso-attachments-counter").should("be.visible");

    cy.get("@accordion").invoke("prop", "variant", "segmentation");
    cy.get("@section").should("have.class", "dso-accordion-segmentation");
    cy.get("@section").shadow().find(".dso-section-handle-addons").should("not.exist");
    cy.get("@section").shadow().find("button").realHover().should("have.css", "background-color", "rgb(204, 204, 204)");
    cy.get("@section").shadow().find("dso-attachments-counter").should("not.exist");
    cy.get("@section").invoke("prop", "open", true);
    cy.get("@section").shadow().find("button").should("have.attr", "aria-expanded", "true");
    cy.get("@section").shadow().find("dso-attachments-counter").should("not.exist");

    cy.get("@accordion").invoke("prop", "variant", "default");
    cy.get("@section").shadow().find("dso-attachments-counter").should("be.visible").and("have.prop", "count", 2);
  });

  it("shows the divider only when open and opens content at full width", () => {
    function checkClosedTheme() {
      cy.get("@section").should("have.css", "border-bottom-style", "none");
      cy.get("@heading").should("have.css", "background-color", "rgb(229, 229, 229)");
    }

    function checkOpenTheme() {
      cy.get("@section")
        .should("have.css", "border-bottom-style", "solid")
        .and("have.css", "border-bottom-color", "rgb(204, 204, 204)")
        .and(($section) => {
          expect(parseFloat($section.css("border-bottom-width"))).to.be.closeTo(1, 0.25);
        });
      cy.get("@heading").should("have.css", "background-color", "rgb(229, 229, 229)");
    }

    cy.visit("http://localhost:45000/iframe.html?id=core-accordion--segmentation");
    cy.get("dso-accordion-section.dso-accordion-segmentation").first().as("section");
    cy.get("@section").shadow().find(".dso-section-handle").as("heading");
    cy.get<JQuery<HTMLDsoAccordionSectionElement>>("@section").then(([section]) => {
      section.addEventListener("dsoToggleClick", (event) => (section.open = event.detail.open));
    });
    checkClosedTheme();
    cy.get("@heading").find("button").as("handle").should("have.attr", "aria-expanded", "false");
    cy.get("@handle").focus().realPress("Enter");
    cy.get("@handle").should("be.focused").and("have.attr", "aria-expanded", "true");
    checkOpenTheme();
    cy.get("@section")
      .children("div:not([slot])")
      .should("be.visible")
      .and(($content) => {
        const content = $content[0].getBoundingClientRect();
        const section = $content.closest("dso-accordion-section")[0].getBoundingClientRect();
        expect(content.left).to.be.closeTo(section.left, 0.5);
        expect(content.right).to.be.closeTo(section.right, 0.5);
      })
      .find("p")
      .first()
      .should("be.visible");
    cy.injectAxe();
    cy.dsoCheckA11y("dso-accordion.hydrated");
    cy.get("@handle").realPress("Space");
    cy.get("@handle").should("be.focused").and("have.attr", "aria-expanded", "false");
    cy.get("@section").find("p").first().should("not.be.visible");
  });
});

describe("Accordion", () => {
  describe("With Badge", () => {
    function visitWithBadge(story: "default" | "compact-black") {
      cy.visit(`http://localhost:45000/iframe.html?id=core-accordion--${story}&args=badge:!true`);
      cy.get("dso-accordion.hydrated")
        .find("dso-accordion-section:nth-child(2)")
        .as("section")
        .then(($section) => {
          $section.on("dsoToggleClick", cy.stub().as("dsoToggleClick"));
        });
      cy.get("@section").find('[slot="badge"] dso-badge.hydrated').as("badge");
    }

    beforeEach(() => {
      cy.viewport(360, 640);
    });

    for (const action of ["realClick", "realTouch"] as const) {
      const gesture = action === "realClick" ? "clicking" : "tapping";

      const options = { browser: "!firefox", scrollBehavior: false } as const;

      it(`keeps the badge toggletip open when ${gesture} its text`, options, () => {
        const toggletip = () => cy.get("@badge").shadow().find(".dso-tooltip + .dso-tooltip");
        const textClick = cy.stub();

        if (action === "realTouch") {
          cy.viewport(320, 568);
        }

        visitWithBadge("default");
        cy.document().then((document) => document.fonts.ready);
        cy.get("@badge").shadow().find(".toggletip-button").should("be.visible")[action]();
        toggletip().should("match", ":popover-open").and("have.css", "opacity", "1");
        cy.get("@badge")
          .find('[slot="toggletip"]')
          .as("content")
          .then(($content) => {
            $content.on("click", textClick);
          });
        cy.get("@content")[action]();
        cy.wrap(textClick).should("have.been.calledOnce");
        cy.window().then((win) => new Cypress.Promise((resolve) => win.requestAnimationFrame(() => resolve(null))));
        toggletip().should("match", ":popover-open");
        cy.get("@dsoToggleClick").should("not.have.been.called");
        cy.document().then((document) => document.body.appendChild(document.createElement("button")).focus());
        toggletip().should("not.match", ":popover-open");
      });
    }

    it("does not toggle the section when the badge is clicked", () => {
      visitWithBadge("compact-black");
      cy.get("@badge").should("contain.text", "!").click();
      cy.get("@dsoToggleClick").should("not.be.called");

      cy.get("@section").shadow().find(".dso-section-handle > button").click();
      cy.get("@dsoToggleClick").should("be.calledOnce");

      cy.get("dso-accordion.hydrated").matchImageSnapshot({ failureThreshold: 0 });
    });
  });
});

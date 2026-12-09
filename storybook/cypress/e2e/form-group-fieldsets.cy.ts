function assertUniqueReferences(fieldset: HTMLElement) {
  for (const attribute of ["aria-labelledby", "aria-describedby", "aria-errormessage"]) {
    for (const id of fieldset.getAttribute(attribute)?.split(/\s+/) ?? []) {
      const targets = fieldset.ownerDocument.querySelectorAll(`[id="${CSS.escape(id)}"]`);
      expect(targets, `${attribute}: ${id}`).to.have.length(1);
      expect(fieldset.contains(targets[0])).to.equal(true);
    }
  }
}

describe("Form Group fieldset labels", () => {
  for (const [story, type, label, id] of [
    ["radios", "radio", "Radios", "mijn-radios"],
    ["checkboxes", "checkbox", "Checkboxes", "mijn-checkboxes"],
  ]) {
    const url = `http://localhost:45000/iframe.html?id=html-css-form-group--${story}`;
    const group = `fieldset.form-group.dso-${story}`;

    describe(label, () => {
      it(`names ${story} from the visible label and omits inactive fixed info`, () => {
        cy.visit(`${url}&args=infoFixed:!true`);

        cy.get(group).within(() => {
          cy.root().should("have.attr", "aria-labelledby", `${id}-label`);
          cy.get(`span.control-label#${id}-label`)
            .should("be.visible")
            .and("have.text", label)
            .and("not.have.attr", "aria-hidden");
          cy.root().children("legend").should("not.exist");
          cy.get(`dso-selectable[type="${type}"]`).should("have.length", 3);
          cy.root().should("not.have.attr", "aria-describedby");
          cy.get("dso-info").should("not.exist");
          cy.root().should("not.have.attr", "aria-errormessage");
          cy.get(".dso-message").should("not.exist");
        });
      });

      it(`references help, active fixed info and the rendered error for ${story}`, () => {
        cy.visit(`${url}&args=helpText:Hulp;infoFixed:!true;infoActive:!true;state:invalid`);

        cy.get(group).should(($group) => assertUniqueReferences($group[0]));
        cy.get(group).within(() => {
          cy.root().should("have.attr", "aria-describedby", `${id}-help-text ${id}-info-text`);
          cy.get(`.dso-help-block#${id}-help-text`).should("have.text", "Hulp");
          cy.get(`dso-info#${id}-info-text`).should("have.attr", "fixed");
          cy.get(`dso-info#${id}-info-text`).should("have.attr", "active");
          cy.root().should("have.attr", "aria-errormessage", `${id}-error-text`);
          cy.get(`.dso-message[role="alert"]#${id}-error-text`).should("have.text", "Maak een keuze");
        });
      });

      it(`keeps help but excludes open toggleable info from the ${story} description`, () => {
        cy.visit(`${url}&args=helpText:Hulp;infoActive:!true;state:valid`);

        cy.get(group).within(() => {
          cy.root().should("have.attr", "aria-describedby", `${id}-help-text`);
          cy.get(`.dso-help-block#${id}-help-text`).should("have.text", "Hulp");
          cy.get(`dso-info#${id}-info-text`).should("exist");
          cy.root().should("not.have.attr", "aria-errormessage");
        });
      });
    });
  }

  describe("Static", () => {
    it("associates Geslacht with its static value inside Persoonlijke gegevens", () => {
      cy.visit("http://localhost:45000/iframe.html?id=html-css-form--horizontal-collections");

      cy.get("fieldset.dso-form-group-collection")
        .filter((_, element) => element.querySelector("legend")?.textContent?.trim() === "Persoonlijke gegevens")
        .within(() => {
          cy.contains("fieldset.dso-static span.control-label", /^Geslacht$/)
            .closest("fieldset.dso-static")
            .should(($fieldset) => {
              const labelledBy = $fieldset.attr("aria-labelledby")?.trim() ?? "";
              const label = $fieldset.find("span.control-label");

              expect(labelledBy, "aria-labelledby").not.to.equal("");
              assertUniqueReferences($fieldset[0]);
              expect(label).to.have.length(1);
              expect(Cypress.dom.isVisible(label), "visible group label").to.equal(true);
              expect(label.attr("aria-hidden"), "group label is exposed").to.equal(undefined);
              expect($fieldset[0].ownerDocument.getElementById(labelledBy)).to.equal(label[0]);
              expect(label.text().trim()).to.equal("Geslacht");
              expect($fieldset.children("legend")).to.have.length(0);
              expect($fieldset.find(".dso-field-container").text().trim()).to.equal("Man");
              expect(
                $fieldset.find('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
              ).to.have.length(0);
              expect($fieldset.find("#mijn-geboortedatum")).to.have.length(0);
            });

          cy.get("#mijn-geboortedatum").should("exist");
        });

      cy.get("#mijn-achternaam").focus();
      cy.realPress("Tab");
      cy.document().its("activeElement.id").should("eq", "mijn-geboortedatum");
    });

    it("keeps closed toggleable info out of the group description", () => {
      cy.visit("http://localhost:45000/iframe.html?id=html-css-form-group--static");

      cy.get("fieldset.form-group.dso-static").within(() => {
        cy.get("dso-info-button").should("exist");
        cy.get("dso-info").should("not.exist");
        cy.root().should("not.have.attr", "aria-describedby");
      });
    });

    it("describes active fixed info from the static group only", () => {
      cy.visit(
        "http://localhost:45000/iframe.html?id=html-css-form-group--static&args=infoFixed:!true;infoActive:!true",
      );

      cy.get("fieldset.form-group.dso-static").within(() => {
        cy.root().should("have.attr", "aria-labelledby", "mijn-static-label");
        cy.root().children("legend").should("not.exist");
        cy.get(".dso-label-container > span.control-label#mijn-static-label")
          .should("be.visible")
          .and("have.text", "Kleur van object")
          .and("not.have.attr", "aria-hidden");
        cy.root().should("have.attr", "aria-describedby", "mijn-static-info-text");
        cy.get(".dso-label-container > dso-info#mijn-static-info-text").within(() => {
          cy.root().should("have.attr", "fixed");
          cy.root().should("have.attr", "active");
        });
        cy.get(".dso-field-container").should("not.have.attr", "aria-describedby");
      });
    });

    it("does not reference inactive fixed info", () => {
      cy.visit("http://localhost:45000/iframe.html?id=html-css-form-group--static&args=infoFixed:!true");

      cy.get("fieldset.form-group.dso-static").should("not.have.attr", "aria-describedby");
      cy.get("fieldset.form-group.dso-static dso-info").should("not.exist");
    });

    it("does not use active toggleable info as the group description", () => {
      cy.visit("http://localhost:45000/iframe.html?id=html-css-form-group--static&args=infoActive:!true");

      cy.get("fieldset.form-group.dso-static").should("not.have.attr", "aria-describedby");
      cy.get("fieldset.form-group.dso-static dso-info-button").should("exist");
      cy.get("fieldset.form-group.dso-static dso-info#mijn-static-info-text").should("exist");
    });
  });
});

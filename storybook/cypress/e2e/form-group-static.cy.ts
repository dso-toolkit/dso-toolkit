describe("Form Group Static", () => {
  it("associates the static value with its visible label inside a collection", () => {
    cy.visit("http://localhost:45000/iframe.html?id=html-css-form--horizontal-collections");

    cy.get("fieldset.dso-form-group-collection")
      .filter((_, element) => element.querySelector("legend")?.textContent?.trim() === "Persoonlijke gegevens")
      .within(() => {
        cy.get("fieldset.form-group.dso-static").should(($fieldset) => {
          const labelledBy = $fieldset.attr("aria-labelledby");
          const label = $fieldset.find(".control-label");

          expect(labelledBy, "group name").to.equal(label.attr("id"));
          expect(label).to.have.length(1);
          expect(label.text().trim()).to.eq("Geslacht");
          expect($fieldset.find(".dso-field-container").text()).to.contain("Man");
          expect($fieldset.find("input, select, textarea, button")).to.have.length(0);
          expect($fieldset.find("#mijn-geboortedatum")).to.have.length(0);
        });

        cy.get("#mijn-geboortedatum").should("exist");
      });
  });

  it("keeps the edit button and closed toggleable info in the named static group", () => {
    cy.visit("http://localhost:45000/iframe.html?id=html-css-form-group--static&args=edit:!true");

    cy.get("fieldset.form-group.dso-static.dso-edit").within(() => {
      cy.get("dso-icon-button").should("have.attr", "label", "Edit");
      cy.get("dso-info-button").should("exist");
      cy.get("dso-info").should("not.exist");
      cy.root().should("not.have.attr", "aria-describedby");
    });
  });

  it("describes active fixed info from the static group", () => {
    cy.visit("http://localhost:45000/iframe.html?id=html-css-form-group--static&args=infoFixed:!true;infoActive:!true");

    cy.get("fieldset.form-group.dso-static").within(() => {
      cy.root().should("have.attr", "aria-describedby", "mijn-id-info-text");
      cy.get("dso-info#mijn-id-info-text").should("exist");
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
    cy.get("fieldset.form-group.dso-static dso-info#mijn-id-info-text").should("exist");
  });
});

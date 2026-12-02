const url = "http://localhost:45000/iframe.html?id=html-css-navbar--with-icon-button";

describe("Navbar extension action", () => {
  beforeEach(() => {
    cy.viewport(1280, 600);
  });

  (["main", "sub"] as const).forEach((modifier) => {
    it(`should display an accessible action above the underline in the ${modifier} variant`, () => {
      cy.visit(`${url}&args=modifier:${modifier}`);

      cy.get(".dso-navbar")
        .should(($navbar) => {
          expect($navbar).to.have.css("border-bottom-width", "1px");
        })
        .find(`.dso-nav-${modifier}`)
        .should(($items) => {
          expect($items).to.have.css("border-bottom-width", "0px");
          expect($items.find('[aria-current="page"]')).to.have.css("border-bottom-width", "4px");
        })
        .then(($items) => {
          cy.get(".dso-navbar-extension-action dso-icon-button").should(($action) => {
            const items = $items[0].getBoundingClientRect();
            const action = $action[0].getBoundingClientRect();
            const navbar = $items.parent()[0].getBoundingClientRect();
            expect(action.top + action.height / 2).to.be.closeTo(items.top + items.height / 2, 1);
            expect(navbar.right - action.right).to.be.closeTo(4, 0.5);
          });
        })
        .get(".dso-navbar-extension-action dso-icon-button")
        .should("be.visible")
        .and("have.attr", "variant", "tertiary")
        .and("have.attr", "label", "Printen")
        .shadow()
        .find("button")
        .should("have.attr", "aria-label", "Printen");
    });
  });

  it("should align the action with the collapsed menu toggle", () => {
    cy.viewport(320, 600);
    cy.visit(`${url}&args=modifier:main`);

    cy.get(".dso-navbar-toggle")
      .should("be.visible")
      .then(($toggle) => {
        cy.get(".dso-navbar-extension-action dso-icon-button").should(($action) => {
          const toggle = $toggle[0].getBoundingClientRect();
          const action = $action[0].getBoundingClientRect();
          expect(action.top + action.height / 2).to.be.closeTo(toggle.top + toggle.height / 2, 1);
        });
      });
  });
});

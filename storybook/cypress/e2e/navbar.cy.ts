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

  (
    [
      { modifier: "main", open: false, state: "closed main", hasToggle: true },
      { modifier: "main", open: true, state: "open main", hasToggle: true },
      { modifier: "sub", open: false, state: "sub navigation", hasToggle: false },
    ] as const
  ).forEach(({ modifier, open, state, hasToggle }) => {
    it(`should keep visible items within the viewport without overlap in the ${state} variant`, () => {
      cy.viewport(320, 600);
      cy.visit(`${url}&args=modifier:${modifier};open:${open}`);

      const selector = [
        hasToggle && ".dso-navbar-toggle",
        `.dso-nav-${modifier} > li`,
        ".dso-navbar-extension-action dso-icon-button",
      ]
        .filter(Boolean)
        .join(", ");

      cy.get(`.dso-nav-${modifier} > li`).should("have.length", 3);
      if (open || modifier === "sub") {
        cy.get(`.dso-nav-${modifier} > li`).each(($item) => cy.wrap($item).should("be.visible"));
      }

      cy.get(".dso-navbar-extension-action dso-icon-button").should("be.visible");
      cy.get(selector)
        .filter(":visible")
        .should(($elements) => {
          const rectangles = Array.from($elements, (element) => element.getBoundingClientRect());

          rectangles.forEach((rect) => {
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.at.most(320);
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.at.most(600);
          });

          rectangles.forEach((rect, index) => {
            rectangles.slice(index + 1).forEach((other) => {
              const overlaps =
                rect.left < other.right &&
                rect.right > other.left &&
                rect.top < other.bottom &&
                rect.bottom > other.top;
              expect(overlaps).to.equal(false);
            });
          });
        });

      if (state === "closed main") {
        cy.get(".dso-navbar-toggle")
          .should("be.visible")
          .then(($toggle) => {
            cy.get(".dso-navbar-extension-action dso-icon-button").should(($action) => {
              const toggle = $toggle[0].getBoundingClientRect();
              const action = $action[0].getBoundingClientRect();
              expect(action.top + action.height / 2).to.be.closeTo(toggle.top + toggle.height / 2, 1);
            });
          });
      }
    });
  });
});

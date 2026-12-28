/**
 * Storybook registers the components from `dist/bundle`. Consumers of the CDN use the lazy loader: a different build, in
 * which components load in a different order. The page in this test loads that build, without Storybook.
 */
describe("Lazy loader", () => {
  beforeEach(() => {
    cy.visit("cypress/fixtures/lazy-loader.html");
  });

  it("shows an Accordion with nested sections", () => {
    cy.get("dso-accordion.hydrated").should("have.length", 2);
    cy.get("dso-accordion-section.hydrated").should("have.length", 2).and("be.visible");
    cy.get("dso-accordion-section").first().should("have.class", "dso-accordion-compact");
  });
});

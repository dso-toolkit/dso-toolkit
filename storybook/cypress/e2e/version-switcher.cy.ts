const versionsJson = { versions: [{ version: "106.0.0" }, { version: "107.0.0" }] };

describe("Version Switcher", () => {
  beforeEach(() => {
    cy.intercept("https://www.dso-toolkit.nl/versions.json", versionsJson).as("versions");
    // Storybook runs in the root here. Online, each version has its own directory.
    cy.intercept({ hostname: "localhost", pathname: "/107.0.0/**" }, (request) => {
      request.url = request.url.replace("/107.0.0/", "/");
    });
  });

  it("shows the current version", () => {
    cy.visit("http://localhost:45000/107.0.0/");

    cy.get("button[aria-label*='kies een']").should("have.text", "107.0.0").click();

    cy.get("[aria-current='page']").should("have.text", "107.0.0");
  });

  it("is hidden when the versions are not available", () => {
    cy.intercept("https://www.dso-toolkit.nl/versions.json", { statusCode: 404 }).as("versions");
    cy.visit("http://localhost:45000/");

    cy.wait("@versions");
    cy.get("button[aria-label*='Internationalization']").should("exist");
    cy.get("button[aria-label*='kies een']").should("not.exist");
  });
});

const versionsJson = {
  versions: [
    { version: "101.0.0" },
    { version: "102.0.0" },
    { version: "103.0.0" },
    { version: "104.0.0" },
    { version: "105.0.0" },
    { version: "106.0.0" },
    { version: "107.0.0" },
    { version: "master", branch: "master" },
    { version: "ghi-1234-description", branch: "topic", label: "#1234-description" },
  ],
  allVersions: { label: "Alle versies", url: "https://www.dso-toolkit.nl/all-versions" },
};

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

  it("links to other versions", () => {
    cy.visit("http://localhost:45000/");

    cy.get("button[aria-label*='kies een']").should("have.text", "Versies").click();

    cy.get("nav[aria-label='Versies'] a").then(($links) => {
      expect($links.get().map((link) => [link.textContent, link.getAttribute("href")])).to.deep.equal([
        ["master", "https://www.dso-toolkit.nl/master/"],
        ["107.0.0", "https://www.dso-toolkit.nl/107.0.0/"],
        ["106.0.0", "https://www.dso-toolkit.nl/106.0.0/"],
        ["105.0.0", "https://www.dso-toolkit.nl/105.0.0/"],
        ["104.0.0", "https://www.dso-toolkit.nl/104.0.0/"],
        ["103.0.0", "https://www.dso-toolkit.nl/103.0.0/"],
        ["#1234-description", "https://www.dso-toolkit.nl/ghi-1234-description/"],
        ["Alle versies", "https://www.dso-toolkit.nl/all-versions"],
      ]);
    });
  });

  it("is hidden when the versions are not available", () => {
    cy.intercept("https://www.dso-toolkit.nl/versions.json", { statusCode: 404 }).as("versions");
    cy.visit("http://localhost:45000/");

    cy.wait("@versions");
    cy.get("button[aria-label*='Internationalization']").should("exist");
    cy.get("button[aria-label*='kies een']").should("not.exist");
  });
});

import { countPaintedPixelsByRegion, forceVisited, makeUnvisited } from "../support/visited-links";

describe("Link List", () => {
  const onColorUrl = "http://localhost:45000/iframe.html?id=patronen-link-list--on-color";

  function shouldHaveChevron(alias: string, color: "grasgroen" | "scampi" | "wit" | "zwart") {
    cy.get(alias).should(([link]) => {
      const { getComputedStyle } = link.ownerDocument.defaultView!;
      const expected = getComputedStyle(link).getPropertyValue(`--_dso-di-chevron-right-${color}`).trim();

      expect(expected, `icon in ${color}`).to.contain("url(");
      expect(normalizeUrl(getComputedStyle(link, "::before").backgroundImage)).to.eq(normalizeUrl(expected));
    });
  }

  function normalizeUrl(value: string) {
    return value.replace(/\\/g, "").replace(/^url\(["']?|["']?\)$/g, "");
  }

  for (const list of ["ul", "ol"]) {
    it(`shows the current page in an ${list} and uses the regular link styling when interacting`, () => {
      cy.visit(`http://localhost:45000/iframe.html?id=html-css-link-list--${list}`);
      cy.get("body").realHover({ position: "bottomRight" });

      cy.get(`nav[aria-label] > ${list}.dso-link-list a[aria-current="page"]`)
        .should("have.length", 1)
        .as("current")
        .and("have.css", "font-weight", "600")
        .and("have.css", "text-decoration-line", "none");
      shouldHaveChevron("@current", "grasgroen");

      cy.window().focus();
      cy.get("a.download").focus();
      cy.realPress("Tab");
      cy.get("@current")
        .should("be.focused")
        .and("have.css", "font-weight", "400")
        .and("have.css", "outline-style", "solid")
        .and("have.css", "text-decoration-line", "underline");
      shouldHaveChevron("@current", "scampi");
      cy.get("@current").blur();

      cy.get("@current")
        .realHover()
        .should("have.css", "font-weight", "400")
        .and("have.css", "color", "rgb(103, 108, 176)")
        .and("have.css", "text-decoration-line", "underline");

      cy.get("@current")
        .realMouseDown()
        .should("have.css", "font-weight", "400")
        .and("have.css", "color", "rgb(103, 108, 176)")
        .and("have.css", "text-decoration-line", "none");
      shouldHaveChevron("@current", "scampi");
      cy.get("@current").realMouseUp();
    });
  }

  it("keeps the chevron in the color of the label after a mouse click", () => {
    cy.visit("http://localhost:45000/iframe.html?id=html-css-link-list--ul");
    cy.get('a[aria-current="page"]').as("link").realClick();
    cy.get("body").realHover({ position: "bottomRight" });

    cy.get("@link").should("be.focused").and("have.css", "color", "rgb(57, 135, 12)");
    shouldHaveChevron("@link", "grasgroen");
  });

  it("places the chevron flush left and the label 24px further", () => {
    cy.visit("http://localhost:45000/iframe.html?id=html-css-link-list--ul");
    cy.get('a[aria-current="page"]').should(([link]) => {
      const range = link.ownerDocument.createRange();
      range.selectNodeContents(link);
      const listLeft = link.closest(".dso-link-list")!.getBoundingClientRect().left;

      expect(range.getBoundingClientRect().left - listLeft).to.be.closeTo(24, 0.5);
      expect(link.ownerDocument.defaultView!.getComputedStyle(link, "::before").marginLeft).to.eq("0px");
    });
  });

  for (const { surface, background, foreground, chevron } of [
    { surface: "white", background: "rgb(255, 255, 255)", foreground: "rgb(57, 135, 12)", chevron: "grasgroen" },
    { surface: "light-blue", background: "rgb(225, 236, 247)", foreground: "rgb(0, 0, 0)", chevron: "zwart" },
    { surface: "pale-yellow", background: "rgb(248, 246, 204)", foreground: "rgb(0, 0, 0)", chevron: "zwart" },
    { surface: "mauve", background: "rgb(139, 74, 106)", foreground: "rgb(255, 255, 255)", chevron: "wit" },
  ] as const) {
    it(`adapts the link and chevron to ${surface}`, () => {
      cy.visit(onColorUrl);
      cy.get("body").realHover({ position: "bottomRight" });
      cy.get(`section[aria-labelledby="link-list-on-color-${surface}"]`)
        .should("have.css", "background-color", background)
        .find("a:not([aria-current], .extern, .download)")
        .as("link")
        .should("have.css", "color", foreground)
        .and("have.css", "text-decoration-line", "none");
      shouldHaveChevron("@link", chevron);
    });
  }

  it("has no accessibility violations on any background", () => {
    cy.visit(onColorUrl);
    cy.injectAxe();
    cy.dsoCheckA11y("#link-list-on-color");
  });

  it("restores the green chevron on a white surface inside a colored one", () => {
    cy.visit(onColorUrl);
    cy.get('section[aria-labelledby="link-list-on-color-mauve"]').then(([section]) => {
      const box = section.ownerDocument.createElement("dso-highlight-box");
      box.setAttribute("white", "");
      box.append(section.querySelector("nav")!.cloneNode(true));
      section.append(box);
    });

    cy.get('dso-highlight-box.hydrated a[aria-current="page"]')
      .as("nested")
      .should("have.css", "color", "rgb(57, 135, 12)");
    shouldHaveChevron("@nested", "grasgroen");
  });

  it("paints a visited link in a nav mauve and keeps its chevron green", { browser: { family: "chromium" } }, () => {
    const link = 'section[aria-labelledby="link-list-on-color-white"] nav a:not([aria-current], .extern, .download)';

    cy.visit(onColorUrl);
    makeUnvisited(link);
    cy.get("body").realHover({ position: "bottomRight" });
    cy.document().then((doc) => doc.fonts.ready);
    countPaintedPixelsByRegion(link, "link-list-before-visit").then(({ chevron, label }) => {
      expect(chevron.green, "chevron before visit").to.be.greaterThan(8);
      expect(chevron.mauve, "chevron before visit").to.eq(0);
      expect(label.green, "label before visit").to.be.greaterThan(8);
      expect(label.mauve, "label before visit").to.eq(0);
    });

    forceVisited(link);

    countPaintedPixelsByRegion(link, "link-list-after-visit").then(({ chevron, label }) => {
      expect(chevron.green, "chevron after visit").to.be.greaterThan(8);
      expect(chevron.mauve, "chevron after visit").to.eq(0);
      expect(label.mauve, "label after visit").to.be.greaterThan(8);
      expect(label.green, "label after visit").to.eq(0);
    });
  });
});

describe("Image Overlay", () => {
  beforeEach(() => {
    cy.visit("http://localhost:45000/iframe.html?id=core-image-overlay--image-overlay");
    cy.injectAxe();

    cy.get("dso-image-overlay").shadow().find("dso-icon-button.open.hydrated").as("open-button");

    cy.dsoCheckA11y("dso-image-overlay.hydrated");
  });

  afterEach(() => {
    cy.dsoCheckA11y("dso-image-overlay.hydrated");
  });

  it("should forward focus to button", () => {
    cy.get("@open-button").shadow().find("button").should("not.have.focus");

    cy.get("dso-image-overlay").click();
    cy.get("@open-button").shadow().find("button").should("have.focus");
  });

  it("should show open button on hover", () => {
    cy.get("@open-button").should("not.be.visible");
    cy.get("dso-image-overlay").realHover();
    cy.dsoCheckA11y("dso-image-overlay.hydrated");
    cy.get("@open-button").should("be.visible");
  });

  it("should show open button on focus", () => {
    cy.get("dso-image-overlay").realPress("Tab");
    cy.get("@open-button").should("be.visible");
  });

  it("should open and close overlay", () => {
    openOverlay();

    cy.get("dso-image-overlay").shadow().find("dso-icon-button.close.hydrated").click();
    cy.get("dso-image-overlay").shadow().find(".wrapper").should("not.exist");
  });

  ["image-overlay", "image-overlay-met-alleen-titel", "image-overlay-met-alleen-bijschrift"].forEach((story) => {
    it(`should match snapshot of opened overlay: ${story}`, () => {
      cy.visit(`http://localhost:45000/iframe.html?id=core-image-overlay--${story}`);
      cy.injectAxe();
      cy.get("dso-image-overlay").shadow().find("dso-icon-button.open.hydrated").as("open-button");
      openOverlay();

      // Take the entire page, otherwise the enlargement of the image will not be snapshotted
      cy.matchImageSnapshot(`${Cypress.currentTest.title}`);
    });
  });

  it("should keep the caption within the viewport when the viewport is short", () => {
    cy.viewport(1000, 400);
    cy.visit("http://localhost:45000/iframe.html?id=core-image-overlay--image-overlay&args=image:2");
    cy.injectAxe();
    cy.get("dso-image-overlay").shadow().find("dso-icon-button.open.hydrated").as("open-button");
    openOverlay();

    cy.get("dso-image-overlay")
      .shadow()
      .find(".content")
      .should(($content) => {
        const { top, bottom } = $content[0]!.getBoundingClientRect();
        const viewportHeight = $content[0]!.ownerDocument.defaultView!.innerHeight;

        expect(top).to.be.at.least(0);
        expect(bottom).to.be.at.most(viewportHeight);
      });
  });

  it("should keep Figma spacing for a wide image in a narrow viewport", () => {
    cy.viewport(320, 600);
    cy.visit("http://localhost:45000/iframe.html?id=core-image-overlay--image-overlay&args=image:0");
    cy.injectAxe();
    cy.get("dso-image-overlay").shadow().find("dso-icon-button.open.hydrated").as("open-button");
    openOverlay();

    cy.get("dso-image-overlay")
      .shadow()
      .find(".figuur-bijschrift")
      .should("have.css", "padding-top", "10px")
      .and("have.css", "padding-bottom", "4px");

    cy.get("dso-image-overlay")
      .shadow()
      .find(".content")
      .should(($content) => {
        const image = $content.find("img")[0]!.getBoundingClientRect();
        const close = $content.find(".close")[0]!.getBoundingClientRect();
        const caption = $content.find(".figuur-bijschrift")[0]!.getBoundingClientRect();

        expect(caption.top, "caption starts directly below image").to.be.closeTo(image.bottom, 1);
        expect(close.top - image.top, "close button top offset").to.be.closeTo(16, 1);
        expect(image.right - close.right, "close button right offset").to.be.closeTo(16, 1);
      });
  });

  it("should close overlay on escape", () => {
    openOverlay();
    cy.realPress("Escape");
    cy.get("dso-image-overlay").shadow().find(".wrapper").should("not.exist");
  });

  it("should close overlay on click outside", () => {
    openOverlay();

    cy.get("body").realClick({ y: 50, x: 50 });
    cy.get("dso-image-overlay").shadow().find(".wrapper").should("not.exist");
  });

  it("should only have overlay available if image is zoomable", () => {
    cy.get("dso-image-overlay")
      .find("img")
      .invoke("attr", "src", "images/houtkachel-of-open-haard-infographic.jpg")
      .invoke("attr", "width", 400)
      .get("@open-button")
      .should("exist")
      .get("dso-image-overlay")
      .find("img")
      .invoke("removeAttr", "width") // Image natural width is 720px;
      .wait(100)
      .get("@open-button")
      .should("not.exist")
      .wait(100)
      .viewport(500, 750)
      .get("dso-image-overlay")
      .find("img")
      .invoke("attr", "style", "max-width: 100%;")
      .get("@open-button")
      .should("exist");
  });

  it("should observe a replaced image when the mutations start with an attribute change", () => {
    cy.viewport(1200, 1000);

    cy.get<HTMLImageElement>("dso-image-overlay img").then(($img) => {
      const img = $img[0]!;
      const newImg = img.ownerDocument.createElement("img");
      newImg.src = "images/houtkachel-of-open-haard-infographic.jpg";
      newImg.alt = "Nieuwe afbeelding";
      newImg.width = 720; // Natural width is 720px
      newImg.style.maxWidth = "100%";

      img.alt = "Gewijzigd";
      img.replaceWith(newImg);
    });

    cy.get("dso-image-overlay")
      .shadow()
      .find("dso-icon-button.open")
      .should("not.exist")
      .viewport(500, 750)
      .get("dso-image-overlay")
      .shadow()
      .find("dso-icon-button.open")
      .should("exist");
  });

  it("should have a title and a caption", () => {
    openOverlay();

    cy.get("dso-image-overlay")
      .find('div[slot = "titel"] span')
      .should("have.text", "Afbeelding 1")
      .and("be.visible")
      .get("dso-image-overlay")
      .find('div[slot = "bijschrift"] span')
      .should("have.text", "Bijschrift bij afbeelding")
      .and("be.visible")
      .and("have.css", "font-size", "14px");

    cy.get("dso-image-overlay")
      .shadow()
      .find(".wrapper")
      .should(($wrapper) => {
        const titleBottom = $wrapper.find(".title")[0]!.getBoundingClientRect().bottom;
        const imageTop = $wrapper.find(".content > img")[0]!.getBoundingClientRect().top;

        expect(titleBottom).to.be.at.most(imageTop);
      });
  });

  it("should place the caption below the image when there is no title", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-image-overlay--image-overlay-met-alleen-bijschrift");
    cy.injectAxe();
    cy.get("dso-image-overlay").shadow().find("dso-icon-button.open.hydrated").as("open-button");
    openOverlay();

    cy.get("dso-image-overlay").shadow().find(".title").should("not.exist");

    cy.get("dso-image-overlay")
      .shadow()
      .find(".content")
      .should(($content) => {
        const image = $content.find("img")[0]!.getBoundingClientRect();
        const caption = $content.find(".figuur-bijschrift")[0]!.getBoundingClientRect();

        expect(caption.top, "caption starts directly below image").to.be.closeTo(image.bottom, 1);
      });
  });

  it("should label the overlay with the title", () => {
    openOverlay();

    cy.get("dso-image-overlay")
      .shadow()
      .find("dialog.wrapper")
      .should("have.attr", "aria-labelledby", "titel")
      .and("not.have.attr", "aria-label")
      .get("dso-image-overlay")
      .shadow()
      .find('#titel > slot[name="titel"]')
      .should("exist");
  });

  it("should label the overlay without a title", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-image-overlay--image-overlay-met-alleen-bijschrift");
    cy.injectAxe();
    cy.get("dso-image-overlay").shadow().find("dso-icon-button.open.hydrated").as("open-button");
    openOverlay();

    cy.get("dso-image-overlay")
      .shadow()
      .find("dialog.wrapper")
      .should("have.attr", "aria-label", "Vergrote afbeelding")
      .and("not.have.attr", "aria-labelledby");
  });

  it("should update the label when the title is removed or added", () => {
    cy.get('dso-image-overlay div[slot="titel"]').then(($titel) => $titel.remove());
    openOverlay();

    cy.get("dso-image-overlay")
      .shadow()
      .find("dialog.wrapper")
      .should("have.attr", "aria-label", "Vergrote afbeelding")
      .and("not.have.attr", "aria-labelledby");

    cy.get("dso-image-overlay").shadow().find(".wrapper dso-icon-button.close").click();
    cy.get("dso-image-overlay").shadow().find("dialog.wrapper").should("not.exist");

    cy.get("dso-image-overlay").then(($overlay) => {
      const titel = $overlay[0]!.ownerDocument.createElement("div");
      titel.slot = "titel";
      titel.textContent = "Nieuwe titel";
      $overlay[0]!.append(titel);
    });
    openOverlay();

    cy.get("dso-image-overlay")
      .shadow()
      .find("dialog.wrapper")
      .should("have.attr", "aria-labelledby", "titel")
      .and("not.have.attr", "aria-label");
  });

  it("should only label the overlay with a title that has accessible text", () => {
    openOverlay();

    cy.get('dso-image-overlay div[slot="titel"] span').then(($span) => {
      const text = Array.from($span[0]!.childNodes).find(
        (node): node is Text => node.nodeType === Node.TEXT_NODE && !!node.textContent?.trim(),
      );
      text!.data = " ";
    });

    cy.get("dso-image-overlay")
      .shadow()
      .find("dialog.wrapper")
      .should("have.attr", "aria-label", "Vergrote afbeelding")
      .and("not.have.attr", "aria-labelledby");

    cy.get('dso-image-overlay div[slot="titel"] span').then(($span) => {
      const img = $span[0]!.ownerDocument.createElement("img");
      img.src = "images/icon-tree.png";
      img.alt = "";
      $span[0]!.append(img);
    });

    cy.get("dso-image-overlay")
      .shadow()
      .find("dialog.wrapper")
      .should("have.attr", "aria-label", "Vergrote afbeelding")
      .and("not.have.attr", "aria-labelledby");

    cy.get('dso-image-overlay div[slot="titel"] img').invoke("attr", "alt", "Icoon");

    cy.get("dso-image-overlay")
      .shadow()
      .find("dialog.wrapper")
      .should("have.attr", "aria-labelledby", "titel")
      .and("not.have.attr", "aria-label");
  });

  it("should render a custom title", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-image-overlay--image-overlay&args=title:Eigen%20titel");
    cy.injectAxe();

    cy.get("dso-image-overlay").find('div[slot="titel"] span').should("have.text", "Eigen titel");
  });

  it("should support STOP titles with multiple elements", () => {
    cy.get('dso-image-overlay div[slot="titel"]').then(($titleSlot) => {
      const titleSlot = $titleSlot[0]!;
      const doc = titleSlot.ownerDocument;

      const firstLine = doc.createElement("span");
      firstLine.textContent = "Wonen, werken en bereikbaarheid";

      const secondLine = doc.createElement("span");
      secondLine.textContent = "Strategie: VISTA";

      titleSlot.replaceChildren(firstLine, doc.createElement("br"), secondLine);
    });

    openOverlay();

    cy.get('dso-image-overlay div[slot="titel"] span').should(($lines) => {
      expect($lines).to.have.length(2);
      expect($lines[1]!.getBoundingClientRect().top).to.be.at.least($lines[0]!.getBoundingClientRect().bottom);
    });

    cy.get("dso-image-overlay")
      .shadow()
      .find(".wrapper")
      .should(($wrapper) => {
        const titleBottom = $wrapper.find(".title")[0]!.getBoundingClientRect().bottom;
        const imageTop = $wrapper.find(".content > img")[0]!.getBoundingClientRect().top;

        expect(titleBottom).to.be.at.most(imageTop);
      });
  });

  [
    {
      wijzigactie: "voegtoe",
      selector: "ins.editaction-add",
      label: "Toegevoegd:",
      backgroundColor: "rgb(228, 241, 212)",
    },
    {
      wijzigactie: "verwijder",
      selector: "del.editaction-remove",
      label: "Verwijderd:",
      backgroundColor: "rgb(245, 216, 220)",
    },
  ].forEach(({ wijzigactie, selector, label, backgroundColor }) => {
    it(`should show wijzigactie "${wijzigactie}"`, () => {
      cy.visit(
        `http://localhost:45000/iframe.html?id=core-image-overlay--image-overlay&args=wijzigactie:${wijzigactie}`,
      );
      cy.injectAxe();
      cy.get("dso-image-overlay").shadow().find("dso-icon-button.open.hydrated").as("open-button");

      cy.get("dso-image-overlay")
        .shadow()
        .find(selector)
        .should("have.css", "background-color", backgroundColor)
        .children(".editaction-label")
        .should("have.text", label)
        .and("be.visible");

      cy.get("dso-image-overlay").realHover();
      cy.get("dso-image-overlay")
        .shadow()
        .find(selector)
        .should(($wrapper) => {
          const labelBottom = $wrapper.children(".editaction-label")[0]!.getBoundingClientRect().bottom;
          const openButtonTop = $wrapper.children(".open")[0]!.getBoundingClientRect().top;

          expect(openButtonTop, "open button below label").to.be.at.least(labelBottom);
        });

      openOverlay();

      cy.get("dso-image-overlay")
        .shadow()
        .find(`${selector} > .wrapper`)
        .should("have.css", "background-color", backgroundColor)
        .find(".editaction-label")
        .should("have.text", label)
        .and("be.visible");
    });
  });

  it('should strike through the title in the overlay for wijzigactie "verwijder"', () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-image-overlay--image-overlay&args=wijzigactie:verwijder");
    cy.injectAxe();
    cy.get("dso-image-overlay").shadow().find("dso-icon-button.open.hydrated").as("open-button");
    openOverlay();

    cy.get("dso-image-overlay")
      .shadow()
      .find("del.editaction-remove > .wrapper .title")
      .should("have.css", "text-decoration-line", "line-through");
  });

  it("should ignore an unknown wijzigactie", () => {
    cy.get("dso-image-overlay").invoke("attr", "wijzigactie", "onbekend");

    cy.get("dso-image-overlay").shadow().find("ins, del, .editaction-label").should("not.exist");

    openOverlay();

    cy.get("dso-image-overlay").shadow().find(".wrapper .editaction-label").should("not.exist");
  });
});

function openOverlay() {
  cy.get("@open-button").click();
  cy.get("dso-image-overlay").shadow().find(".wrapper .content > img").should("be.visible");
}

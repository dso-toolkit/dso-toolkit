import {
  DocumentComponent,
  DocumentComponentMarkFunction,
} from "../../src/components/document-component/document-component.models.js";
import { isOdd } from "../support/is-odd";

function setProps(props: Partial<DocumentComponent>) {
  return cy.get("@document-component").then(($el) => {
    const element = $el[0];
    if (!element) {
      throw new Error("dso-document-component not found");
    }

    // Direct assignment instead of jQuery's `.prop()`: jQuery treats `.prop(key, undefined)`
    // as a getter, so props would never be reset to undefined.
    Object.entries(props).forEach(([key, value]) => {
      Reflect.set(element, key, value);
    });
  });
}

function expectAlert(text: string | undefined = undefined) {
  cy.get("@document-component")
    .shadow()
    .find("dso-alert.hydrated")
    .should(text ? "have.text" : "not.exist", text);
}

describe("Document Component", () => {
  beforeEach(() => {
    cy.visit("http://localhost:45000/iframe.html?id=core-document-component--default");
    cy.get("dso-document-component").as("document-component").should("have.class", "hydrated");
  });

  it("should be accessible", () => {
    cy.injectAxe();
    cy.dsoCheckA11y("dso-document-component.hydrated");
  });

  it("should be accessible - table-of-contents", () => {
    setProps({ mode: "table-of-contents", href: "/document/id" });

    cy.injectAxe();
    cy.dsoCheckA11y("dso-document-component.hydrated");
  });

  it("passes expanded property to icon buttons that toggle content", () => {
    setProps({
      open: true,
      recursiveToggle: true,
      annotated: true,
      openAnnotation: true,
    });

    cy.get("@document-component").shadow().find("dso-icon-button.toggle-button").should("have.prop", "expanded", true);

    cy.get("@document-component")
      .shadow()
      .find("dso-icon-button.recursive-toggle")
      .should("have.prop", "expanded", true);

    cy.get("@document-component").shadow().find(".addons dso-icon-button").should("have.prop", "expanded", true);

    setProps({
      open: true,
      recursiveToggle: false,
      openAnnotation: false,
    });

    cy.get("@document-component")
      .shadow()
      .find("dso-icon-button.recursive-toggle")
      .should("have.prop", "expanded", false);

    cy.get("@document-component").shadow().find(".addons dso-icon-button").should("have.prop", "expanded", false);

    setProps({ open: false });

    cy.get("@document-component").shadow().find("dso-icon-button.toggle-button").should("have.prop", "expanded", false);
  });

  it("should mark and highlight", () => {
    const marker: DocumentComponentMarkFunction = (text, source) =>
      text
        .split(new RegExp(`(k)`, "gi"))
        .map((item, index) => (isOdd(index) ? { text: item, highlight: source === "kop" && index === 1 } : item));

    cy.get("@document-component")
      .then(($documentComponent: JQuery<HTMLDsoDocumentComponentElement>) => {
        const element = $documentComponent.get(0);
        if (!element) {
          throw new Error("dso-document-component not found");
        }

        element.mark = cy.spy(marker).as("marker");
      })
      .get("@marker")
      .invoke("getCalls")
      .should("have.length", 4)
      .then((calls: { args: [string, string] }[]) => calls.map((call) => call.args))
      .should("have.deep.members", [
        ["Artikel", "kop"],
        ["13.12c", "kop"],
        ["NootInKop III ", "kop"],
        ["Opschrift", "kop"],
      ]);
  });

  it("shows a badge with an exclamationmark with tooltip", () => {
    cy.get("@document-component")
      .invoke("prop", "badge", "!")
      .invoke("prop", "badgeStatus", "warning")
      .invoke("prop", "badgeTooltip", "Er zijn onderliggende onderdelen die veranderen binnen dit ontwerp.")
      .invoke("prop", "label", undefined)
      .shadow()
      .as("dsoDocumentComponent")
      .find("dso-badge.hydrated")
      .should(
        "have.html",
        '!<div slot="toggletip">Er zijn onderliggende onderdelen die veranderen binnen dit ontwerp.</div>',
      );
  });

  it("shows a label with status", () => {
    cy.get("@document-component")
      .invoke("prop", "label", "Ontwerp")
      .invoke("prop", "labelStatus", "warning")
      .shadow()
      .find(".addons dso-label.hydrated")
      .should("have.text", "Ontwerp")
      .should("have.attr", "status", "warning");
  });

  const states = ["default", "voegtoe", "verwijder"];

  for (const wijzigactieState of states) {
    for (const annotationsWijzigactieState of states) {
      it(`matches image snapshot wijzigactie ${wijzigactieState} with annotationsWijzigactie ${annotationsWijzigactieState}`, () => {
        const wijzigactie = wijzigactieState === "default" ? null : wijzigactieState;
        const annotationsWijzigactie = annotationsWijzigactieState === "default" ? null : annotationsWijzigactieState;

        cy.visit(
          "http://localhost:45000/iframe.html?id=core-document-component--default&args=open:!true;openAnnotation:!true",
        );

        // this test uses args to set the initial state of the component because the argsMapper is needed for the annotations
        cy.get("@document-component")
          .invoke("prop", "open", true)
          .invoke("prop", "openAnnotation", true)
          .invoke("prop", "wijzigactie", wijzigactie)
          .invoke("prop", "annotationsWijzigactie", annotationsWijzigactie);

        if (wijzigactie) {
          cy.get("@document-component").should("have.attr", "wijzigactie", wijzigactie);
        } else {
          cy.get("@document-component").should("not.have.attr", "wijzigactie");
        }

        if (annotationsWijzigactie) {
          cy.get("@document-component").should("have.attr", "annotations-wijzigactie", annotationsWijzigactie);
        } else {
          cy.get("@document-component").should("not.have.attr", "annotations-wijzigactie");
        }

        cy.get("@document-component").matchImageSnapshot();
      });
    }
  }

  for (const state of ["default", "voegtoe", "verwijder"]) {
    it(`matches image snapshot ${state} - table-of-contents`, () => {
      const wijzigactie = state === "default" ? null : state;

      cy.get("@document-component")
        .invoke("prop", "wijzigactie", wijzigactie)
        .invoke("prop", "filtered", false)
        .invoke("prop", "mode", "table-of-contents")
        .invoke("prop", "gereserveerd", "")
        .invoke("prop", "vervallen", "");

      if (wijzigactie) {
        cy.get("@document-component").should("have.attr", "wijzigactie", wijzigactie);
      } else {
        cy.get("@document-component").should("not.have.attr", "wijzigactie");
      }

      cy.get("@document-component").should("have.attr", "mode", "table-of-contents").and("not.have.attr", "filtered");

      cy.get("@document-component").matchImageSnapshot();
    });
  }

  it("renders a native heading element matching the heading level in mode=document", () => {
    cy.get("@document-component").shadow().find(".heading-container h2.heading-element").should("exist");

    setProps({ headingLevel: 4 });

    cy.get("@document-component").shadow().find(".heading-container h2.heading-element").should("not.exist");
    cy.get("@document-component").shadow().find(".heading-container h4.heading-element").should("exist");
  });

  it("renders a div with role=heading and aria-level for heading levels beyond 6", () => {
    setProps({ headingLevel: 7 });

    cy.get("@document-component").shadow().find(".heading-container").find("h2, h3, h4, h5, h6").should("not.exist");

    cy.get("@document-component")
      .shadow()
      .find(".heading-container div.heading-element")
      .should("have.attr", "role", "heading")
      .and("have.attr", "aria-level", "7");

    cy.injectAxe();
    cy.dsoCheckA11y("dso-document-component.hydrated");
  });

  it("renders the table of contents entry as a link without a heading", () => {
    setProps({ mode: "table-of-contents", href: "/document/id" });

    cy.get("@document-component")
      .shadow()
      .find("a.heading-anchor")
      .should("have.attr", "href", "/document/id")
      .find(".heading-element")
      .should("match", "div");

    cy.get("@document-component").shadow().find(".heading-container").find("h2, h3, h4, h5, h6").should("not.exist");
  });

  // HOOFDSTUK is the only type that keeps a bold kop in the table of contents, so it is the type that shows whether the
  // font-weight survives without a heading element.
  it("matches image snapshot HOOFDSTUK - table-of-contents", () => {
    setProps({
      filtered: false,
      gereserveerd: "",
      href: "/document/id",
      mode: "table-of-contents",
      type: "HOOFDSTUK",
      vervallen: "",
      wijzigactie: undefined,
      label: undefined,
      labelStatus: undefined,
      kop: "<?xml version='1.0' encoding='UTF-8' standalone='yes'?><Kop xmlns='https://standaarden.overheid.nl/stop/imop/tekst/'><Label>HOOFDSTUK</Label><Nummer>1</Nummer><Opschrift>ALGEMEEN</Opschrift></Kop>",
    });

    cy.get("@document-component")
      .shadow()
      .find("dso-ozon-content.hydrated")
      .shadow()
      .find('[part="_kop"]')
      .should("contain.text", "HOOFDSTUK")
      .and("contain.text", "ALGEMEEN");
    cy.get("@document-component")
      .shadow()
      .find("dso-ozon-content.hydrated")
      .shadow()
      .find('[part="_kop"]')
      .should("have.css", "font-weight", "700");

    cy.get("@document-component").matchImageSnapshot();
  });

  it("shows a gereserveerd alert when gereserveerd prop is set and the wijzigactie is 'voegtoe'", () => {
    setProps({ open: true, gereserveerd: `<Gereserveerd></Gereserveerd>`, vervallen: "", inhoud: "" });

    cy.get("@document-component").shadow().find(".heading-element dso-label").should("have.text", "Gereserveerd");

    expectAlert("Dit onderdeel is gereserveerd voor toekomstige toevoeging.");

    cy.get("@document-component").matchImageSnapshot(`${Cypress.currentTest.title} -- gereserveerd`);
  });

  it("shows a gereserveerd alert when gereserveerd prop is set", () => {
    setProps({
      wijzigactie: null,
      open: true,
      gereserveerd: `<Gereserveerd></Gereserveerd>`,
      vervallen: "",
      inhoud: "",
      label: undefined,
      filtered: false,
    });

    cy.get("@document-component").shadow().find(".heading-element dso-label").should("have.text", "Gereserveerd");

    expectAlert("Dit onderdeel is gereserveerd voor toekomstige toevoeging.");

    cy.get("@document-component").matchImageSnapshot(`${Cypress.currentTest.title} -- gereserveerd`);
  });

  it("shows a gereserveerd label with status verwijder when gereserveerd prop is set with wijzigactie='verwijder'", () => {
    setProps({
      wijzigactie: null,
      open: true,
      filtered: false,
      gereserveerd: `<Gereserveerd wijzigactie='verwijder'></Gereserveerd>`,
      vervallen: "",
      inhoud:
        "<?xml version='1.0' encoding='UTF-8' standalone='yes'?><Inhoud xmlns='https://standaarden.overheid.nl/stop/imop/tekst/' wijzigactie='voegtoe'><Al>Deze afdeling is van toepassing op gasverbrandingsinstallaties als bedoeld in artikel 6.45 van het Besluit bouwwerken leefomgeving</Al></Inhoud>",
    });

    cy.get("@document-component")
      .shadow()
      .find(".heading-element dso-label")
      .should("have.text", "Gereserveerd")
      .should("have.attr", "status", "verwijderd");

    expectAlert();

    cy.get("@document-component").matchImageSnapshot(`${Cypress.currentTest.title} -- gereserveerd verwijderd`);
  });

  it("shows a gereserveerd label with a verwijderd status (set with wijzigactie='verwijder') and a vervallen label with toegevoegd status (set with wijzigactie='voegtoe')", () => {
    setProps({
      wijzigactie: null,
      open: true,
      filtered: false,
      gereserveerd: `<Gereserveerd wijzigactie='verwijder'></Gereserveerd>`,
      vervallen: `<Vervallen wijzigactie='voegtoe'></Vervallen>`,
      inhoud: "",
    });

    cy.get("@document-component")
      .shadow()
      .find(".heading-element")
      .within(() => {
        cy.get("dso-label[status='verwijderd']").should("exist");
        cy.get("dso-label[status='toegevoegd']").should("exist");
      });

    expectAlert();

    cy.get("@document-component").matchImageSnapshot(
      `${Cypress.currentTest.title} -- gereserveerd verwijderd & vervallen voegtoe`,
    );
  });

  it("shows a vervallen label with status toegevoegd when vervallen prop is set with wijzigactie='voegtoe'", () => {
    setProps({
      wijzigactie: null,
      open: true,
      filtered: false,
      gereserveerd: "",
      vervallen: `<Vervallen wijzigactie='voegtoe'></Vervallen>`,
      inhoud:
        "<?xml version='1.0' encoding='UTF-8' standalone='yes'?><Inhoud xmlns='https://standaarden.overheid.nl/stop/imop/tekst/' wijzigactie='verwijder'><Al>Deze afdeling is van toepassing op gasverbrandingsinstallaties als bedoeld in artikel 6.45 van het Besluit bouwwerken leefomgeving</Al></Inhoud>",
    });

    cy.get("@document-component")
      .shadow()
      .find(".heading-element dso-label")
      .should("have.attr", "status", "toegevoegd");

    expectAlert();

    cy.get("@document-component").matchImageSnapshot(`${Cypress.currentTest.title} -- vervallen voegtoe`);
  });

  it("shows a vervallen label with when vervallen prop is set", () => {
    setProps({
      wijzigactie: null,
      filtered: false,
      open: true,
      gereserveerd: "",
      vervallen: `<Vervallen></Vervallen>`,
      inhoud: "",
    });

    cy.get("@document-component").shadow().find(".heading-element dso-label").should("have.text", "Vervallen");

    expectAlert("Dit onderdeel is vervallen.");

    cy.get("@document-component").matchImageSnapshot(`${Cypress.currentTest.title} -- vervallen`);
  });

  it("marks and highlights alternativeTitle", () => {
    cy.visit("http://localhost:45000/iframe.html?id=core-document-component--imro")
      .get("dso-document-component.hydrated")
      .then(
        ($documentComponent: JQuery<HTMLDsoDocumentComponentElement>) =>
          ($documentComponent[0].mark = (text) =>
            text
              .split(new RegExp(`(aa)`, "gi"))
              .map((item, index) => (isOdd(index) ? { text: item, highlight: index === 1 } : item))),
      )
      .get("dso-document-component.hydrated")
      .shadow()
      .find(".alternative-title")
      .should(
        "contain.html",
        'Adequ<mark class="dso-highlight">aa</mark>t <mark>aa</mark>nbod openb<mark>aa</mark>r vervoer',
      );
  });

  describe("emits DocumentComponentToggleAnnotationEvent when Kenmerken en kaart button of IntIoRef is clicked", () => {
    const openAnnotations = [false, true];

    for (const openAnnotation of openAnnotations) {
      it(`with ${openAnnotation ? "open" : "closed"} AnnotationPanel`, () => {
        cy.get("@document-component")
          .invoke(
            "prop",
            "inhoud",
            '<Inhoud><Al> Ter plaatse van het werkingsgebied van de functie <IntIoRef eId="subchp_2.2__art_2.4__ref_o_1" ref="gm0037_1__cmp_I__content_1__list_o_1__item_o_1__ref_o_1" wId="gm0037_1__subchp_2.2__art_2.4__ref_o_1">Bedrijf categorie 2</IntIoRef> mogen de locatie en de daarop voorkomende bouwwerken in ieder geval worden gebruikt voor het verrichten van de volgende gebruiksactiviteiten: </Al><Lijst eId="chp_3__subchp_3.4__subsec_3.4.4__subsec_3.3.4.1__art_3.60__para_4__list_o_1" wId="gm1979_2__chp_3__subchp_3.4__subsec_3.4.4__subsec_3.3.4.1__art_3.60__para_4__list_o_1" type="expliciet"><Li eId="chp_3__subchp_3.4__subsec_3.4.4__subsec_3.3.4.1__art_3.60__para_4__list_o_1__item_a" wId="gm1979_2__chp_3__subchp_3.4__subsec_3.4.4__subsec_3.3.4.1__art_3.60__para_4__list_o_1__item_a"><LiNummer>1.</LiNummer> <Al>activiteit 1</Al></Li><Li eId="chp_3__subchp_3.4__subsec_3.4.4__subsec_3.3.4.1__art_3.60__para_4__list_o_1__item_b" wId="gm1979_2__chp_3__subchp_3.4__subsec_3.4.4__subsec_3.3.4.1__art_3.60__para_4__list_o_1__item_b"><LiNummer>2.</LiNummer><Al>activiteit 2</Al></Li></Lijst></Inhoud>',
          )
          .invoke("prop", "open", true)
          .invoke("prop", "openAnnotation", openAnnotation);

        cy.get("dso-document-component.hydrated").then((c) => {
          c.get(0).addEventListener("dsoAnnotationToggle", cy.stub().as("annotationToggle"));
        });

        cy.get("@document-component")
          .shadow()
          .find("dso-ozon-content.hydrated")
          .shadow()
          .find("dso-ozon-content-toggletip")
          .eq(1)
          .shadow()
          .find(".toggletip-button")
          .realClick();

        cy.get("@document-component")
          .shadow()
          .find("dso-ozon-content.hydrated")
          .shadow()
          .find("dso-ozon-content-toggletip")
          .find("button")
          .click();

        cy.get("@annotationToggle")
          .invoke("getCall", 0)
          .then((call) => {
            /* eslint-disable @typescript-eslint/no-unused-expressions */
            expect(call.args[0].detail.current).to.equal(openAnnotation);
            expect(call.args[0].detail.next).to.be.true;
            expect(call.args[0].detail.scrollRef.nodeName).to.equal("DSO-DOCUMENT-COMPONENT");
            /* eslint-enable @typescript-eslint/no-unused-expressions */
          });
      });
    }
  });

  const eIdCases = [
    { listEId: "art_1__list_o_1", eId: "art_1__list_o_1__item_b" },
    { listEId: "chp_13__subsec_13.3__art_13.11__list_o_1", eId: "chp_13__subsec_13.3__art_13.11__list_o_1__item_1" },
  ];

  for (const { listEId, eId } of eIdCases) {
    it(`returns the rendered element of eId "${eId}" with getElementByEId`, () => {
      setProps({
        inhoud: `<Inhoud><Lijst eId="${listEId}" type="expliciet"><Li eId="${listEId}__item_a"><LiNummer>a.</LiNummer><Al>item a</Al></Li><Li eId="${eId}"><LiNummer>b.</LiNummer><Al>item b</Al></Li></Lijst></Inhoud>`,
        open: true,
      });

      cy.get("@document-component")
        .shadow()
        .find("dso-ozon-content.hydrated")
        .shadow()
        .find(`li[id="${eId}"]`)
        .should("contain.text", "item b");

      cy.get<HTMLDsoDocumentComponentElement>("@document-component")
        .then(async ($el) => {
          const element = await $el[0]!.getElementByEId(eId);

          return { nodeName: element?.nodeName, id: element?.id, text: element?.textContent };
        })
        .should("deep.include", { nodeName: "LI", id: eId })
        .its("text")
        .should("contain", "item b");
    });
  }

  it("returns undefined from getElementByEId for an unknown eId", () => {
    setProps({
      inhoud: `<Inhoud><Lijst eId="chp_13__subsec_13.3__art_13.11__list_o_1" type="expliciet"><Li eId="chp_13__subsec_13.3__art_13.11__list_o_1__item_1"><LiNummer>a.</LiNummer><Al>item a</Al></Li></Lijst></Inhoud>`,
      open: true,
    });

    cy.get("@document-component").shadow().find("dso-ozon-content.hydrated");

    cy.get<HTMLDsoDocumentComponentElement>("@document-component")
      .then(async ($el) => (await $el[0]!.getElementByEId("chp_13__subsec_13.3__art_13.12")) ?? null)
      .should("be.null");
  });
});

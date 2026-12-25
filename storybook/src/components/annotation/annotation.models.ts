import {
  AnnotationActiveChangeEvent,
  AnnotationKaartClickEvent,
  AnnotationWijzigactie,
  DsoAnnotationActiviteitCustomEvent,
  DsoAnnotationGebiedsaanwijzingCustomEvent,
  DsoAnnotationKaartCustomEvent,
  DsoAnnotationLocatieCustomEvent,
  DsoAnnotationOmgevingsnormwaardeCustomEvent,
  RenvooiValue,
} from "dso-toolkit";

import { Label } from "../label/label.models.js";

export type Annotation =
  | AnnotationActiviteit
  | AnnotationGebiedsaanwijzing
  | AnnotationOmgevingsnormwaarde
  | AnnotationLocatie
  | AnnotationKaart;

/**
 * Basis model voor de verschillende annotaties.
 */
interface AnnotationBase {
  /**
   * Een symboolcode voor de verbeelding van de legenda.
   */
  symboolCode?: string;

  /**
   * Een optionele wijzigactie die aangeeft of de annotatie toegevoegd of verwijderd is.
   */
  wijzigactie?: AnnotationWijzigactie;

  /**
   * Een optionele boolean die aangeeft of de annotatie actief is.
   */
  active?: boolean;

  /**
   * Een optioneel label in het meta slot, bijvoorbeeld om aan te geven dat de locatie van de annotatie gewijzigd is.
   */
  meta?: Label;
}

export interface AnnotationActiviteit extends AnnotationBase {
  type: "activiteit";

  /**
   * Een optionele event listener voor wijzigingen aan de status van de annotatie.
   */
  dsoActiveChange?: (e: DsoAnnotationActiviteitCustomEvent<AnnotationActiveChangeEvent>) => void;

  /**
   * De naam van de activiteit.
   */
  naam: RenvooiValue | string;

  /**
   * De activiteit regel kwalificatie.
   */
  regelKwalificatie: RenvooiValue | string;

  /**
   * De noemer van de locaties.
   */
  locatieNoemers: Array<RenvooiValue | string>;

  /**
   * Voorzetsel van de regelKwalificatie. Exclusief dubbele punt.
   */
  regelKwalificatieVoorzetsel?: string;
}

export interface AnnotationGebiedsaanwijzing extends AnnotationBase {
  type: "gebiedsaanwijzing";

  /**
   * Een optionele event listener voor wijzigingen aan de status van de annotatie.
   */
  dsoActiveChange?: (e: DsoAnnotationGebiedsaanwijzingCustomEvent<AnnotationActiveChangeEvent>) => void;

  /**
   * De naam van de gebiedsaanwijzing.
   */
  naam: RenvooiValue | string;
}

export interface AnnotationOmgevingsnormwaarde extends AnnotationBase {
  type: "omgevingsnormwaarde";

  /**
   * Een optionele event listener voor wijzigingen aan de status van de annotatie.
   */
  dsoActiveChange?: (e: DsoAnnotationOmgevingsnormwaardeCustomEvent<AnnotationActiveChangeEvent>) => void;

  /**
   * De naam van de omgevingsnorm of omgevingswaarde.
   */
  naam: RenvooiValue | string;

  /**
   * De toelichting van de waardes.
   */
  toelichting?: string;

  /**
   * De waardes van de omgevingsnorm of omgevingswaarde.
   */
  waardes: Array<RenvooiValue | string>;

  /**
   * De eenheid van de omgevingsnorm of omgevingswaarde.
   */
  eenheid: RenvooiValue | string;
}

export interface AnnotationLocatie extends AnnotationBase {
  type: "locatie";

  /**
   * Een optionele event listener voor wijzigingen aan de status van de annotatie.
   */
  dsoActiveChange?: (e: DsoAnnotationLocatieCustomEvent<AnnotationActiveChangeEvent>) => void;

  /**
   * De noemer van de locatie.
   */
  locatieNoemer: RenvooiValue | string;
}

export interface AnnotationKaart extends Pick<AnnotationBase, "wijzigactie"> {
  type: "kaart";

  /**
   * De naam van de kaart.
   */
  naam: RenvooiValue | string;

  /**
   * De url naar de kaart.
   */
  href: string;

  /**
   * Event als de gebruiker de kaartnaam selecteert.
   */
  dsoClick: (e: DsoAnnotationKaartCustomEvent<AnnotationKaartClickEvent>) => void;
}

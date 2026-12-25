import { SurveyRatingCloseEvent, SurveyRatingSubmitEvent } from "dso-toolkit";

export interface SurveyRating {
  dsoSubmit?: (e: CustomEvent<SurveyRatingSubmitEvent>) => void;
  dsoClose?: (e: CustomEvent<SurveyRatingCloseEvent>) => void;
}

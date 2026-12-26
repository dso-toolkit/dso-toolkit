import { DsoSurveyRatingCustomEvent, SurveyRatingCloseEvent, SurveyRatingSubmitEvent } from "dso-toolkit";

export interface SurveyRating {
  dsoSubmit?: (e: DsoSurveyRatingCustomEvent<SurveyRatingSubmitEvent>) => void;
  dsoClose?: (e: DsoSurveyRatingCustomEvent<SurveyRatingCloseEvent>) => void;
}

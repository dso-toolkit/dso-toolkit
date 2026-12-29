import { DsoAlert } from "@dso-toolkit/react";
import { createElement } from "react";

// Vindt TypeScript een type niet, dan wordt het any. De regels met @ts-expect-error geven dan een fout.
export const alert = createElement(DsoAlert, {
  status: "success",
  onDsoClose: (event) => event.detail.originalEvent?.preventDefault(),
});

// @ts-expect-error geen bestaande status
export const invalidStatus = createElement(DsoAlert, { status: "bestaat-niet" });

// @ts-expect-error status is verplicht
export const missingStatus = createElement(DsoAlert, {});

export const invalidDetail = createElement(DsoAlert, {
  status: "success",
  // @ts-expect-error de detail van dsoClose heeft deze property niet
  onDsoClose: (event) => event.detail.bestaatNiet,
});

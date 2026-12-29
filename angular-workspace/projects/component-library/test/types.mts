import { Component } from "@angular/core";
import { DsoAlert } from "@dso-toolkit/angular";
import { AlertCloseEvent, DsoAlertCustomEvent } from "dso-toolkit";

@Component({
  selector: "dso-test-types",
  imports: [DsoAlert],
  template: `<dso-alert [status]="status" (dsoClose)="close($event)"></dso-alert>`,
})
export class TypesComponent {
  status: DsoAlert["status"] = "success";

  // Vindt TypeScript een type niet, dan wordt het any. De regels met @ts-expect-error geven dan een fout.
  // @ts-expect-error geen bestaande status
  invalidStatus: DsoAlert["status"] = "bestaat-niet";

  close(event: DsoAlertCustomEvent<AlertCloseEvent>): void {
    event.detail.originalEvent?.preventDefault();
  }
}

// @ts-expect-error een string is geen event van dsoClose
export const emitInvalidEvent = (alert: DsoAlert) => alert.dsoClose.emit("bestaat-niet");

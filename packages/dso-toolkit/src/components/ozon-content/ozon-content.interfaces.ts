export interface OzonContentClickBaseEvent<T extends string> {
  type: T;
  node: Element;
  originalEvent: MouseEvent;
}

export type OzonContentClickKopEvent = OzonContentClickBaseEvent<"Kop">;
export type OzonContentClickIntIoRefEvent = OzonContentClickBaseEvent<"IntIoRef">;
export type OzonContentClickIntRefEvent = OzonContentClickBaseEvent<"IntRef"> & { isModifiedEvent: boolean };
export type OzonContentClickExtRefEvent = OzonContentClickBaseEvent<"ExtRef"> & {
  isModifiedEvent: boolean;
  href: string | undefined;
};
export type OzonContentClickExtIoRefEvent = OzonContentClickBaseEvent<"ExtIoRef"> & {
  isModifiedEvent: boolean;
  href: string | undefined;
};

export type OzonContentClickEvent =
  | OzonContentClickKopEvent
  | OzonContentClickIntRefEvent
  | OzonContentClickIntIoRefEvent
  | OzonContentClickExtRefEvent
  | OzonContentClickExtIoRefEvent;

export type OzonContentInputType = XMLDocument | string;

export interface OzonContentMarkItemHighlightEvent {
  text: string;
  elementRef: HTMLElement;
}

export type OzonContentWijzigActie = "voegtoe" | "verwijder";

export interface OzonContentUrlResolver {
  (name: "Illustratie" | "InlineTekstAfbeelding", attribute: "naam", value: string, element: Element): string;
  (name: "ExtIoRef" | "ExtRef" | "IntIoRef" | "IntRef", attribute: "ref", value: string, element: Element): string;
}

export interface OzonContentBegripResolver {
  (ref: string, element: Element): XMLDocument | string | undefined;
}

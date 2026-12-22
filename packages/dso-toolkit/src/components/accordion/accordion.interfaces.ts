export type AccordionVariant = "default" | "compact" | "conclusion" | "neutral" | "compact-black" | "segmentation";

export interface AccordionInternalState {
  variant: AccordionVariant;
  reverseAlign: boolean;
}

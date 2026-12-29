import { Components } from "dso-toolkit";

import docs from "../docs.json";

interface DocsProp {
  name: string;
  required: boolean;
  values: { type: string; value?: string }[];
}

export interface BindingSample {
  tag: string;
  className: string;
  propNames: string[];
  eventNames: string[];
  props: Record<string, unknown>;
}

// Uit docs.json is geen bruikbare waarde af te leiden voor een object, een array of een URL. Met undefined slaat de test
// de property over.
const customSamples: {
  "dso-map-base-layers": Partial<Components.DsoMapBaseLayers>;
  "dso-map-overlays": Partial<Components.DsoMapOverlays>;
  "dso-modal": Partial<Components.DsoModal>;
  "dso-segmented-button": Partial<Components.DsoSegmentedButton>;
  "dso-tree-view": Partial<Components.DsoTreeView>;
  "dsot-document-component-demo": Partial<Components.DsotDocumentComponentDemo>;
} = {
  "dso-map-base-layers": { baseLayers: [{ id: 1, name: "Luchtfoto" }] },
  "dso-map-overlays": { overlays: [{ id: 1, name: "Percelen" }] },
  "dso-modal": { returnFocus: false },
  "dso-segmented-button": { options: [{ label: "A" }], activeOption: { label: "A" } },
  "dso-tree-view": { collection: [{ id: "a", label: "A", hasItems: false }] },
  "dsot-document-component-demo": { jsonFile: undefined },
};

export const bindingSamples: BindingSample[] = docs.components.map(({ tag, props, events }) => ({
  tag,
  className: tag.replace(/(?:^|-)(\w)/g, (_match, letter: string) => letter.toUpperCase()),
  propNames: props.map(({ name }) => name),
  eventNames: events.map(({ event }) => event),
  props: createProps(tag, props),
}));

function createProps(tag: string, docsProps: DocsProp[]): Record<string, unknown> {
  const customSample: Record<string, unknown> = { ...customSamples[tag as keyof typeof customSamples] };
  const props: Record<string, unknown> = {};

  for (const prop of docsProps) {
    const value = prop.name in customSample ? customSample[prop.name] : createValue(prop);

    if (value !== undefined) {
      props[prop.name] = value;
    } else if (prop.required) {
      throw new Error(
        `Geef in packages/dso-toolkit/scripts/bindings-test-samples.ts een voorbeeldwaarde voor de property "${prop.name}" van <${tag}>`,
      );
    }
  }

  return props;
}

function createValue({ values }: DocsProp): unknown {
  const literal = values.find(({ type, value }) => type === "string" && value !== undefined);
  if (literal) {
    return literal.value;
  }

  const types = values.map(({ type }) => type);
  if (types.includes("XMLDocument")) {
    return "<Al>Tekst</Al>";
  }

  if (types.includes("boolean")) {
    return true;
  }

  if (types.includes("number")) {
    return 1;
  }

  return types.includes("string") ? "x" : undefined;
}

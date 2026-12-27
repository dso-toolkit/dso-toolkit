import { FunctionalComponent, JSX, h } from "@stencil/core";

import { WrapWijzigactie } from "../../../functional-components/wrap-wijzigactie/wrap-wijzigactie.functional-component";
import { getEIdFromNode } from "../functions/get-eid-from-node.function";
import { parseWijzigactieFromNode } from "../functions/parse-wijzigactie-from-node.function";
import { wijzigactieToClassName } from "../functions/wijzigactie-to-class-name.function";
import { getNodeName } from "../get-node-name.function";
import { OzonContentNodeContext } from "../ozon-content-node-context.interface";
import { OzonContentNode } from "../ozon-content-node.interface";
import { OzonContentWijzigactie } from "../ozon-content.interfaces";

interface BegripProps {
  begripWijzigactie: OzonContentWijzigactie | undefined;
  node: ChildNode;
  mapNodeToJsx: (node: Node | NodeList | Node[]) => JSX.Element;
}

const Term: FunctionalComponent<BegripProps> = ({ begripWijzigactie, node, mapNodeToJsx }) => {
  const content = mapNodeToJsx(node.childNodes);
  const wijzigactie = parseWijzigactieFromNode(node);
  const className = wijzigactieToClassName(wijzigactie);

  return (
    <dt class={className}>
      <WrapWijzigactie wijzigactie={begripWijzigactie || wijzigactie}>{content}</WrapWijzigactie>
    </dt>
  );
};

const Definitie: FunctionalComponent<BegripProps> = ({ begripWijzigactie, node, mapNodeToJsx }) => {
  const content = mapNodeToJsx(node.childNodes);
  const wijzigactie = parseWijzigactieFromNode(node);
  const className = wijzigactieToClassName(wijzigactie);

  return (
    <dd class={className}>
      <WrapWijzigactie wijzigactie={begripWijzigactie || wijzigactie}>{content}</WrapWijzigactie>
    </dd>
  );
};

export class OzonContentBegripNode implements OzonContentNode {
  name = "Begrip";

  render(node: Element, { mapNodeToJsx }: OzonContentNodeContext) {
    const wijzigactie = parseWijzigactieFromNode(node);
    const className = wijzigactieToClassName(wijzigactie);

    const childNodes = Array.from(node.childNodes);
    const terms = childNodes.filter((n) => getNodeName(n) === "Term");
    const definitions = childNodes.filter((n) => getNodeName(n) === "Definitie");

    return (
      <div id={getEIdFromNode(node)} class={className}>
        {terms.map((term) => (
          <Term node={term} begripWijzigactie={wijzigactie} mapNodeToJsx={mapNodeToJsx} />
        ))}
        {definitions.map((definition) => (
          <Definitie node={definition} begripWijzigactie={wijzigactie} mapNodeToJsx={mapNodeToJsx} />
        ))}
      </div>
    );
  }
}

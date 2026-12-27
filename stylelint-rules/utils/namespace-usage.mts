import stylelint from "stylelint";

type Root = Parameters<ReturnType<stylelint.Rule>>[0];

const LOAD_AT_RULE = /^(?:use|forward)$/i;
const INTERPOLATION = /#\{[^}]*\}/g;

/** Alle Sass-expressies in een bestand. Een selector telt alleen mee binnen `#{}`: `table.table` is geen namespace. */
function getExpressions(root: Root): string {
  const expressions: string[] = [];

  root.walk((node) => {
    if (node.type === "decl") {
      expressions.push(node.prop, node.value);
    } else if (node.type === "rule") {
      expressions.push(...(node.selector.match(INTERPOLATION) ?? []));
    } else if (node.type === "atrule" && !LOAD_AT_RULE.test(node.name)) {
      expressions.push(node.params);
    }
  });

  return expressions.join("\n");
}

/** Geeft een functie die vertelt of het bestand een variable, mixin of function uit een namespace gebruikt. */
export function createNamespaceUsage(root: Root): (namespace: string) => boolean {
  const expressions = getExpressions(root);

  return (namespace) => new RegExp(`(?<![\\w-])${namespace}\\.[$\\w-]`).test(expressions);
}

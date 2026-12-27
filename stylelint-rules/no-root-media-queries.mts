import stylelint from "stylelint";

const ruleName = "local/no-root-media-queries";
const messages = stylelint.utils.ruleMessages(ruleName, {
  rejected: "Nest this @media query inside the selector it applies to.",
});

type StylelintRule = stylelint.Rule<"always">;
type Root = Parameters<ReturnType<StylelintRule>>[0];
type Node = Root["nodes"][number];

/**
 * Effect van een ancestor op de selector-scope van een `@media`:
 * - `scope`: levert een selector-scope (een rule, of `@at-root .foo { ... }`).
 * - `remove`: verwijdert alle omringende selector-scopes (kale `@at-root`, `(without: rule|all)`,
 *   `(with: ...)` zonder `rule|all`).
 * - `unknown`: niet statisch te bepalen (`@mixin`, `@include`, `@at-root` met variabele of interpolatie).
 * - `none`: geen invloed (`@if`, `@supports`, `@at-root (with: rule|all)`, ...).
 */
type ScopeEffect = "scope" | "remove" | "unknown" | "none";

const MEDIA_AT_RULE = /^media$/i;
const AT_ROOT_QUERY = /^\(\s*(?<directive>with|without)\s*:\s*(?<targets>[\w\s,-]+)\)$/i;
// `rule` of `all` als zelfstandige naam, zodat bijvoorbeeld `font-rule` niet meetelt.
const SELECTOR_SCOPE_TARGET = /(?<![\w-])(?:rule|all)(?![\w-])/i;

/** Sass: een kale `@at-root` is gelijk aan `(without: rule)`; `with: X` behoudt alleen X. */
function getAtRootEffect(params: string): ScopeEffect {
  const trimmed = params.replace(/\/\*[\s\S]*?\*\//g, " ").trim();

  if (trimmed === "") {
    return "remove";
  }

  if (!trimmed.startsWith("(")) {
    return "scope";
  }

  const groups = AT_ROOT_QUERY.exec(trimmed)?.groups;

  if (!groups) {
    return "unknown";
  }

  const listsScope = SELECTOR_SCOPE_TARGET.test(groups.targets);
  const removes = groups.directive.toLowerCase() === "with" ? !listsScope : listsScope;

  return removes ? "remove" : "none";
}

function getScopeEffect(node: Node): ScopeEffect {
  if (node.type === "rule") {
    return "scope";
  }

  if (node.type !== "atrule") {
    return "none";
  }

  switch (node.name.toLowerCase()) {
    case "mixin":
    case "include":
      // De uiteindelijke selectorcontext hangt af van de aanroep.
      return "unknown";
    case "at-root":
      return getAtRootEffect(node.raws.params?.raw ?? node.params);
    default:
      return "none";
  }
}

/** Doorloopt de ancestors van een node, van binnen naar buiten. */
function* ancestorsOf(node: Node): Generator<Node> {
  let current = node.parent as Node | undefined;

  while (current) {
    yield current;
    current = current.parent as Node | undefined;
  }
}

/**
 * Retourneert `true` wanneer zeker is dat de `@media` geen selectorcontext heeft.
 * Bij een selectorcontext of onbekende context retourneert het `false` om false positives te voorkomen.
 */
function isUnscopedMedia(atRule: Node): boolean {
  // Zodra een `@at-root` de selectors verwijdert, tellen alle scopes daarboven niet meer mee.
  let selectorsRemoved = false;

  for (const ancestor of ancestorsOf(atRule)) {
    switch (getScopeEffect(ancestor)) {
      case "scope":
        if (!selectorsRemoved) {
          return false;
        }
        break;
      case "remove":
        selectorsRemoved = true;
        break;
      case "unknown":
        return false;
    }
  }

  return true;
}

const ruleFunction: StylelintRule = (primary) => (root, result) => {
  const validOptions = stylelint.utils.validateOptions(result, ruleName, {
    actual: primary,
    possible: ["always"],
  });

  if (!validOptions) {
    return;
  }

  root.walkAtRules(MEDIA_AT_RULE, (atRule) => {
    if (isUnscopedMedia(atRule)) {
      stylelint.utils.report({
        message: messages.rejected,
        node: atRule,
        result,
        ruleName,
      });
    }
  });
};

ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;

export default stylelint.createPlugin(ruleName, ruleFunction);

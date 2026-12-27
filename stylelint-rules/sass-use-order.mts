import stylelint from "stylelint";

import { createNamespaceUsage } from "./utils/namespace-usage.mts";
import { parseComponentPath, parseTarget, parseUse } from "./utils/sass-use.mts";

const ruleName = "local/sass-use-order";
const messages = stylelint.utils.ruleMessages(ruleName, {
  order: (url: string, laterUrl: string) => `Place "${url}" before "${laterUrl}".`,
  missingLine: (url: string) => `Add an empty line before "${url}", it starts a new group.`,
  redundantLine: (url: string) => `Remove the empty line before "${url}", it belongs to the same group.`,
});

const USE_AT_RULE = /^use$/i;
const EMPTY_LINE = /\n[^\S\n]*\n/;

/** De groepen, van ver weg naar dichtbij. */
const GROUPS = ["sass", "general", "otherComponent", "ownComponent"] as const;

interface LoadedModule {
  url: string;
  group: number;
  /** `false` als het bestand alleen direct styling maakt. De volgorde bepaalt dan de volgorde in de CSS. */
  sortable: boolean;
}

function getGroup(url: string, file: string): number {
  if (url.startsWith("sass:")) {
    return GROUPS.indexOf("sass");
  }

  const target = parseTarget(url, file);

  if (!target) {
    return GROUPS.indexOf("general");
  }

  return GROUPS.indexOf(target.component === parseComponentPath(file)?.component ? "ownComponent" : "otherComponent");
}

function belongsBefore(current: LoadedModule, earlier: LoadedModule): boolean {
  if (current.group !== earlier.group) {
    return current.group < earlier.group;
  }

  return current.sortable && earlier.sortable && current.url < earlier.url;
}

/**
 * Vier groepen met een lege regel ertussen: Sass zelf, algemene bestanden, andere componenten en het eigen component.
 * Binnen een groep is de volgorde alfabetisch op pad. De volgorde wordt niet automatisch hersteld, omdat dat de CSS kan
 * veranderen.
 */
const ruleFunction: stylelint.Rule<"always"> = (primary) => (root, result) => {
  const validOptions = stylelint.utils.validateOptions(result, ruleName, {
    actual: primary,
    possible: ["always"],
  });

  const file = root.source?.input.file;

  if (!validOptions || !file) {
    return;
  }

  const isNamespaceUsed = createNamespaceUsage(root);
  const modules: LoadedModule[] = [];

  root.each((node) => {
    const use = node.type === "atrule" && USE_AT_RULE.test(node.name) ? parseUse(node.params) : undefined;

    if (!use) {
      return;
    }

    const { url } = use;
    const current = { url, group: getGroup(url, file), sortable: isNamespaceUsed(use.alias ?? use.name) };
    const previous = modules.at(-1);
    const later = modules.find((earlier) => belongsBefore(current, earlier));

    modules.push(current);

    if (later) {
      stylelint.utils.report({ message: messages.order(url, later.url), node, result, ruleName });

      return;
    }

    const before = node.raws.before ?? "";
    const startsGroup = previous?.group !== current.group;

    if (!previous || node.prev()?.type !== "atrule" || startsGroup === EMPTY_LINE.test(before)) {
      return;
    }

    stylelint.utils.report({
      message: startsGroup ? messages.missingLine(url) : messages.redundantLine(url),
      node,
      result,
      ruleName,
      fix: () => {
        const newline = before.includes("\r\n") ? "\r\n" : "\n";

        node.raws.before = startsGroup ? newline + newline : newline;
      },
    });
  });
};

ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;
ruleFunction.meta = { url: "", fixable: true };

export default stylelint.createPlugin(ruleName, ruleFunction);

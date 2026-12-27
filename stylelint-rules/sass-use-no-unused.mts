import { pathToFileURL } from "node:url";

import { Logger, compileString } from "sass-embedded";
import stylelint from "stylelint";

import { createNamespaceUsage } from "./utils/namespace-usage.mts";
import { parseUse } from "./utils/sass-use.mts";

const ruleName = "local/sass-use-no-unused";
const messages = stylelint.utils.ruleMessages(ruleName, {
  rejected: (url: string) => `Remove "${url}", it is not used and does not render any styling.`,
});

const USE_AT_RULE = /^use$/i;
const CONFIGURATION = /\swith\s*\(/;

/** Compileert alleen de geladen module. Een module die niet compileert, meldt de build al. */
function rendersStyling(url: string, file: string): boolean {
  try {
    const { css } = compileString(`@use "${url}" as module;`, { url: pathToFileURL(file), logger: Logger.silent });

    return css.trim() !== "";
  } catch {
    return true;
  }
}

/**
 * Een `@use` is ongebruikt als het bestand niets uit de namespace gebruikt, en de module zelf ook geen styling maakt.
 * Een `@use` met `with (...)` telt niet mee, want die stelt een module in voor andere bestanden.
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

  root.walkAtRules(USE_AT_RULE, (atRule) => {
    const use = parseUse(atRule.params);

    if (!use || use.alias === "*" || CONFIGURATION.test(atRule.params)) {
      return;
    }

    if (!isNamespaceUsed(use.alias ?? use.name) && !rendersStyling(use.url, file)) {
      stylelint.utils.report({ message: messages.rejected(use.url), node: atRule, result, ruleName });
    }
  });
};

ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;

export default stylelint.createPlugin(ruleName, ruleFunction);

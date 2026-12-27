import stylelint from "stylelint";

import { parseComponentPath, parseTarget, parseUse } from "./utils/sass-use.mts";

const ruleName = "local/sass-use-namespace";
const messages = stylelint.utils.ruleMessages(ruleName, {
  namespace: (actual: string, expected: string) => `Use namespace "${expected}" instead of "${actual}".`,
  redundant: (name: string) => `Remove "as ${name}", this already is the default namespace.`,
  subcomponent: (component: string) => `Only load files of "${component}" itself from outside that component.`,
});

const USE_AT_RULE = /^use$/i;
const COMPONENT_PART_KINDS = ["variables", "mixins", "functions"];

/**
 * Voor variables, mixins en functions van een component is de namespace `<naam>-<soort>`, bijvoorbeeld
 * `grid-variables`. Voor al het andere is het de namespace die Sass zelf kiest, zonder `as`.
 * Zie ook website/docs/voor-maintainers/werk-afspraken.md.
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

  const ownComponent = parseComponentPath(file)?.component;

  root.walkAtRules(USE_AT_RULE, (atRule) => {
    const report = (message: string) => stylelint.utils.report({ message, node: atRule, result, ruleName });
    const use = parseUse(atRule.params);

    if (!use) {
      return;
    }

    const { alias, name, kind } = use;
    const target = parseTarget(use.url, file);

    if (target?.file && target.component !== ownComponent && name !== target.component) {
      report(messages.subcomponent(target.component));

      return;
    }

    const expected = target?.file && kind && COMPONENT_PART_KINDS.includes(kind) ? `${name}-${kind}` : name;

    if ((alias ?? name) !== expected) {
      report(messages.namespace(alias ?? name, expected));
    } else if (alias === name) {
      report(messages.redundant(alias));
    }
  });
};

ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;

export default stylelint.createPlugin(ruleName, ruleFunction);

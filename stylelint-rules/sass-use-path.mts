import stylelint from "stylelint";

const ruleName = "local/sass-use-path";
const messages = stylelint.utils.ruleMessages(ruleName, {
  rejected: (part: string) => `Remove "${part}" from the path.`,
});

const LOAD_AT_RULE = /^(?:use|forward)$/i;
const REDUNDANT_PARTS = [
  { part: "./", pattern: /(?<=^["'])\.\// },
  { part: ".scss", pattern: /(?<=^["'][^"']+)\.scss(?=["'])/ },
];

/**
 * Sass vindt een bestand ook zonder `./` en zonder `.scss`. Zonder deze delen is een pad overal hetzelfde geschreven.
 * De regel `scss/load-partial-extension` ziet de extensie niet als er `as` achter het pad staat.
 */
const ruleFunction: stylelint.Rule<"always"> = (primary) => (root, result) => {
  const validOptions = stylelint.utils.validateOptions(result, ruleName, {
    actual: primary,
    possible: ["always"],
  });

  if (!validOptions) {
    return;
  }

  root.walkAtRules(LOAD_AT_RULE, (atRule) => {
    for (const { part, pattern } of REDUNDANT_PARTS) {
      if (pattern.test(atRule.params)) {
        stylelint.utils.report({
          message: messages.rejected(part),
          node: atRule,
          result,
          ruleName,
          fix: () => {
            atRule.params = atRule.params.replace(pattern, "");
          },
        });
      }
    }
  });
};

ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;
ruleFunction.meta = { url: "", fixable: true };

export default stylelint.createPlugin(ruleName, ruleFunction);

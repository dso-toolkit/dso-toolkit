import stylelint from "stylelint";

const ruleName = "local/no-root-media-queries";
const messages = stylelint.utils.ruleMessages(ruleName, {
  rejected: "Nest this @media query inside the selector it applies to.",
});

const ruleFunction = (primary) => (root, result) => {
  const validOptions = stylelint.utils.validateOptions(result, ruleName, {
    actual: primary,
    possible: ["always"],
  });

  if (validOptions) {
    root.walkAtRules("media", (atRule) => {
      if (atRule.parent?.type === "root") {
        stylelint.utils.report({
          message: messages.rejected,
          node: atRule,
          result,
          ruleName,
        });
      }
    });
  }
};

ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;

export default stylelint.createPlugin(ruleName, ruleFunction);

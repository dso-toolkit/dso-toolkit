import { dirname, resolve } from "node:path";

import stylelint from "stylelint";

const ruleName = "local/sass-use-namespace";
const messages = stylelint.utils.ruleMessages(ruleName, {
  namespace: (actual: string, expected: string) => `Use namespace "${expected}" instead of "${actual}".`,
  redundant: (name: string) => `Remove "as ${name}", this already is the default namespace.`,
  subcomponent: (component: string) => `Only load files of "${component}" itself from outside that component.`,
});

const USE_AT_RULE = /^use$/i;
const USE_PARAMS = /^["'](?<url>[^"']+)["'](?:\s+as\s+(?<alias>\*|[\w-]+))?/;
const COMPONENT_PATH = /\/(?:functional-)?components\/(?<component>[^/]+)(?:\/(?<file>.+))?$/;
const COMPONENT_PART_KINDS = ["variables", "mixins", "functions"];

/** Geeft het component (de map onder `components`) en het bestand daarbinnen, of `undefined` buiten een component. */
function parseComponentPath(path: string) {
  return COMPONENT_PATH.exec(path.replaceAll("\\", "/"))?.groups;
}

/**
 * Splitst de bestandsnaam: "../grid/grid.variables.scss" heeft name "grid" en kind "variables".
 * De name is ook de namespace die Sass zelf kiest, want Sass negeert alles vanaf de eerste punt.
 */
function parseUrl(url: string) {
  const fileName = url.split(/[/:]/).at(-1) ?? url;
  const [name = "", kind = ""] = fileName
    .replace(/^_/, "")
    .replace(/\.scss$/, "")
    .split(".");

  return { name, kind };
}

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
    const { url, alias } = USE_PARAMS.exec(atRule.params)?.groups ?? {};

    if (!url) {
      return;
    }

    const { name, kind } = parseUrl(url);
    const target = url.startsWith("sass:") ? undefined : parseComponentPath(resolve(dirname(file), url));

    if (target?.file && target.component !== ownComponent && name !== target.component) {
      report(messages.subcomponent(target.component));

      return;
    }

    const expected = target?.file && COMPONENT_PART_KINDS.includes(kind) ? `${name}-${kind}` : name;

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

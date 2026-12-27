/** @type {import("stylelint").Config} */
module.exports = {
  extends: "stylelint-config-recommended-scss",
  reportNeedlessDisables: true,
  reportInvalidScopeDisables: true,
  reportDescriptionlessDisables: true,
  defaultSeverity: "error",
  plugins: [
    "stylelint-use-logical-spec",
    "./stylelint-rules/no-root-media-queries.mts",
    "./stylelint-rules/sass-use-namespace.mts",
    "./stylelint-rules/sass-use-no-unused.mts",
    "./stylelint-rules/sass-use-order.mts",
    "./stylelint-rules/sass-use-path.mts",
  ],
  rules: {
    // ex @infoprojects/stylelint-config-scss
    "no-descending-specificity": null,
    "scss/at-mixin-argumentless-call-parentheses": "always",
    // local
    "declaration-property-value-disallowed-list": {
      "text-overflow": ["ellipsis"],
      "white-space": ["nowrap"],
    },
    "liberty/use-logical-spec": "always",
    "no-invalid-position-declaration": null,
    "local/no-root-media-queries": ["always", { severity: "warning" }],
    "local/sass-use-namespace": "always",
    "local/sass-use-no-unused": "always",
    "local/sass-use-order": "always",
    "local/sass-use-path": "always",
  },
};

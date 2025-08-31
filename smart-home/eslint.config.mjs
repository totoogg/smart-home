import eslint from "@eslint/js";
import tsEslint from "typescript-eslint";
import angular from "angular-eslint";
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import eslintConfigPrettier from "eslint-config-prettier";
import eslintPluginUnicorn from "eslint-plugin-unicorn";

const APP_PREFIX = "app";

export default tsEslint.config(
  {
    files: ["**/*.ts"],
    languageOptions: {
      ecmaVersion: 5,
      sourceType: "script",
      parserOptions: {
        project: ["tsconfig.eslint.json"],
        createDefaultProgram: false,
      },
    },
    extends: [
      eslint.configs.all,
      ...tsEslint.configs.all,
      ...angular.configs.tsAll,
      eslintPluginUnicorn.configs.recommended,
    ],
    plugins: {
      typescriptEslint,
    },
    processor: angular.processInlineTemplates,
    rules: {
      complexity: [
        "error",
        {
          max: 10,
        },
      ],
      "max-len": [
        "error",
        {
          code: 300,
        },
      ],
      "max-lines-per-function": [
        "error",
        {
          max: 30,
        },
      ],

      "no-plusplus": ["error", { allowForLoopAfterthoughts: true }],
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
      "@angular-eslint/component-class-suffix": "off",
      "@angular-eslint/no-developer-preview": "off",
      "one-var": ["error", { var: "never" }],
      "@typescript-eslint/no-magic-numbers": [
        "error",
        { ignoreReadonlyClassProperties: true },
      ],
      "@typescript-eslint/explicit-member-accessibility": [
        "error",
        {
          accessibility: "no-public",
        },
      ],
      "@angular-eslint/directive-selector": [
        "error",
        {
          type: "attribute",
          prefix: APP_PREFIX,
          style: "camelCase",
        },
      ],
      "one-var": ["error", { var: "never" }],
      "@typescript-eslint/no-magic-numbers": [
        "error",
        { ignoreReadonlyClassProperties: true },
      ],
      "@angular-eslint/component-selector": [
        "error",
        {
          type: "element",
          prefix: APP_PREFIX,
          style: "kebab-case",
        },
      ],
      "no-warning-comments": ["error", { terms: ["warn"] }],
      "capitalized-comments": [
        "error",
        "always",
        { ignoreConsecutiveComments: true },
      ],
      "no-implicit-coercion": "off",
      "no-ternary": "off",
      "no-implicit-globals": "off",
      "@angular-eslint/prefer-standalone": "off",
      "@angular-eslint/directive-class-suffix": "off",
      "@typescript-eslint/no-explicit-any": "error",
      strict: "off",
      "unicorn/no-null": "off",
      "new-cap": "off",
      "sort-keys": "off",
      "@typescript-eslint/no-extraneous-class": "off",
      "@typescript-eslint/prefer-readonly-parameter-types": "off",
      "@typescript-eslint/consistent-type-imports": "off",
      "@typescript-eslint/max-params": ["error", { max: 3 }],
      "@typescript-eslint/class-methods-use-this": [
        "error",
        {
          ignoreClassesThatImplementAnInterface: true,
          ignoreOverrideMethods: true,
          exceptMethods: [
            "ngOnInit",
            "ngOnDestroy",
            "saveToken",
            "getToken",
            "removeToken",
            "destroyToken",
            "isAuthResponse",
          ],
        },
      ],
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "property",
          format: null,
          filter: {
            regex: "^(host|ngOnInit|ngAfterViewInit)$",
            match: false,
          },
        },
      ],
      "@typescript-eslint/unbound-method": [
        "error",
        {
          ignoreStatic: true,
        },
      ],
    },
  },
  {
    files: ["**/*.html"],
    extends: [...angular.configs.templateAll],
    rules: {
      "@angular-eslint/template/no-call-expression": "off",
      "@angular-eslint/template/i18n": "off",
      "@angular-eslint/template/cyclomatic-complexity": [
        "error",
        {
          maxComplexity: 10,
        },
      ],
    },
  },
  {
    files: ["**/*.spec.ts"],
    rules: {
      "max-lines-per-function": "off",
    },
  },
  eslintConfigPrettier,
);

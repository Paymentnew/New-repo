export default [
  {
    files: ["**/*.js"],
    languageOptions: { globals: { URL: "readonly" } },
    rules: {
      "no-constant-condition": "error",
      "no-duplicate-imports": "error",
      "no-undef": "error",
      "no-unreachable": "error",
      "no-unused-vars": "error",
    },
  },
];

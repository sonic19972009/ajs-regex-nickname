export default [
  {
    files: ["**/*.js"], // применяем к всем JS файлам
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly",
        describe: "readonly",
        it: "readonly",
        before: "readonly",
        after: "readonly"
      }
    },
    rules: {
      "no-unused-vars": "warn",
      "no-console": "off"
    },
    ignores: ["dist/**", "node_modules/**"] // заменяет .eslintignore
  }
];

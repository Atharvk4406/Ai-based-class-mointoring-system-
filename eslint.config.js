import firebaseRulesPlugin from "@firebase/eslint-plugin-security-rules";

export default [
  {
    ignores: ["dist/**/*", "node_modules/**/*", "project-revival-main/**/*"],
  },
  firebaseRulesPlugin.configs["flat/recommended"],
];

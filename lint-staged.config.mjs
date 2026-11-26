export default {
  "*.{ts,tsx}": ["eslint"],
  "*": () => "npx playwright test --config tests/playwright.config.ts",
};

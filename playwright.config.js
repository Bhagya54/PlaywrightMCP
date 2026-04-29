const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  reporter: [['html', { outputFolder: 'demo/execution_report', open: 'never' }]],
  use: {
    headless: true,
    screenshot: 'on',
  },
});

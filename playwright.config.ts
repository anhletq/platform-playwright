import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  workers: 1,

  reporter: 'html',

  use: {
    baseURL: 'https://testing.platformforge.dev',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
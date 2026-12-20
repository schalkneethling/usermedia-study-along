import { defineConfig, devices } from '@playwright/test';

// Only Chromium has <usermedia>. Other browsers show the fallback text, which
// needs no automated test.
export default defineConfig({
  testDir: 'e2e',
  use: {
    baseURL: 'http://localhost:5173',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
          executablePath: process.env.CHROME_PATH,
        },
      },
    },
  ],
  webServer: {
    command: 'npm start',
    reuseExistingServer: true,
    url: 'http://localhost:5173',
  },
});

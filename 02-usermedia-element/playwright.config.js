import { defineConfig, devices } from '@playwright/test';

const fakeDevices = '--use-fake-device-for-media-stream';
const alwaysAllow = '--use-fake-ui-for-media-stream';

export default defineConfig({
  testDir: 'e2e',
  use: {
    baseURL: 'http://localhost:5173',
  },
  projects: [
    {
      name: 'chromium',
      testIgnore: /prompt-closed/,
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: { args: [fakeDevices, alwaysAllow], executablePath: process.env.CHROME_PATH },
      },
    },
    {
      // No fake prompt: headless Chromium closes the real prompt without an answer.
      name: 'chromium-prompt-closed',
      testMatch: /prompt-closed/,
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: { args: [fakeDevices], executablePath: process.env.CHROME_PATH },
      },
    },
    {
      name: 'firefox',
      testIgnore: /prompt-closed/,
      use: {
        ...devices['Desktop Firefox'],
        launchOptions: {
          firefoxUserPrefs: {
            'media.navigator.streams.fake': true,
            'media.navigator.permission.disabled': true,
          },
        },
      },
    },
    {
      name: 'webkit',
      testIgnore: /prompt-closed/,
      use: {
        ...devices['Desktop Safari'],
        permissions: ['camera', 'microphone'],
      },
    },
  ],
  webServer: {
    command: 'node server.mjs',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
  },
});

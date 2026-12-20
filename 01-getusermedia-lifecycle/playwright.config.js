import { defineConfig, devices } from '@playwright/test';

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
          // Chromium switches: a made-up camera and microphone, and a prompt that always says Allow.
          args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
          executablePath: process.env.CHROME_PATH,
        },
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        launchOptions: {
          // Firefox preferences: fake devices, and no permission prompt.
          firefoxUserPrefs: {
            'media.navigator.streams.fake': true,
            'media.navigator.permission.disabled': true,
          },
        },
      },
    },
    {
      name: 'webkit',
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

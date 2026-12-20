import { expect, test } from '@playwright/test';
import { messages } from '../src/messages.js';

// getTracks() order is left to each engine, so either kind may come first.
// \s stands in for the space after the colon, which YAML would read as a mapping.
const liveTrack = String.raw`/^(audio|video), ".*":\slive, enabled, not muted$/`;
const endedTrack = String.raw`/^(audio|video), ".*":\sended, enabled, not muted$/`;

// Chromium's accessibility tree exposes <usermedia> as a button named
// "Use microphone and camera", but Playwright computes roles from the DOM and
// sees an element it does not know as generic. So in Chromium the element is
// located by its tag; everywhere else the fallback button is located by role.
function captureControl(page, browserName) {
  return browserName === 'chromium'
    ? page.locator('usermedia')
    : page.getByRole('button', { name: 'Start camera' });
}

// <usermedia> ignores presses for a short time after it is attached, so keep
// pressing until the stream arrives.
async function startCapture(page, browserName) {
  const control = captureControl(page, browserName);
  const status = page.getByRole('status');
  await expect(async () => {
    await control.click();
    await expect(status).toHaveText(messages.gotStream(2), { timeout: 500 });
  }).toPass();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('the capture button starts a stream with live audio and video tracks', async ({ page, browserName }) => {
  await startCapture(page, browserName);

  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - main:
      - button "Stop camera"
      - status: ${JSON.stringify(messages.gotStream(2))}
      - region "Tracks":
        - list "Tracks":
          - listitem: ${liveTrack}
          - listitem: ${liveTrack}
  `);
});

test('stopping the camera ends every track', async ({ page, browserName }) => {
  await startCapture(page, browserName);
  await page.getByRole('button', { name: 'Stop camera' }).click();

  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - main:
      - button "Stop camera" [disabled]
      - status: ${JSON.stringify(messages.stopped)}
      - region "Tracks":
        - list "Tracks":
          - listitem: ${endedTrack}
          - listitem: ${endedTrack}
  `);
});

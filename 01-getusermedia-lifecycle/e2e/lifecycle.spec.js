import { expect, test } from '@playwright/test';
import { messages } from '../src/messages.js';

// getTracks() order is left to each engine, so either kind may come first.
// \s stands in for the space after the colon, which YAML would read as a mapping.
const liveTrack = String.raw`/^(audio|video), ".*":\slive, enabled, not muted$/`;
const endedTrack = String.raw`/^(audio|video), ".*":\sended, enabled, not muted$/`;

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('starting the camera lists live audio and video tracks', async ({ page }) => {
  await page.getByRole('button', { name: 'Start camera' }).click();

  const tracks = page.getByRole('list', { name: 'Tracks' }).getByRole('listitem');
  await expect(tracks).toHaveCount(2);
  await expect(tracks.filter({ hasText: /^audio/ })).toContainText('live');
  await expect(tracks.filter({ hasText: /^video/ })).toContainText('live');
});

test('hiding the preview leaves every track live', async ({ page }) => {
  await page.getByRole('button', { name: 'Start camera' }).click();
  await page.getByRole('button', { name: 'Hide preview' }).click();

  await expect(page.locator('video')).toHaveCount(0);
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - main:
      - button "Hide preview"
      - button "Stop camera"
      - region "Tracks":
        - list "Tracks":
          - listitem: ${liveTrack}
          - listitem: ${liveTrack}
  `);
});

test('stopping the camera ends every track', async ({ page }) => {
  await page.getByRole('button', { name: 'Start camera' }).click();
  await page.getByRole('button', { name: 'Stop camera' }).click();

  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - main:
      - button "Hide preview" [disabled]
      - button "Stop camera" [disabled]
      - status: ${JSON.stringify(messages.stopped)}
      - region "Tracks":
        - list "Tracks":
          - listitem: ${endedTrack}
          - listitem: ${endedTrack}
  `);
});

test('an impossible requirement fails with OverconstrainedError', async ({ page }) => {
  await page.getByLabel('What to ask for').selectOption('impossible');
  await page.getByRole('button', { name: 'Start camera' }).click();

  const status = page.getByRole('status');
  await expect(status).not.toHaveText(messages.asking);

  // Engines differ on whether they reveal the constraint name, so accept either message.
  expect([messages.constraintNotMet('width'), messages.unnamedConstraintNotMet]).toContain(
    await status.textContent(),
  );
});

test('a preference is bent to fit the camera', async ({ page }) => {
  await page.getByLabel('What to ask for').selectOption('ideal');
  await page.getByRole('button', { name: 'Start camera' }).click();

  await expect(page.getByRole('status')).toHaveText(messages.gotStream(1));
});

test('a failed request after a successful one clears the tracks and disables the controls', async ({ page }) => {
  await page.getByRole('button', { name: 'Start camera' }).click();
  await expect(page.getByRole('list', { name: 'Tracks' }).getByRole('listitem')).toHaveCount(2);

  await page.getByLabel('What to ask for').selectOption('impossible');
  await page.getByRole('button', { name: 'Start camera' }).click();

  await expect(page.getByRole('list', { name: 'Tracks' }).getByRole('listitem')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Hide preview' })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Stop camera' })).toBeDisabled();
});

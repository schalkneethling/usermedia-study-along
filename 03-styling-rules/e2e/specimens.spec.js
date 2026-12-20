import { expect, test } from '@playwright/test';
import { messages } from '../src/messages.js';

// Playwright computes roles from the DOM and sees <usermedia> as generic, so
// it is located by its tag.
function captureControl(page) {
  return page.locator('usermedia');
}

// A press soon after <usermedia> is laid out fires error. The element has no
// standard way to say whether it is ready, so keep pressing until a stream
// arrives.
async function pressUntilStream(page) {
  const lastPress = page.getByRole('status');
  await expect(async () => {
    await captureControl(page).click();
    await expect(lastPress).toHaveText(messages.gotStream(2), { timeout: 500 });
  }).toPass();
}

// These tests check that the page reports each event. Which reason Chrome
// gives in error.message is not standardized, so only the name is checked.

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('an element with no author styles hands over a stream', async ({ page }) => {
  await pressUntilStream(page);

  await expect(page.locator('dl')).toMatchAriaSnapshot(`
    - term: Last press
    - definition:
      - status: ${JSON.stringify(messages.gotStream(2))}
  `);
});

test('a press on an element with low contrast fires error', async ({ page }) => {
  await page.getByLabel('Declaration').selectOption({ label: 'color: #777; background-color: #888' });
  await captureControl(page).click();

  await expect(page.getByRole('status')).toHaveText(/^error: InvalidStateError: /);
});

test('a press from script fires error', async ({ page }) => {
  await page.getByRole('button', { name: 'Press it from script' }).click();

  await expect(page.getByRole('status')).toHaveText(/^error: InvalidStateError: /);
});

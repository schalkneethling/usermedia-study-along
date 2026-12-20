import { expect, test } from '@playwright/test';
import { messages } from '../src/messages.js';

test('closing the prompt fires cancel, not error', async ({ page }) => {
  await page.goto('/');
  // Playwright sees <usermedia> as generic, so it is located by its tag.
  const control = page.locator('usermedia');
  const status = page.getByRole('status');

  // <usermedia> ignores presses for a short time after it is attached.
  await expect(async () => {
    await control.click();
    await expect(status).toHaveText(messages.cancelled, { timeout: 500 });
  }).toPass();
});

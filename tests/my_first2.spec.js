import { test, expect } from '@playwright/test';

test('My First Test', async ({ page }) => {
  await page.goto('http://www.google.com'); //
  await expect(page).toHaveTitle('Google')
  //await expect(page).toHaveTitle(/Playwright/);
});
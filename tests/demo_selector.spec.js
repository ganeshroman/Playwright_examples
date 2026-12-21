// @ts-check
import { test, expect } from '@playwright/test';

test('Selector demo', async ({ page }) => {
  await page.goto('http://www.saucedemo.com'); //
  

  // using any object property
  await page.click('id=user-name');
  await page.locator('id=user-name').fill('Edison');
  await page.locator('[id=user-name]').fill('Einstein');

  // using css selector by inspect element and right click on selected element in inspect window and then copy ->selector
// #login-button

await page.locator('#login-button').click();

// using XPath
await page.locator('xpath=//input[@name="password"]').fill('Faraday');
//await page.locator('//input[@name=password]').fill('Ramanujan');

await page.pause();
await page.locator('text=LOGIN').click();
await page.locator('input:has-text("LOGIN")').click();


});


/*
npx playwright test ./tests/demo_selector.spec.js --project chromium --headed 

*/
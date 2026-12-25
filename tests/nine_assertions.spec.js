// @ts-check
import { test, expect } from '@playwright/test';

test('Assertions Demo', async ({ page }) => {


    await page.goto('https://kitchen.applitools.com/');
    //await page.pause()

    //Assertions
    // Check element is present or not
    await expect(page.getByRole('heading', { name: 'The Kitchen' })).toHaveCount(1);
if(await page.$('text=The Kitchen')){
      await page.locator('text=The Kitchen').click();
}

// Check element visible or Hidden, because of soft assertion will continue next step on failure.
await expect(page.locator('text=The Kitchen')).toBeVisible();
await expect.soft(page.locator('text=The Kitchen')).toBeHidden();

// Check element visible Enable or disable.
await expect(page.locator('text=The Kitchen')).toBeEnabled();
await expect.soft(page.locator('text=The Kitchen')).toBeDisabled();

// To check text
await expect(page.locator('text=The Kitchen')).toHaveText('The Kitchen');
await expect.soft(page.locator('text=The Kitchen')).not.toHaveText('The Kitchen');

await expect(page.locator('text=The Kitchen')).toHaveAttribute('class',/.*css-dpmy2a/);
await expect(page.locator('text=The Kitchen')).toHaveClass(/.*css-dpmy2a/);
await expect(page).toHaveURL('https://kitchen.applitools.com/');
await expect(page).toHaveTitle(/.*Kitchen/);

await page.pause();
//Visual validation with Screenshots
await expect(page).toHaveScreenshot();


});



/*

npx playwright test ./tests/nine_assertions.spec.js --project chromium --headed
*/
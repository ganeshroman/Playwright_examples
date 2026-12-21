const { test, expect } = require('@playwright/test');

// not working

// Run tests in this file sequentially since they share state
test.describe.configure({ mode: 'serial' });

test.describe('Shared Context and Page Flow', () => {
  let context;
  let page;

  test.beforeAll(async ({ browser }) => {
    // 1. Create a single browser context
    context = await browser.newContext();
    // 2. Create a single page within that context
    page = await context.newPage();
    context.tracing.start(
        {
            snapshots: true,
            screenshots: true
        });




    // Optional: Perform a one-time setup action like logging in
    // await page.goto('https://google.com');
  });

  test.afterAll(async () => {
    // Clean up resources after all tests in this block finish

    await context.tracing.stop({ path: 'test1_trace_hooks2.zip' })
    await page.close();
    await context.close();
  });

  test('Step 1: Verify initial page load', async () => {
    // Notice we do NOT pass { page } in the arguments here; we use the shared 'page' variable
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('Step 2: Navigate using the same page and session', async () => {
    // Continues right where Step 1 left off
    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  });
});
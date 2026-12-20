import { test, expect } from '@playwright/test';

// not working

let mcontext;
let mpage;

test.beforeAll(async ({ browser, page }) => {

    mcontext = await browser.newContext();

    mcontext.tracing.start(
        {
            snapshots: true,
            screenshots: true
        });
        
        mpage=await mcontext.newPage;

})


test.afterAll(async () => {
    await mcontext.tracing.stop({ path: 'test1_trace_hooks.zip' })
})

test('has title hooks', async () => {
    /*await context.tracing.start(
      {
          snapshots : true,
          screenshots : true 
      });
      */


    await mpage.goto('https://playwright.dev/'); //

    // Expect a title "to contain" a substring.
    await expect(mpage).toHaveTitle(/Playwright/);


});

test('get started link hooks', async () => {
    await mpage.goto('https://playwright.dev/'); // 

    // Click the get started link.
    await mpage.getByRole('link', { name: 'Get started' }).click();

    // Expects page to have a heading with the name of Installation.
    await expect(mpage.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

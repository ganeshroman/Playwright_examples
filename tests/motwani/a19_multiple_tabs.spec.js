
const { test, expect } = require('@playwright/test')

test("Working with multiple tabs", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    page.goto('https://freelance-learn-automation.vercel.app/login')

    const [newPage1] = await Promise.all(
        [
            context.waitForEvent("page"),
            page.locator("(//a[contains(@href,'facebook')])[1]").click()
        ])

    await newPage1.waitForTimeout(2000);
    await newPage1.locator("(//input[@name='email'])[2]").fill("Ganesh@email.com");
    await newPage1.waitForTimeout(3000);
    await newPage1.close();

    await page.locator("#email1").fill("admin@email.com");
    await page.waitForTimeout(3000);




});


/*

npx playwright test ./tests/motwani/a19_multiple_tabs.spec.js --project chromium --headed

*/

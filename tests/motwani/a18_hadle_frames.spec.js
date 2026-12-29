

const { test, expect } = require('@playwright/test')

test("Handle Iframe demo", async ({ page }) => {
    await page.goto("https://docs.oracle.com/javase/8/docs/api/");


    const iframe1 = await page.frameLocator("//frame[@name='packageListFrame']");
    await iframe1.locator("//a[text()='java.applet']").click();
    await page.pause();

});


/*
npx playwright test ./tests/motwani/a18_hadle_frames.spec.js --project chromium --headed

*/
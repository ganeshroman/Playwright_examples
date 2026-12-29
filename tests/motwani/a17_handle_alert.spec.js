const { test, expect } = require('@playwright/test')

test("Handle Alert demo", async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async (d) => {
        expect(d.type()).toContain("alert");
        expect(d.message()).toContain('I am a JS Alert');
        await d.accept();
    });

    await page.locator("//button[text()='Click for JS Alert']").click();

    await page.waitForTimeout(2000);

});


test("Handle Confirm demo", async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async (dialogWindow) => {
        expect(dialogWindow.type()).toContain("confirm");
        expect(dialogWindow.message()).toContain('I am a JS Confirm');
        await dialogWindow.accept();
        //await dialogWindow.dismiss();
    });

    await page.locator("//button[text()='Click for JS Confirm']").click();
    await page.waitForTimeout(2000);


});


test("Handle Prompt demo", async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async (dialogWindow) => {
        expect(dialogWindow.type()).toContain("prompt");
        expect(dialogWindow.message()).toContain('I am a JS prompt');
        await dialogWindow.accept("Ganesh");
        //await dialogWindow.dismiss();
    });

    await page.locator("//button[text()='Click for JS Prompt']").click();

    await page.waitForTimeout(2000);
});


/*
 npx playwright test ./tests/motwani/a17_handle_alert.spec.js --project chromium --headed
https://the-internet.herokuapp.com/javascript_alerts

*/
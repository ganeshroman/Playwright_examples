const {test, expect} = require('@playwright/test')


test("verify file upload", async({page})=>{


    await page.goto('https://the-internet.herokuapp.com/upload');
    await page.locator("#file-upload").setInputFiles("/Users/ganeshvroman/Desktop/image.jpeg");
    await page.locator("#file-submit").click();

    await expect(await page.locator("//h3")).toHaveText("File Uploaded!");
    await page.waitForTimeout(2000);

});
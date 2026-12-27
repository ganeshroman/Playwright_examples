const { test,expect } = require("@playwright/test")

test.use({viewport:{width:1500, height:1000}});


test("valid Login", async({page})=>{


    await page.pause();
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    console.log(await page.viewportSize().width);
    console.log(await page.viewportSize().height);

    await page.getByPlaceholder("Username").type("Admin",{delay:200});
    await page.locator("input[name='password']").fill("admin123",{delay:200}); 
    await page.locator("//button[@type='submit']").click(); //xPath
    await page.waitForTimeout(3000);
    await expect(page).toHaveURL(/dashboard/);

    await page.getByAltText("profile picture").first().click();
    await page.getByText("Logout").click();
    await page.waitForTimeout(3000);
    await expect(page).toHaveURL(/login/);

});

/*
npx playwright test ./tests/motwani/a5_login.spec.js --project chromium --headed
npx playwright show-report

*/


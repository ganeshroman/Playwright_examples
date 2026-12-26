const{test,expect} =require('@playwright/test')


test("Verify error messages", async({page})=>{

    //await page.waitForTimeout(5000);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    
    await page.getByPlaceholder('Username').fill("Admin");
    await page.getByPlaceholder('Password').fill("wrong");
    await page.locator("//button[normalize-space()='Login']").click();

    //await page.pause();
    await page.waitForTimeout(3000)
    const errorMessage=await page.locator("//p[contains(@class,'oxd-alert-content-text')]").allTextContents();
    
    console.log("Error message is "+errorMessage);
    // expect(errorMessage.includes("Invalid")).toBeTruthy();
    expect(errorMessage === "Invalid credentials").toBeTruthy();
    // showing failed actual Truty it must be passed


});

/*
npx playwright test ./tests/motwani/a5_error_msg.spec.js --project chromium --headed


*/


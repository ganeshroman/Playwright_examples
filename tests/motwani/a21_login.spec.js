
const { test, expect } = require('@playwright/test');
const testObject = JSON.parse(JSON.stringify(require("./a21_test_data.json")));
const testArray = JSON.parse(JSON.stringify(require("./a21_login_users_array.json")));
//const testObject=const userData = require('./a21_test_data.json');


test.describe("Data driven login test", function () {

    for (const data of testArray) {

        test.describe(`Login with users ${data.id}`, function () {


            test("Login to application by multiple users", async ({ page }) => {


                await page.goto('https://freelance-learn-automation.vercel.app/login');
                await page.locator("//input[@id='email1']").fill(data.username);
                await page.locator("//input[@id='password1']").fill(data.password);
                await page.pause();

            });
        })
    }
})

//test.skip("Login to application using JSON file data", async ({ page }) => {


//    await page.goto('https://freelance-learn-automation.vercel.app/login');
//    await page.locator("//input[@id='email1']").fill(testObject.username);
//    await page.locator("//input[@id='password1']").fill(testObject.password);
//    await page.pause();

//});


/*
npx playwright test ./tests/motwani/a21_login.spec.js --project chromium --headed


*/
const { test,expect } = require("@playwright/test")


test("Dropdown select demo", async({page})=>{
    await page.goto('https://freelance-learn-automation.vercel.app/signup');

    await page.locator('#state').selectOption({label:"Goa"});
    await page.waitForTimeout(1000);
    await page.locator('#state').selectOption({value:"Himachal Pradesh"});
    await page.waitForTimeout(1000);
    await page.locator('#state').selectOption({index:4});
    await page.waitForTimeout(3000);

    const value=await page.locator('#state').textContent();
    console.log("All dropdown values "+value);

    await expect(value.includes("Kerala")).toBeTruthy();

    let state=await page.$('#state');
    let allElement = await state.$$('option');

    let ddstatus=false;
    for(let i=0;i<allElement.length;i++){
        let element=allElement[i];
        let valueElment=await element.textContent();

        console.log("value from drowdown using for loop : "+valueElment);
        if(value.includes("Rajasthan")){
            ddstatus=true;
            break;
        }

        
    }
    await expect(ddstatus).toBeTruthy();

    await page.locator("#hobbies").selectOption(['Playing','Swimming']);
    await page.waitForTimeout(3000);



});


/*

npx playwright test 
./tests/motwani/a11_dropdown.spec.js --project chromium --headed
*/
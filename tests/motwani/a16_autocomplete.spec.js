const {test, expect} = require('@playwright/test')

test("Autocomplete demo", async({page})=>{
    await page.goto("https://www.google.com")
    await page.locator("textarea[name='q']").type("Ganesh Roman");
    await page.waitForSelector("//li[@role='presentation']");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");

    await page.waitForTimeout(2000)


});


test.only("Autocomplete demo2", async({page})=>{
    
    await page.goto("https://www.google.com")
    await page.locator("textarea[name='q']").type("Ganesh Roman");
    await page.waitForTimeout(200);
    await page.waitForSelector("//li[@role='presentation']");
    const elements=await page.$$("//li[@role='presentation']");

    for(let i=0;i<elements.length;i++){
        const text=await elements[i].textContent();

        if(text.includes("linkedin")){
            await elements[i].click();
            break;

        }
    }

    await page.waitForTimeout(2000);



});


/*

npx playwri
ght test ./tests/motwani/a16_autocomplete.spec.js --project chromium
 --headed
*/
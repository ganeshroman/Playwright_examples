const {test, expect} = require('@playwright/test')

test.only("Handle Keyboard Events2", async({page})=>{
    await page.goto("https://www.google.com");
    await page.pause();
    await page.locator("textarea[name='q']").focus();
await page.keyboard.type("Ganesh Roman");
await page.keyboard.down("Shift");

for(let i=0;i<6;i++){
    await page.keyboard.press("ArrowLeft");
}

await page.keyboard.up("Shift");
await page.keyboard.press("Backspace");


});


test("Handle Keyboard Events", async({page})=>{
    await page.goto("https://www.google.com");
    
    await page.locator("textarea[name='q']").type("Ganesh Roman");
    await page.keyboard.press("Meta+A");
    await page.keyboard.press("Meta+C");
    await page.keyboard.press("Backspace");
    await page.keyboard.press("Meta+V");
    await page.waitForTimeout(2000);
    //await page.keyboard.press("Enter");
    


});


/*
npx playwright test ./tests/motwani/a15_keyboard_events.spec.js --project chromium --headed
*/
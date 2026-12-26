const {test,expect} =require('@playwright/test')


test('My First Test', async({page})=>{

    expect(12).toBe(12);

});

test.skip("My second Test", async({page})=>{

    expect(100).toBe(101);
});

test("My third Test", async({page})=>{

    expect(2.0).toBe(2.0);
});

test("My fourth Test", async({page})=>{

    expect("Mukesh").toBe("Mukesh");
    expect(true).toBeTruthy();
});

test("My fifth Test", async({page})=>{

    expect(false).toBeFalsy();

});

test("My sixth Test", async({page})=>{

    expect("Mukesh".includes("Otwani")).toBeTruthy();

    
});

/*
npx playwright test ./tests/motwani/a1_sample.spec.js --project chromium --headed

*/
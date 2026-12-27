const { test, expect } = require("@playwright/test");


test('Api GET Request', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users/2');
    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).toContain('Janet');
    console.log(await response.json());
});

test('API Post Request', async ({ request }) => {
    const response = await request.post('https://reqres.in/api/users', {
        data: {
            "name": "Rakesh",
            "job": "Teacher"
        }
    });

    expect(response.status()).toBe(201);
    const text = await response.text();
    expect(text).toContain('Rakesh');
    console.log(await response.json());



});

test('API PUT Request', async ({ request }) => {
    const response = await request.put('https://reqres.in/api/users/2', {
        data: {
            "name": "Rakesh",
            "job": "Teacher"
        }
    });

    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).toContain('Rakesh');
    console.log(await response.json());



});



test('Api DELETE Request', async ({ request }) => {

    const response = await request.delete('https://reqres.in/api/users/2');
    expect(response.status()).toBe(204);
    
});



/*
npx playwright test --ui

*/
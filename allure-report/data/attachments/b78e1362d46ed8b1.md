# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eight_login_example.spec.js >> Demo Login Test 3
- Location: tests/eight_login_example.spec.js:42:6

# Error details

```
Error: page.goto: Test ended.
Call log:
  - navigating to "https://admin-demo.nopcommerce.com/login", waiting until "load"

```

# Test source

```ts
  1  | // @ts-check
  2  | import { test, expect } from '@playwright/test';
  3  | 
  4  | test('Demo Login Test 1', async ({ page }) => {
  5  |   await page.goto('https://demo.applitools.com/'); //
  6  |   //await page.pause();
  7  | 
  8  |   await page.getByPlaceholder('Enter your username').fill("Ganesh"); // page.locator('[placeholder="Enter your username"])
  9  |   await page.getByPlaceholder('Enter your password').fill("1234");
  10 |   await page.getByRole('link', { name: 'Sign in' }).click();
  11 | 
  12 | 
  13 | });
  14 | 
  15 | // https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
  16 | 
  17 | test('Demo Login Test 2', async ({ page }) => {
  18 |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'); //
  19 |   await page.pause();
  20 | 
  21 |   await page.getByPlaceholder('Username').click();
  22 |   await page.getByPlaceholder('Username').fill('Admin');
  23 |   await page.getByPlaceholder('Password').click();
  24 |   await page.getByPlaceholder('Password').fill('admin123');
  25 |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  26 |   await page.getByText('manda user').click();
  27 |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  28 | 
  29 |   // ---------------------
  30 |   
  31 | 
  32 | 
  33 | });
  34 | 
  35 | 
  36 | 
  37 | 
  38 | 
  39 | 
  40 | // https://admin-demo.nopcommerce.com/login
  41 | // npx playwright test ./tests/eight_login_example.spec.js --project firefox --headed
  42 | test.only('Demo Login Test 3', async ({ page }) => {
  43 | 
> 44 |   await page.goto('https://admin-demo.nopcommerce.com/login');
     |              ^ Error: page.goto: Test ended.
  45 |   
  46 |   await page.pause();
  47 | 
  48 |   //await page.waitForURL('https://admin-demo.nopcommerce.com/login')
  49 |   await page.getByLabel('Email:').click();
  50 |   await page.getByLabel('Email:').press('Meta+a');
  51 |   await page.getByLabel('Email:').fill('admin@yourstore.com');
  52 |   await page.getByLabel('Email:').press('Tab');
  53 |   await page.getByLabel('Password:').fill('admin');
  54 |   await page.getByRole('button', { name: 'Log in' }).click();
  55 |   await page.getByRole('link', { name: 'Logout' }).click();
  56 | 
  57 | });
  58 | 
  59 | 
  60 | 
  61 | 
  62 | /*
  63 | npx playwright test ./tests/eight_login_example.spec.js --project firefox --headed
  64 | 
  65 | */
```
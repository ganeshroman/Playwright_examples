// @ts-check
import { test, expect } from '@playwright/test';

test('Demo Login Test 1', async ({ page }) => {
  await page.goto('https://demo.applitools.com/'); //
  //await page.pause();

  await page.getByPlaceholder('Enter your username').fill("Ganesh"); // page.locator('[placeholder="Enter your username"])
  await page.getByPlaceholder('Enter your password').fill("1234");
  await page.getByRole('link', { name: 'Sign in' }).click();


});

// https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

test('Demo Login Test 2', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'); //
  await page.pause();

  await page.getByPlaceholder('Username').click();
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').click();
  await page.getByPlaceholder('Password').fill('admin123');
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  await page.getByText('manda user').click();
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // ---------------------
  


});






// https://admin-demo.nopcommerce.com/login
// npx playwright test ./tests/eight_login_example.spec.js --project firefox --headed
test.only('Demo Login Test 3', async ({ page }) => {

  await page.goto('https://admin-demo.nopcommerce.com/login');
  
  await page.pause();

  //await page.waitForURL('https://admin-demo.nopcommerce.com/login')
  await page.getByLabel('Email:').click();
  await page.getByLabel('Email:').press('Meta+a');
  await page.getByLabel('Email:').fill('admin@yourstore.com');
  await page.getByLabel('Email:').press('Tab');
  await page.getByLabel('Password:').fill('admin');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Logout' }).click();

});




/*
npx playwright test ./tests/eight_login_example.spec.js --project firefox --headed

*/
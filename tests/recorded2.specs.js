import { test, expect } from '@playwright/test';

test('recorded test from codegen', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="username"]').press('Tab');
  await page.locator('[data-test="password"]').fill('sectet_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="login-container"] div').filter({ hasText: 'Epic sadface: Username and password do not match any user in this serviceLogin' }).first().click();
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
});
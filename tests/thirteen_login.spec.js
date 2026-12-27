import { test, expect } from '@playwright/test';
import {LoginPage} from './thirteen_pages/login'
 
test('test', async ({ page }) => {

    
    const login=new LoginPage(page);
    await login.gotoLoginPage();
    await login.login('tomsmith','SuperSecretPassword!');

  
  //await page.getByLabel('Username').click();
  //await page.getByLabel('Username').fill('tomsmith');
  //await page.getByLabel('Password').click();
  //await page.getByLabel('Password').fill('SuperSecretPassword!');
  // await page.getByRole('button', { name: ' Login' }).click();
});


/*

npx playwright codegen --browser chromium 
https://the-internet.herokuapp.com/login 
followed login steps, Copy recorded steps and paste in vscode.

 npx playwright test ./tests/thirteen_login.spec.js --
project chromium --headed
*/
// @ts-check
import { test, expect, chromium, firefox } from '@playwright/test';

test('Demo Slow Motion Video Recording.', async () => {

const browser =await firefox.launch({
    slowMo: 500,
    headless: false
});

const context= await browser.newContext({
    recordVideo: {
        dir: 'videos/',
        size: {width: 800, height:600}
    }
});
const page = await context.newPage();

//await page.goto('');
await page.goto('https://admin-demo.nopcommerce.com/login');
  
  await page.pause();

  //await page.waitForURL('https://admin-demo.nopcommerce.com/login')
  await page.getByLabel('Email:').click();
  await page.getByLabel('Email:').press('Meta+a');
  await page.getByLabel('Email:').fill('admin@yourstore.com');
  await page.getByLabel('Email:').press('Tab');
  await page.getByLabel('Password:').fill('admin');
  await page.getByRole('button', { name: 'Log in' }).click();
  




await context.close();

});



/*

npx playwright test ./tests/ten_slow_motion_video_rec.spec.js 
npx playwright show-report
*/
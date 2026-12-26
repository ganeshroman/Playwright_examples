// @ts-check
import { test, expect } from '@playwright/test';

test.skip('Test One', async ({ page }) => {

// You can skip on some condition
// if (browser==firefox){ test.skip() }
});

test('not yet ready', async ({ page }) => {

    test.fail();

});


test.fixme('test to be fixed', async ({ page }) => {



});

test('slow test', async ({ page }) => {

    test.slow()


});


test('Test login page @smoke', async ({ page }) => {

    
/*
npx playwright test ./tests/twelve_annotations_tags.spec.js --project chromium --headed --grep "@smoke"
this will run test with title @smoke
*/
});




/*

npx playwright test ./tests/twelve_annotations_tags.spec.js --project chromium --headed

npx playwright show-report
*/
import { test, expect } from '@playwright/test';


test('Visual comparison in playwright', async ({ page }) => {

    await page.goto('https://qk.peoplestrong.com/altLogin.jsf');

    await expect(page).toHaveScreenshot('QK.png');

    await page.locator('[id="loginForm:username12"]').fill('Harsh Mhatre');

    await expect(page).toHaveScreenshot('QKn.png');
 
});

test('Element Visual comparison in playwright', async ({ page }) => {

    await page.goto('https://qk.peoplestrong.com/altLogin.jsf');

    await expect(page).toHaveScreenshot('QKK.png');

    const Element = page.locator('[class="ui-outputpanel ui-widget"]');

    await expect(Element).toHaveScreenshot('QKKK.png');

    page.locator('[id="loginForm:username12"]').fill('Harsh Mhatre');

    await expect(Element).toHaveScreenshot('QKKK.png');
 
});



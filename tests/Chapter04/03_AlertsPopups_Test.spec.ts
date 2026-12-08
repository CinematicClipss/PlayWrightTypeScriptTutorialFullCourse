import { test, expect } from '@playwright/test';

test('Handling Alert Popups in playwright', async ({ page }) => {
  await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

  page.once('dialog', dialog =>{
    dialog.accept();
    console.log(`Popup msg is: ${dialog.message()}`);
    console.log(`Dialog type is: ${dialog.type()}`);
  })

  await page.getByText('See an example alert',{exact : true}).click();

});


test('Handling Prompt Popups in playwright', async ({ page }) => {
  await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

  page.once('dialog', dialog =>{
    //dialog.accept();
    dialog.dismiss();
    console.log(`Alert msg is: ${dialog.message()}`);
    console.log(`Dialog type is: ${dialog.type()}`);
  })

  await page.getByText(' See a sample confirm',{exact : true}).click();

});

test('Handling Popups in playwright', async ({ page }) => {
  await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

  page.once('dialog', async(dialog) =>{
    console.log(`Dialog type is: ${dialog.type()}`);
    console.log(`Alert msg is: ${dialog.message()}`);
    await dialog.accept('@cinematicclipss');

  })

  await page.getByText('See a sample prompt',{exact : true}).click();

});

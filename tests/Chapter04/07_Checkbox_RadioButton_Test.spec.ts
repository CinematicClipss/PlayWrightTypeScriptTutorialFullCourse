import { test, expect } from '@playwright/test';
import { link } from 'node:fs';
import { text } from 'node:stream/consumers';

test('Working with Checkbox and Radio Buttons in playwright', async ({ page }) => {

  await page.goto('https://jqueryui.com/checkboxradio/');

  const iframe = await page.frameLocator('[class="demo-frame"]');

  await expect( iframe.locator('[for="radio-1"]')).not.toBeChecked();

  await iframe.locator('[for="radio-1"]').check();

  await expect( iframe.locator('[for="radio-1"]')).toBeChecked();

});
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('about:blank');
  await page.goto('https://www.facebook.com/');
  await page.getByRole('link', { name: 'Create new account' }).click();
  await page.getByRole('combobox', { name: 'Select month' }).click();
  await page.getByRole('option', { name: 'December' }).click();
  await page.getByRole('combobox', { name: 'Select month' }).click();
  await page.getByRole('option', { name: 'February' }).click();

});
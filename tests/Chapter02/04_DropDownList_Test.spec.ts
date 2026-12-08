import { test, expect } from '@playwright/test';

// write a test
test('Handling Dropdown List in playwright', async ({ page }) => {
    // Go tu URL
  await page.goto('https://www.facebook.com/');
  await page.getByRole('link',{name : 'Create new account'}).click();

  // Select dropdown using value 
//   await page.getByLabel('Month').selectOption('3'); // not working

  // Select dropdown using visible text 
   await page.getByRole('combobox', { name: 'Select month' }).click();
//   await page.getByRole('option', { name: 'Dec' }).click();

  // Validate all the options 
  await expect(page.getByRole('option')).toHaveText(['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']);

  await page.getByRole('option', { name: 'Dec' }).click();
 });
 
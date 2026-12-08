import { test, expect } from '@playwright/test';

// write a test
test('Keyboard actions in playwright', async ({ page }) => {
    // Go to URL
  await page.goto('https://www.youtube.com/');

  // Enter actions from kayboard
//   await page.getByLabel('Search', {exact : true}).first().click();
//   await page.getByRole('combobox', {exact : true}).first().fill('Harsh Mhatre Vlogs');
//   await page.getByLabel('Search', {exact : true}).first().press('Enter');

   // Selecting and deleting from keyboard
  // await page.getByLabel('Search', {exact : true}).first().click();
  // await page.getByRole('combobox', {exact : true}).first().fill('Harsh Mhatre Vlogs');
  // await page.keyboard.press('Control+A');
  // await page.keyboard.press('Delete');

  // Press Tab and Enter
  await page.getByLabel('Search', {exact : true}).first().click();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');






});
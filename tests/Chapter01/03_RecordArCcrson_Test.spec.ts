import { test, expect } from '@playwright/test';

// write a test
test('Record at Cursor Test', async ({ page }) => {
    // Go tu URL
  await page.goto('https://www.youtube.com/');

  // Search with Keywords
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');

  // click on playlist
  await page.getByRole('link', { name: 'Playwright by Testers Talk ✅' }).click();

  // validate video title
  await expect(page.getByLabel('#1 Playwright Tutorial Full')).toContainText('#1 Playwright Tutorial Full Course 2026 | Playwright Testing Tutorial');
  await expect(page.getByLabel('Testing Microsoft D365 CRM')).toContainText('Testing Microsoft D365 CRM App. with Playwright');
});
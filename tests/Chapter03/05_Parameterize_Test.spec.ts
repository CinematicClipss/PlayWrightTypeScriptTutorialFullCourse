import { test, expect } from '@playwright/test';

const searchKeywords = ['playwright by testers talk','playwright by harsh talk','playwright by mhatres talk']

for (const searchKeyword of searchKeywords) {

test(`parameterized tests in playwright ${searchKeyword}`, async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('searchKeyword');
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');
  await page.getByRole('link', { name: 'searchKeyword' }).click();
  await expect(page.getByRole('link', { name: 'searchKeyword' })).toBeVisible();
});
}


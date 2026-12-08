import { test, expect } from '@playwright/test';

test('Timeouts in playwright', async ({ page }) => {

    test.setTimeout(2*60*1000)
  await page.goto('https://www.youtube.com/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk',{timeout : 5000});
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');
  await page.getByRole('link', { name: 'Playwright by Testers Talk ✅' }).click();
  await expect(page.getByRole('link', { name: 'Playwright by Testers Talk ✅' })).toBeVisible({timeout:5000});

 // await page.waitForTimeout(60000);
});
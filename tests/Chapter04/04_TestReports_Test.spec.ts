import { test, expect } from '@playwright/test';

test.describe('Smoketesting', () => {

    test('Test 1', async ({ page }) => {
        await page.goto('https://www.youtube.com/');
        await page.getByRole('combobox', { name: 'Search' }).click();
        await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');
        await page.getByRole('link', { name: 'Playwright by Testers Talk ✅' }).click();
        await expect(page.getByRole('link', { name: 'Playwright by Testers Talk ✅' })).toBeVisible();
    })

})
test.describe('Regressiontesting', () => {

    test('Test 2', async ({ page }) => {
        await page.goto('https://www.youtube.com/');
        await page.getByRole('combobox', { name: 'Search' }).click();
        await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');
        await page.getByRole('link', { name: 'Playwright by Testers Talk ✅' }).click();
        await expect(page.getByRole('link', { name: 'Playwright by Testers Talk ✅' })).toBeVisible();
    });

    test('Test 3', async ({ page }) => {
        await page.goto('https://www.youtube.com/');
        await page.getByRole('combobox', { name: 'Search' }).click();
        await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');
        await page.getByRole('link', { name: 'Playwright by Testers Talk ✅' }).click();
        await expect(page.getByRole('link', { name: 'Playwright by Testers Talk ✅' })).toBeVisible();
    });


    test('Test 4', async ({ page }) => {
        await page.goto('https://www.youtube.com/');
        await page.getByRole('combobox', { name: 'Search' }).click();
        await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');
        await page.getByRole('link', { name: 'Playwright by Testers Talk ✅' }).click();
        await expect(page.getByRole('link', { name: 'Playwright bby Testers Talk ✅' })).toBeVisible();
    })
});




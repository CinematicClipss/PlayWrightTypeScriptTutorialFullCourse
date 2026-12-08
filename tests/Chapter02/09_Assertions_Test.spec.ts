import { test, expect } from '@playwright/test';

// write a test
test('Assertions in playwright', async ({ page }) => {
    // Go to URL
  await page.goto('https://www.youtube.com/');

  // visible, editable, enabled, empty
  await expect (page.getByPlaceholder('Search', {exact : true}).first()).toBeVisible();

  await expect (page.getByPlaceholder('Search', {exact : true}).first()).toBeEditable();

  await expect (page.getByPlaceholder('Search', {exact : true}).first()).toBeEnabled();

  await expect (page.getByPlaceholder('Search', {exact : true}).first()).toBeEmpty();

  

  // Verify URL, title, text, count

  await page.getByPlaceholder('Search', {exact : true}).first().click();
  await page.getByPlaceholder('Search', {exact : true}).first().fill('Playwright by testers talk');
  await page.getByPlaceholder('Search', {exact : true}).first().press('Enter');

  await expect (page).toHaveURL('https://www.youtube.com/results?search_query=Playwright+by+testers+talk');

  await expect (page).toHaveTitle('Playwright by testers talk - YouTube');

  await expect(page.locator('[id="subscribers"]').first()).toHaveText('@testerstalk');

  await expect(page.locator('[id="subscribers"]')).toHaveCount(1);

  await expect.soft(page.locator('[id="subscribers"]')).toBeDisabled();



});
import { test, expect } from '@playwright/test';

test('Get Text and Get Attribute value in playwright', async ({ page }) => {

  await page.goto('https://github.com/BakkappaN/');

  const name = await page.locator('[itemprop="name"]').textContent();
  const finalname = name?.trim();
  console.log(`Name is : ${finalname}`);
  expect(finalname).toBe('Testers Talk');

  const attributeValue = await page.getByTestId('repositories').first().getAttribute('data-selected-links');
  console.log(`Attribute value is : ${attributeValue}`) ;
});
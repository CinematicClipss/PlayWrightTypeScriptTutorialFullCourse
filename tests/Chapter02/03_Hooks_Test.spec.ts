// Import playwright module
import {test, expect} from '@playwright/test'

test.beforeAll(async() => {
    console.log('Running before all tests...')
});

test.beforeEach(async({page}) => {
    console.log('Running before each tests...')
    await page.goto('https://www.youtube.com/');
});

test.afterAll(async() => {
    console.log('Running after all tests...')
});

test.afterEach(async() => {
    console.log('Running after each tests...')
});

// Write a test
test('Test 1', async({page})=>{

    console.log('Test 1 execution started....');

       // Go to URL
//   await page.goto('https://www.youtube.com/');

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

test('Test 2', async({page})=>{

    console.log('Test 2 execution started....');

       // Go to URL
//   await page.goto('https://www.youtube.com/');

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

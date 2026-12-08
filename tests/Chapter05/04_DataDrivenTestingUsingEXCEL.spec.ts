import { test, expect } from '@playwright/test';

import path from 'path';
import { readExcelFile } from '../../src/utils/ExcelHelper';

const filePath = path.join(__dirname,'../../test-data/qa/Testdata.xlsx')

const records = readExcelFile(filePath);


for (const record of records) {
    
    test(`Data Driven Testing Using EXCEL file in playwright : ${record.Skill2}`, async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill(record.Skill2);
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');
  await page.getByRole('link', { name: record.Skill2}).click();
  await expect(page.getByRole('link', { name: record.Skill2 })).toBeVisible();
});
}




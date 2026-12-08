import { test, expect } from '@playwright/test';

import {parse} from 'csv-parse/sync';
import fs from 'fs';
import path from 'path';

type TestRecords = {
    Skill1 : String,
    Skill2 : String
}

const records = parse(
    fs.readFileSync(path.join(__dirname,'../../test-data/qa/testdata.csv')),
    {
        columns : true,
        skip_empty_lines : true
    }
) as TestRecords[];

for (const record of records) {
    
    test(`Data Driven Testing Using CSV file in playwright : ${record.Skill2}`, async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill(record.Skill2);
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');
  await page.getByRole('link', { name: record.Skill2 }).click();e
  await expect(page.getByRole('link', { name: record.Skill2 })).toBeVisible();
});
}




import { test, expect } from '@playwright/test';
import testData from '../../test-data/qa/testdata.json'

type TestData = {
    TestDataSet1:{
        Skill1 : String,
        Skill2 : String
    },
    TestDataSet2:{
        Skill1 : String,
        Skill2 : String
    },

}

const typedTestData = testData as TestData;

for (const dataSetName in typedTestData) {
    
    const skill = typedTestData[dataSetName as keyof TestData];


    test(`Data Driven Testing Using JSON file in playwright : ${skill.Skill2}`, async ({ page }) => {
  await page.goto(`${process.env.YOUTUBE_URL}`);
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill(skill.Skill2);
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');
  await page.getByRole('link', { name: skill.Skill2 }).click();
  await expect(page.getByRole('link', { name: skill.Skill2 })).toBeVisible();
});
    
}


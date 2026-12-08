# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter05\01_ReadENVFile_Test.spec.ts >> Read ENV file config in playwright
- Location: tests\Chapter05\01_ReadENVFile_Test.spec.ts:3:5

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "undefined", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Read ENV file config in playwright', async ({ page }) => {
> 4  |   await page.goto(`${process.env.YOUTUBE_URL}`);
     |              ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  5  |   await page.getByRole('combobox', { name: 'Search' }).click();
  6  |   await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
  7  |   await page.getByRole('combobox', { name: 'Search' }).press('Enter');
  8  |   await page.getByRole('link', { name: 'Playwright by Testers Talk ✅' }).click();
  9  |   await expect(page.getByRole('link', { name: 'Playwright by Testers Talk ✅' })).toBeVisible();
  10 | });
```
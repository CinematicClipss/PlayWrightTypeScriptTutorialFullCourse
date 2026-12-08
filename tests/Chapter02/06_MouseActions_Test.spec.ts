import { test, expect } from '@playwright/test';

// write a test
test('Mouse actions in playwright', async ({ page }) => {
    // Go to URL
  await page.goto('https://www.youtube.com/playlist?list=PLUeDIlio4THEgPRVJRqZRS8uw8hhVNQCM');

  // Left button click
//   await page.getByRole('link',{name : '#1 Playwright Tutorial Full Course 2026 | Playwright Testing Tutorial'}).click({button : 'left'})

  // right button click
//  await page.getByRole('link',{name : '#1 Playwright Tutorial Full Course 2026 | Playwright Testing Tutorial'}).click({button : 'right'})

  // middle button click
 // await page.getByRole('link',{name : '#1 Playwright Tutorial Full Course 2026 | Playwright Testing Tutorial'}).click({button : 'middle'})


 // Mouse hover
 await page.getByLabel('Search with your voice').hover();

 // Double click
 await page.getByLabel('Search with your voice').dblclick();



});
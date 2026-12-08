   // Selecting and deleting from kayboard
  await page.getByLabel('Search', {exact : true}).first().click();
  await page.keyboard.press('ctr+A');
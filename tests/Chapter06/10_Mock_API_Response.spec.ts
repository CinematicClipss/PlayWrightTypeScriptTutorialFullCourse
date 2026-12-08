import { test, expect } from "@playwright/test";

test("Mock API response in playwright", async ({ page }) => {
    // Mock API response
    await page.route("*/**/api/v1/fruits", async (route) => {


        const response = await route.fetch();
        const json = await response.json();
        json.push({ name: "Harsh", id: 11 });
        json.push({ name: "Mhatre", id: 12 });
        json.push({ name: "Cinematic", id: 13 });
        json.push({ name: "Clipss", id: 14 });
       
        
        await route.fulfill({ response, json });
    });

    // Go to URL
    await page.goto("https://demo.playwright.dev/api-mocking/");

    // Validate text
    await expect(page.getByText("Harsh")).toBeVisible();
    await expect(page.getByText("Mhatre")).toBeVisible();
    await expect(page.getByText("Cinematic")).toBeVisible();
    await expect(page.getByText("Clipss")).toBeVisible();
});

import { test, expect } from "@playwright/test";

test("Mock API request in playwright", async ({ page }) => {
    // Mock API request
    await page.route("*/**/api/v1/fruits", async (route) => {
        const json = [
            { name: "Harsh", id: 11 },
            { name: "Mhatre", id: 12 },
            { name: "Cinematic", id: 13 },
            { name: "Clipss", id: 14 },
        ];
        await route.fulfill({ json });
    });

    // Go to URL
    await page.goto("https://demo.playwright.dev/api-mocking/");

    // Validate text
    await expect(page.getByText("Harsh")).toBeVisible();
    await expect(page.getByText("Mhatre")).toBeVisible();
    await expect(page.getByText("Cinematic")).toBeVisible();
    await expect(page.getByText("Clipss")).toBeVisible();
});

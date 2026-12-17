
const { test, expect } = require("@playwright/test");

test("Fetch and validate Web Site column", async ({ page }) => {

    await page.goto("https://practice.expandtesting.com/tables");

    // Get all table headers
    const headers = page.locator("#table1 thead th");
    const headersCount = await headers.count();

    let targetColumnIndex = -1;

    // Find Web Site column index
    for (let i = 0; i < headersCount; i++) {
        const text = (await headers.nth(i).textContent()).trim();

        if (text === "Web Site") {
            targetColumnIndex = i;
            break;
        }
    }

    // Verify column exists
    expect(targetColumnIndex).not.toBe(-1);

    // Get all rows
    const rows = page.locator("#table1 tbody tr");
    const rowsCount = await rows.count();

    // Create string array
    const websites = [];

    // Fetch all values from Web Site column
    for (let i = 0; i < rowsCount; i++) {

        const cellValue = await rows.nth(i).locator("td").nth(targetColumnIndex).textContent();

        websites.push(cellValue.trim());
    }

    console.log("All Website Values:", websites);

    // Validate whether all websites are same
    const isSame = websites.every(value => value === websites[0]);

    console.log("Are all websites same?", isSame);

    // Validate duplicate websites
    const uniqueWebsites = new Set(websites);

    expect(uniqueWebsites.size).toBe(websites.length);

    console.log("All websites are unique");
});

const { test, expect } = require("@playwright/test")

test('webtable handle', async ({ page }) => {

    await page.goto("https://practice.expandtesting.com/tables");

    const headers = page.locator('#table1 thead th')
    const headerCount = headers.count();

    let targetColumnIndex = -1;

    for (let i = 0; i < headerCount; i++) {
        const text = (await headers.nth(i).textContent()).trim();

        if (text === 'First Name') {
            targetColumnIndex = i;
            break;
        }
    }
    expect(targetColumnIndex).not.toBe(-1)

    const reqRow = await page.locator('table tbody tr').filter({hasText:'Bach'});
    const reqvalue = await reqRow.locator('td').nth(targetColumnIndex).textContent();

console.log('Last Name : ', reqvalue);

})
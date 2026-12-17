const { test, expect } = require('@playwright/test');

test('mock api demo', async ({ page }) => {
  await page.route('**/api/v1/fruits',async route=>{

     const json = [
      { name: 'playwright test by tester talk', id: 11 },
      { name: 'selenium test by tester talk', id: 12 },
      { name: 'java test by tester talk', id: 13 },
      { name: 'postman test by tester talk', id: 14 },
    ];

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(json), 
    });
  });

  await page.goto('https://demo.playwright.dev/api-mocking/');
  await page.waitForTimeout(10000)
  await expect(page.getByText('playwright test by tester talk')).toBeVisible();
});
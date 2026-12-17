const { test, expect } = require('@playwright/test');

test('login page', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill('bharatjadhav.qa@gmail.com');
    await page.locator('#userPassword').fill('Bharat@94');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForLoadState('networkidle');
    //await expect(page.locator('text=My Courses')).toBeVisible();
    const product1 = await page.locator('.card-body b').allTextContents();
    console.log(product1)

});
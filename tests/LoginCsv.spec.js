
const { expect, test } = require('@playwright/test');
const { LoginPage } = require('../tests/pages/LoginPage');
const { readCSV } = require('../tests/utils/csvReader');

const loginData = readCSV('test-data/LoginData.csv');

loginData.forEach((data) => {

    // Execute only when run is true
    if (data.run !== 'true') return;

    test(`Login Test - ${data.username}`, async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.gotoLoginPage();

        await loginPage.login(data.username, data.password);

        if (data.expected === 'success') {

            await expect(page).toHaveURL(
                'https://www.saucedemo.com/inventory.html'
            );

        } else {

            await expect(loginPage.errorMessage).toBeVisible();

        }

    });
});

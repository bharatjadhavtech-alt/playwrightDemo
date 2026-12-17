/*Iteration 1
standard_user
run = true

- !data.run becomes !true
- Result = false
- Condition is false, so return is not executed.
- Test execution continues.*/


const { expect, test } = require('@playwright/test');
const { LoginPage } = require('../tests/pages/LoginPage1');
const loginData = require('../tests/testData/loginDataNew.json');

loginData.forEach((data) => {
//We use forEach() to iterate through an array of test data and 
// dynamically create multiple test cases.
    // Skip test if run is false
    if (!data.run) return;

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

const {test,expect} =require ('@playwright/test')
import {module1TestData} from '../tests/testData/qa/google.json'

for (const [key,value] of Object.entries(module1TestData)){
test(`data driven testing ${value}`, async ({page})=>{

await page.goto("https://www.google.com/");

await page.locator("[aria-label='Search']").click();

const inputBox = await page.locator("[aria-label='Search']");
inputBox.fill(value);

await page.locator("[aria-label='Search']").press('Enter');

await page.waitForTimeout(5000)

})
}

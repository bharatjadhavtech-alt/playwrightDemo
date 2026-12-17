import{test,expect}from '@playwright/test'
test('dynamic table handling', async ({page})=>{

await page.goto('https://practice.expandtesting.com/dynamic-table');

const headers = page.locator('table thead th');
const headerCount = await headers.count();

let targetColumnIndex = -1;

for (let i=0; i<headerCount;i++){

    const text = (await headers.nth(i).textContent()).trim();
if(text==='CPU'){
    targetColumnIndex=i;
    break;
}

}
expect (targetColumnIndex).not.toBe(-1);
const chromeRow = page.locator('table tbody tr').filter({hasText:'Chrome'});
const reqValue = await chromeRow.locator('td').nth(targetColumnIndex).textContent();
console.log(reqValue)

})
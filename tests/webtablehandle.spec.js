const {test, expect}=require('@playwright/test')
test('web table', async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');

const headers = page.locator('table thead th');
const headercount = await headers.count();
console.log(headercount);

let targetcolumnindex = -2;

for(let i=0;i<headercount;i++){
    const text = (await headers.nth(i).textContent()).trim();
    if(text==='CPU (%)'){
     targetcolumnindex=i;
     break;   
    }
}
expect(targetcolumnindex).not.toBe(-1);
const chromerow = page.locator('table tbody tr').filter({hasText:'Chrome'});

const reqvalue = await chromerow.locator('td').nth(targetcolumnindex).textContent();
console.log('chrome cpu is : ', reqvalue);



})
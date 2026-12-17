// Include playwright module
const {test, expect} = require('@playwright/test');

import fs from 'fs';
import path  from 'path';
import { parse } from 'csv-parse/sync';

const csvPath = path.join(__dirname, 'testData', 'qa', 'testdata.csv');
const records = parse(fs.readFileSync(csvPath), {
  columns: true,
  skip_empty_lines: true,
  trim: true,
  relax: true,
});

for (const record of records) {
  test(`Data-driven test using CSVfile - ${record.testID}`, async ({ page }) => {
    await page.goto('https://www.google.com/');

    const inputBox = page.locator('[aria-label="Search"]');

    await inputBox.fill(record.skill1);
    await inputBox.press('Enter');

  });
}

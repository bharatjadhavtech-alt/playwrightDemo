
const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

function readCSV(filePath) {

    // const fullPath = path.resolve(filePath);
    // console.log('Full File Path ', fullPath);

    const fileContent = fs.readFileSync(filePath);

    const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true
    });

    return records;
}

module.exports = { readCSV };

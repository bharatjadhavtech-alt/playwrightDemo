
const XLSX = require('xlsx');
const path = require('path');

function readExcel(filePath, sheetName) {

    const fullPath = path.resolve(filePath);
    console.log('Full Path is ', fullPath);

    const workbook = XLSX.readFile(fullPath);

    const sheet = workbook.Sheets[sheetName];

    const data = XLSX.utils.sheet_to_json(sheet);

    return data;
}

module.exports = { readExcel };

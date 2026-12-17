
const path = require('path');
const { readCSV } = require('../utils/csvReader');
const { readExcel } = require('../utils/excelReader');
const fs = require('fs');

function readData(filePath, sheetName) {

    const ext = path.extname(filePath).toLowerCase();

    switch (ext) {

        case ".csv":
            console.log(".. I am reading CSV..");
            return readCSV(filePath);

        case ".xlsx":
            console.log(".. I am reading EXCEL..");
            return readExcel(filePath, sheetName || 'Sheet1');

        case ".json":
            console.log(".. I am reading JSON..");
            const JSONData = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(JSONData);

        default:
            throw new Error(`Unsupported file type - ${ext}`);
    }
}

module.exports = { readData };

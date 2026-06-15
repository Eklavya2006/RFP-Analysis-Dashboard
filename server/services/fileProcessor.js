const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

async function processFile(filePath, fileName) {
  const ext = path.extname(fileName).toLowerCase();

  try {
    if (ext === '.xlsx' || ext === '.xls') {
      return processExcel(filePath);
    } else if (ext === '.csv') {
      return processCSV(filePath);
    } else if (ext === '.pdf') {
      return processPDF(filePath);
    } else {
      throw new Error('Unsupported file type');
    }
  } catch (error) {
    throw new Error(`File processing failed: ${error.message}`);
  }
}

function processExcel(filePath) {
  const workbook = xlsx.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const data = xlsx.utils.sheet_to_json(worksheet);

  return {
    type: 'excel',
    records: data,
    totalRecords: data.length,
    columns: Object.keys(data[0] || {})
  };
}

function processCSV(filePath) {
  const csv = require('csv-parser');
  const data = [];

  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        data.push(row);
      })
      .on('end', () => {
        resolve({
          type: 'csv',
          records: data,
          totalRecords: data.length,
          columns: Object.keys(data[0] || {})
        });
      })
      .on('error', reject);
  });
}

function processPDF(filePath) {
  // Basic PDF processing - extract text
  // For production, use pdfjs-dist or similar
  return {
    type: 'pdf',
    records: [],
    totalRecords: 0,
    columns: [],
    message: 'PDF parsing requires additional setup'
  };
}

module.exports = {
  processFile
};

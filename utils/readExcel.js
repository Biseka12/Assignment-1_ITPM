// utils/readExcel.js
import xlsx from 'xlsx';
import path from 'path';

export function getTestCases() {
  const filePath = path.resolve('test-cases', 'IT23615120_test_cases.xlsx');
  const workbook = xlsx.readFile(filePath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = xlsx.utils.sheet_to_json(sheet);

  return data.slice(0, 35).map((row, index) => ({
    id: index + 1,
    name: row.TestName || `Test Case ${index + 1}`,
    input: row.Input || '',
    expected: row.Expected || ''
  }));
}

// Debug: run this file directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const cases = getTestCases();
  console.log('Loaded test cases:', cases.length);
}

// tests/excelTest.spec.js
import { test, expect } from '@playwright/test';
import { getTestCases } from '../utils/readExcel.js';  // path must be correct

const testCases = getTestCases();

testCases.forEach(tc => {
  test(`Excel test: ${tc.name}`, async ({ page }) => {
    console.log(tc);
    expect(tc.name).toBeDefined(); // minimal assertion
  });
});

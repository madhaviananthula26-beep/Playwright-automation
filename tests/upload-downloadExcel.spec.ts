import { test, expect } from '@playwright/test';
import ExcelJS, { Workbook, Worksheet } from 'exceljs';

interface CellPosition {
  row: number;
  column: number;
}

interface Change {
  rowChange: number;
  colChange: number;
}

async function writeExcelTest(
  searchText: string,
  replaceText: string | number,
  change: Change,
  filePath: string
): Promise<void> {
  const workbook: Workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);

  const worksheet: Worksheet | undefined = workbook.getWorksheet('Sheet1');
  if (!worksheet) {
    throw new Error("Worksheet 'Sheet1' not found");
  }

  const output: CellPosition = readExcel(worksheet, searchText);

  if (output.row === -1 || output.column === -1) {
    throw new Error(`Search text "${searchText}" not found in worksheet`);
  }

  const cell = worksheet.getCell(
    output.row + change.rowChange,
    output.column + change.colChange
  );
  cell.value = replaceText;

  await workbook.xlsx.writeFile(filePath);
}

function readExcel(worksheet: Worksheet, searchText: string): CellPosition {
  let output: CellPosition = { row: -1, column: -1 };

  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      if (cell.value === searchText) {
        output = { row: rowNumber, column: colNumber };
      }
    });
  });

  return output;
}

test('Upload download excel validation', async ({ page }) => {
  const textSearch = 'Mango';
  const updateValue = '350';

  await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download' }).click();
  const download = await downloadPromise;

  const filePath = 'C:\\Users\\Hp\\Downloads\\downloadedExcelRahulShetty.xlsx';

  // Save the downloaded file to the desired path, then modify it
  await download.saveAs(filePath);
  await writeExcelTest(textSearch, updateValue, { rowChange: 0, colChange: 2 }, filePath);

  await page.locator('#fileinput').setInputFiles(filePath);

  const desiredRow = await page.getByRole('row').filter({ has: page.getByText(textSearch) });
  await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);
});

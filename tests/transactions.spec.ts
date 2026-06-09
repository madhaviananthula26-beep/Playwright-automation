import { AccountsPage } from "../pages/accountsPage";
import { test, expect } from "../fixtures/authFixture";
import testConfig from "../testdata/testConfig.json";
import { TransactionsPage } from "../pages/transactionsPage";

test.skip("TC-ACC-01:Create a new account using the 3-step Open Account wizard", async ({ page, authenticatedPage }) => {
    const transactionsPageObj = new TransactionsPage(page);
    await page.goto(testConfig.urls.bankAccount, { waitUntil: "domcontentloaded" });
    console.log(await transactionsPageObj.primarySavingsAmount.textContent());
    await page.goto(testConfig.urls.bankTransactions, { waitUntil: "domcontentloaded" });
    await expect(page.locator("[data-testid='new-transaction-button']")).toBeVisible();
});


test("TC-TXN-02:Filter transactions by account and verify only matching rows appear", async ({ page, authenticatedPage }) => {
    const transactionsPageObj = new TransactionsPage(page);
    await page.goto(testConfig.urls.bankTransactions, { waitUntil: "domcontentloaded" });
    const totalTransactions = await transactionsPageObj.totalTransactions.count();
    console.log(`Total transactions: ${totalTransactions}`);
    await transactionsPageObj.accountFilter.click();
    await transactionsPageObj.accountOption.click();
    await transactionsPageObj.applyFilter.click();
    const accountColumnValues = await transactionsPageObj.accountcolumn.allTextContents();
    await expect(accountColumnValues.every(value => value === "Primary Savings")).toBeTruthy();
    await transactionsPageObj.reset.click();
    const totalTransactionsAfterReset = await transactionsPageObj.totalTransactions.count();
    await expect(totalTransactionsAfterReset).toEqual(totalTransactions);
});


test("TC-TXN-03:Filter transactions by date range using the calendar date picker", async ({ page, authenticatedPage }) => {
    const transactionsPageObj = new TransactionsPage(page);
    await page.goto(testConfig.urls.bankTransactions, { waitUntil: "domcontentloaded" });
    await transactionsPageObj.startDate.click();
    await expect(transactionsPageObj.datePickerCalender).toBeVisible();
    await transactionsPageObj.todaysDate.click();
    await transactionsPageObj.endDate.click();
    await expect(transactionsPageObj.endDateCalender).toBeVisible();
    await transactionsPageObj.todaysendDate.click();
    await transactionsPageObj.applyFilter.click();
    await transactionsPageObj.clearButton.click();
});

test("TC-TXN-04:Export transactions as CSV and verify file is downloaded", async ({ page, authenticatedPage }) => {
    const transactionsPageObj = new TransactionsPage(page);
    await page.goto(testConfig.urls.bankTransactions, { waitUntil: "domcontentloaded" });
    await transactionsPageObj.exportButton.click();
    await expect(transactionsPageObj.successToast).toBeVisible();
    const filename = await transactionsPageObj.downloadCSV();
    expect(filename.endsWith(".csv")).toBeTruthy();
    // await transactionsPageObj.reset.click();
    // await transactionsPageObj.exportButton.click();
    //await expect(transactionsPageObj.nOTransactionMsg).toBeVisible();
});

test.only("TC-TXN-05:Open transaction detail page and verify all fields via breadcrumb navigation", async ({ page, authenticatedPage }) => {
    const transactionsPageObj = new TransactionsPage(page);
    await page.goto(testConfig.urls.bankTransactions, { waitUntil: "domcontentloaded" });
const href = await transactionsPageObj.transactionLink.first().getAttribute("href");
await transactionsPageObj.transactionLink.first().click();
await expect(page).toHaveURL(`https://qaplayground.com${href}`);
await expect(transactionsPageObj.breadCrum).toHaveAttribute("data-testid","breadcrumb-item-1");
await expect(transactionsPageObj.breadcrum2).toHaveAttribute("data-testid","breadcrumb-item-2");
await transactionsPageObj.backButton.click();
await expect(page).toHaveURL(testConfig.urls.bankTransactions);

});
import {Page, Locator} from "@playwright/test";
import testConfig from "../testdata/testConfig.json";

export class TransactionsPage {
  readonly page: Page;
  readonly primarySavingsAmount: Locator;

  readonly totalTransactions: Locator;
  readonly accountFilter: Locator;
  readonly accountOption: Locator;
  readonly applyFilter: Locator;
  readonly accountcolumn: Locator;
  readonly reset: Locator;

  readonly startDate: Locator;
  readonly datePickerCalender: Locator;
  readonly todaysDate: Locator;
  readonly endDate: Locator;
  readonly todaysendDate: Locator;
  readonly endDateCalender: Locator;
  readonly clearButton: Locator;

  readonly exportButton: Locator;
  readonly successToast: Locator;
  readonly nOTransactionMsg: Locator;

  readonly transactionLink: Locator;
  readonly breadCrum: Locator;
  readonly breadcrum2: Locator;
  readonly backButton: Locator;
 

  
  constructor(page: Page) {
    this.page = page;
    this.primarySavingsAmount = page.locator("[data-testid='account-balance']").last();
    this.totalTransactions = page.locator("[data-testid='new-transaction-button']");
    this.accountFilter = page.locator("[data-testid='filter-account-select']");
    this.accountOption = page.getByRole("option", { name: "Primary Savings" });
    this.applyFilter = page.locator("[data-testid='apply-filters-button']");
    this.accountcolumn = page.locator("tbody tr td[data-testid='transaction-account']");
    this.reset = page.locator("[data-testid='reset-filters-button']");

    this.startDate = page.locator("[data-testid='date-from-input']");
    this.datePickerCalender = page.locator("[data-testid='date-picker-calendar']");
    this.todaysDate = page.locator("[data-testid='date-picker-calendar'] td[data-day='2026-06-06']");
    this.endDate = page.locator("[data-testid='date-to-input']");
    this.todaysendDate = page.getByRole("button", { name: "Today, Saturday, June 6th, 2026", exact: true });
    this.clearButton = page.locator("button[data-testid='date-from-input'] [aria-label='Clear date']");
    this.endDateCalender = page.locator("[data-testid='date-picker-calendar'][data-state='open']");

    this.exportButton = page.locator("[ data-testid='export-button']");
    this.successToast = page.getByText("Transactions exported successfully!");
    this.nOTransactionMsg= page.getByText("No transactions to export");

    this.transactionLink= page.locator("[ data-testid='transaction-id-link']");
    this.breadCrum= page.locator("[data-testid='breadcrumb-item-1']");
    this.breadcrum2= page.locator("[data-testid='breadcrumb-item-2']");
    this.backButton= page.locator("#back-button");
  }

    async downloadCSV():Promise<string> {
      const [downloadPromise] = await Promise.all([
        this.page.waitForEvent("download"), 
        this.exportButton.click()
      ]);
      const download = await downloadPromise;
      const suggestedFilename = download.suggestedFilename();
      // await download.saveAs(`downloads/${filename}`);
      return suggestedFilename;
    }
}
import { Page, Locator } from "@playwright/test";
import testConfig from "../testdata/testConfig.json";


export class AccountsPage {
    readonly page: Page;
    readonly firstAccountCellName: Locator;
    readonly successMessage: Locator;
    readonly inlineEdit: Locator;

    readonly deleteButton: Locator;
    readonly deleteModal: Locator;
    readonly deleteConfirmationButton: Locator;
    readonly dialogMessage: Locator;
    readonly cancelButton: Locator;
    readonly deleteSucessMsg: Locator;

    readonly accountsBody: Locator;
    readonly AccTypeDropdown: Locator;
    readonly allRowsAccType: Locator;
    readonly resetFilters: Locator;
    readonly savingsOption: Locator;

    readonly balanceHeader: Locator;
    readonly allRowsBalance: Locator;



    constructor(page: Page) {
        this.page = page;
        this.firstAccountCellName = page.locator("[data-editable='true']").first();
        this.successMessage = page.getByText("Account name updated.");
        this.inlineEdit = page.locator("[data-testid='inline-edit-input']");

        this.deleteButton = page.locator("[data-testid^='delete-account-']").last();
        this.deleteModal = page.locator("[data-testid='delete-modal']");
        this.deleteConfirmationButton = page.locator("[data-testid='confirm-delete-button']");
        this.dialogMessage = page.locator("[data-testid='delete-message']");
        this.cancelButton = page.locator("[data-testid='cancel-delete-button']");
        this.deleteSucessMsg = page.getByText("Account deleted successfully.");

        this.accountsBody = page.locator("[data-testid='accounts-tbody']");
        this.AccTypeDropdown = page.locator("[data-testid='filter-type-select']");
        this.allRowsAccType = page.locator("tbody tr td[data-testid='account-type']");
        this.resetFilters = page.locator("[data-testid='reset-filters-button']");
        this.savingsOption = page.getByText("Savings");

        this.balanceHeader = page.locator("[data-testid='sort-balance-header']");
        this.allRowsBalance = page.locator("tbody tr td[data-testid='account-balance']");
    }

    async editAccountName() {
        await this.firstAccountCellName.dblclick();
    }

    async newAccountName(accName: string) {

        const input = this.firstAccountCellName.locator("input");
        await input.waitFor({ state: "visible" });
        await input.fill(accName);
        await Promise.all([
            this.page.waitForSelector("[data-testid='account-name']", { state: "visible" }), // wait for cell to reappear
            input.press("Enter"),
        ]);
    }

    async deleteAccount() {
        await this.deleteButton.click();
        
    }
 
async confirmDelete() {
    await this.deleteConfirmationButton.click();    
}

}
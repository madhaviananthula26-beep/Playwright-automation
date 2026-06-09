import { test, expect } from "../fixtures/authFixture";
import { AccountsPage } from "../pages/accountsPage";
import testConfig from "../testdata/testConfig.json";

test("TC-TRN-01: Create a new transaction", async ({ page, authenticatedPage }) => {
    const transactionPageObj = new AccountsPage(page);
    await page.goto(testConfig.urls.bankAccount, { waitUntil: "domcontentloaded" });

});

test("TC-ACC-02:Edit account name inline by double-clicking the name cell", async ({ page, authenticatedPage }) => {
    const accountsPageObj = new AccountsPage(page);
    await page.goto(testConfig.urls.bankAccount, { waitUntil: "domcontentloaded" });
    await expect(accountsPageObj.firstAccountCellName).toHaveAttribute("data-editing", "false");
    await accountsPageObj.editAccountName();
    await expect(accountsPageObj.firstAccountCellName).toHaveAttribute("data-editing", "true");
    await expect(accountsPageObj.inlineEdit).toBeVisible();
    await expect(accountsPageObj.inlineEdit).toBeFocused();
    await accountsPageObj.newAccountName(testConfig.newAccount.accountName);
    await expect(accountsPageObj.firstAccountCellName).toHaveText(testConfig.newAccount.accountName);
    await expect(accountsPageObj.successMessage).toBeVisible();

});

test("TC-ACC-03:Delete an account with confirmation and verify it is removed", async ({ page, authenticatedPage }) => {
    const accountsPageObj = new AccountsPage(page);
    await page.goto(testConfig.urls.bankAccount, { waitUntil: "domcontentloaded" });
    await accountsPageObj.deleteAccount();
    await expect(accountsPageObj.deleteModal).toBeVisible();
    await expect(accountsPageObj.dialogMessage).toContainText("cannot be undone");
    await accountsPageObj.cancelButton.click();
    await expect(accountsPageObj.deleteModal).toBeHidden();
    await accountsPageObj.deleteAccount();
    await expect(accountsPageObj.deleteModal).toBeVisible();
    await accountsPageObj.confirmDelete();
    await expect(accountsPageObj.deleteModal).toBeHidden();
    await expect(accountsPageObj.deleteSucessMsg).toBeVisible();

});

test.only("TC-ACC-04:Filter accounts by account type", async ({ page, authenticatedPage }) => {
    const accountsPageObj = new AccountsPage(page);
    await page.goto(testConfig.urls.bankAccount, { waitUntil: "domcontentloaded" });
    const count = await accountsPageObj.accountsBody.count();
    await accountsPageObj.AccTypeDropdown.click();
    await accountsPageObj.savingsOption.click();
    const accTypeList = await accountsPageObj.allRowsAccType.allTextContents();
    accTypeList.forEach(type => {
        expect(type).toBe("Savings");
        expect(type).not.toBe("Checking");
        expect(type).not.toBe("Credit");
    });
    await accountsPageObj.resetFilters.click();
    const newCount = await accountsPageObj.accountsBody.count();
    expect(newCount).toEqual(count);


});

test("TC-ACC-05:Sort accounts by Balance column header (ascending → descending → none)", async ({ page, authenticatedPage }) => {
    const accountsPageObj = new AccountsPage(page);
    await page.goto(testConfig.urls.bankAccount, { waitUntil: "domcontentloaded" });
    await accountsPageObj.balanceHeader.click();
    await expect(accountsPageObj.balanceHeader).toHaveAttribute("data-sort-direction", "asc");
    await accountsPageObj.allRowsBalance.first().waitFor({ state: "visible" });
    const balancesAsc = await accountsPageObj.allRowsBalance.allTextContents();
    const minBalance = await accountsPageObj.allRowsBalance.nth(0).textContent();
    expect(balancesAsc[0]).toBe(minBalance);
    console.log("Ascending order balances:", balancesAsc);
    console.log("Minimum balance:", minBalance);

});

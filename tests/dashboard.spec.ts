import { test, expect } from "../fixtures/authFixture";
import { DashboardPage } from "../pages/dashboardPage";
import testConfig from "../testdata/testConfig.json";
import {LoginPage} from "../pages/loginPage";

test("TC-DASH-01:Skeleton loading state appears on page load then data renders", async ({ page, authenticatedPage }) => {
  const dashboardPageObj = new DashboardPage(page);
  await page.goto(testConfig.urls.bankDashboard, { waitUntil: "domcontentloaded" });
  await expect(dashboardPageObj.pageContainer).toHaveAttribute("data-loading", "true", { timeout: 1000 });
  await expect(dashboardPageObj.viewerBadge.first()).toBeVisible();
  await expect(dashboardPageObj.pageContainer).toHaveAttribute("data-loading", "false", { timeout: 2000 });
  await expect(dashboardPageObj.totalBalanceCard).toBeVisible();
  await expect(dashboardPageObj.totalBalanceCard).toContainText("$");
  await expect(dashboardPageObj.accountCountCard).toBeVisible();
  await expect(dashboardPageObj.accountCountCard).toHaveText(/\d+/);
  await expect(dashboardPageObj.transactionCountCard).toBeVisible();
  await expect(dashboardPageObj.transactionCountCard).toHaveText(/\d+/);
});

test("TC-DASH-02:Stat card values match actual account and transaction data", async ({ page }) => {
  const dashboardPageObj = new DashboardPage(page);
  const loginPageObj = new LoginPage(page);
  await page.goto(testConfig.urls.bankDashboard);
  await loginPageObj.login(testConfig.credentials.validUser.username, testConfig.credentials.validUser.password);
  //await expect(await page.title()).toContain("Bank Dashboard");
  await expect(dashboardPageObj.pageContainer).toHaveAttribute("data-loading", "true", { timeout: 2000 });
  await expect(dashboardPageObj.viewerBadge.first()).toBeVisible();
  await expect(dashboardPageObj.pageContainer).toHaveAttribute("data-loading", "false", { timeout: 2000 });
  await expect(dashboardPageObj.totalBalanceCard).toBeVisible();
  await expect(dashboardPageObj.totalBalanceCard).toContainText("$");
  await expect(dashboardPageObj.accountCountCard).toBeVisible();
  await expect(dashboardPageObj.accountCountCard).toContainText(/\d+/);
  await expect(dashboardPageObj.transactionCountCard).toBeVisible();
  await expect(dashboardPageObj.transactionCountCard).toContainText(/\d+/);
})

test("TC-DASH-03:Quick Actions navigate to correct pages", async ({ page, authenticatedPage }) => {
  const dashboardPageObj = new DashboardPage(page);
    await page.goto(testConfig.urls.bankDashboard, { waitUntil: "domcontentloaded" });
    await dashboardPageObj.clickAddAccountButton();
    await expect(page).toHaveURL(`${testConfig.urls.bankAccount}?action=add`);
    await expect(dashboardPageObj.accountModal).toBeVisible();
    await page.goBack();
    await dashboardPageObj.clickNewTransaction();
    await expect(page).toHaveURL(`${testConfig.urls.bankTransactions}?action=new`);
    await expect(dashboardPageObj.transactionModal).toBeVisible();

});

test("TC-DASH-04:Recent Transactions table shows up to 5 latest transactions", async ({ page, authenticatedPage }) => {
  const dashboardPageObj = new DashboardPage(page);
  await page.goto(testConfig.urls.bankDashboard, { waitUntil: "domcontentloaded" });
  await expect(dashboardPageObj.recentTransactionTable).toBeVisible();
  const rowCount = await dashboardPageObj.rows.count();
  expect(rowCount).toBeLessThanOrEqual(5);
});

test.only("TC-DASH-05:Pinned Accounts section supports drag-and-drop reorder", async ({ page, authenticatedPage }) => {
  const dashboardPageObj = new DashboardPage(page);
  await expect(dashboardPageObj.pinnedAccountSection).toBeVisible();
await expect(dashboardPageObj.sourceDraggable).toHaveAttribute("draggable", "true");
  await expect(dashboardPageObj.sourceDraggable).toBeVisible(); 
await dashboardPageObj.sourceDraggable.waitFor({ state: "visible" });
  await expect(dashboardPageObj.targetDroppable).toBeVisible();
    await expect(dashboardPageObj.sourceDraggable).toHaveAttribute("draggable", "true");
   
    await dashboardPageObj.sourceDraggable.dragTo(dashboardPageObj.targetDroppable);
    await page.reload({ waitUntil: "domcontentloaded" });

    await expect(dashboardPageObj.sourceDraggable).toContainText("Checking Account");
    await expect(dashboardPageObj.targetDroppable).toContainText("Primary Savings");

});
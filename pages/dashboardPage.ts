import { Page, Locator } from "@playwright/test";

export class DashboardPage {
    private readonly page: Page;
    readonly pageContainer: Locator;
    readonly viewerBadge: Locator;
    readonly totalBalanceCard: Locator;
    readonly accountCountCard: Locator;
    readonly transactionCountCard: Locator;
    readonly account: Locator;
    readonly accountBalance: Locator;
    //readonly accountBalance2: Locator;
    readonly totalBalance: Locator;
    readonly accountCount: Locator;
    readonly addAccountButton: Locator;
    readonly accountModal: Locator;
    readonly quickNewTransaction: Locator;
    readonly transactionModal: Locator;
    readonly recentTransactionTable: Locator;
    readonly rows: Locator;
    readonly date: Locator;
    readonly type: Locator;
    readonly accountName: Locator;
    readonly amount: Locator;
    readonly status: Locator;
    readonly pinnedAccountSection: Locator;
    readonly draggableElements: Locator;
    //readonly draggable: Locator;
    readonly sourceDraggable: Locator;
    readonly targetDroppable: Locator;
    readonly dropZone: Locator;
    readonly primaryPosition: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageContainer = this.page.locator("#dashboard-page-container");
        this.viewerBadge = this.page.locator("[data-testid='skeleton-card']");
        this.totalBalanceCard = this.page.locator("[data-testid='total-balance-card']");
        this.accountCountCard = this.page.locator("[data-testid='accounts-count-card']");
        this.transactionCountCard = this.page.locator("[data-testid='transactions-count-card']");
        this.account = this.page.locator('[data-testid="nav-accounts"]');
        this.accountBalance = this.page.locator("[data-testid='account-balance']");
        //this.accountBalance2 = this.page.locator("[data-testid='account-balance']").nth(1);
        this.totalBalance = this.page.locator("[id='total-balance']");
        this.accountCount = this.page.locator("[data-testid='accounts-count']");
        this.addAccountButton = this.page.locator("[data-testid='quick-add-account']");
        this.accountModal = this.page.locator("[data-testid='account-modal']");
        this.quickNewTransaction = this.page.locator("[data-testid='quick-new-transaction']");
        this.transactionModal = this.page.locator("[data-testid='transaction-modal']");
        this.recentTransactionTable = this.page.locator("[data-testid='recent-transactions-table']");
        this.rows = this.recentTransactionTable.locator("tbody#transactions-tbody .border-b");
        this.date = this.page.locator("#recent-transaction-date-id_1780247824655_ax2dml7p4");
        this.type = this.page.locator("#recent-transaction-type-id_1780247824655_ax2dml7p4");
        this.accountName = this.page.locator("#recent-transaction-account-id_1780247824655_ax2dml7p4");
        this.amount = this.page.locator("#recent-transaction-amount-id_1780247824655_ax2dml7p4");
        this.status = this.page.locator("#recent-transaction-status-id_1780247824655_ax2dml7p4");
        this.pinnedAccountSection = this.page.locator("[data-testid='pinned-accounts-section']");
        this.draggableElements = this.page.locator("[data-testid^='draggable-account-']");
       // this.draggable = this.page.locator("[data-testid^='draggable-account-']");
        this.sourceDraggable = this.page.locator("[data-testid^='draggable-account-id']").first();
        this.targetDroppable = this.page.locator("[data-testid^='draggable-account-id']").nth(1);
        this.dropZone = this.page.locator("[data-testid='drop-zone']"); 
        this.primaryPosition = this.page.locator("[data-testid='draggable-account-id_1780247824655_6vbmvdzwc']");
    }

    async isPageLoaded(): Promise<boolean> {
        const attr = await this.pageContainer.getAttribute("data-loading");
        return attr === "false" || attr === "completed" || attr === "ready";
    }

    async getDraggableAttribute(): Promise<string | null> {
        return this.draggableElements.first().getAttribute("draggable");
    }

    async computeTotalBalance(): Promise<number> {
        const balances = await this.accountBalance.allTextContents();
        return balances.reduce((sum, balance) => {
            const num = parseFloat(balance.replace(/[^0-9.-]+/g, ""));
            return sum + (isNaN(num) ? 0 : num);
        }, 0);
    }

    async clickAddAccountButton(): Promise<void> {
        await this.addAccountButton.click();
    }

    async clickNewTransaction(): Promise<void> {
        await this.quickNewTransaction.click();
    }

}
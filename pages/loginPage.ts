import {Page, Locator} from "@playwright/test";
export class LoginPage
{
    private readonly page: Page;
    private readonly username:Locator;
     readonly password :Locator;
    private readonly loginButton: Locator;
    //private readonly dashboard: Locator;
     readonly pageTitle: Locator;
     readonly errorMsg: Locator;
    private readonly toggleButton: Locator;
     readonly viewerBadge: Locator;
     readonly roleIndicator: Locator;
     readonly accountLink: Locator;
     readonly addNewButtonNotVisible: Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.username= this.page.getByPlaceholder("Enter your username");
        this.password=this.page.getByPlaceholder("Enter your password");
        this.loginButton=this.page.getByTestId("login-button");
        //this.dashboard=this.page.locator("#dashboard");
        this.pageTitle=this.page.locator("[data-testid='page-title']");
        this.errorMsg= this.page.locator("#alert-message");
        this.toggleButton= this.page.locator("#toggle-password");
        this.viewerBadge= this.page.locator('[data-testid="viewer-badge"]');
        this.roleIndicator= this.page.locator('[data-testid="role-indicator"]');
        this.accountLink= this.page.getByTestId('role-indicator');
        this.addNewButtonNotVisible= this.page.getByRole('button', { name: 'Add New Account' });
    }

    async enterUsername(username:string): Promise<void>
    {
        await this.username.clear();
        await this.username.fill(username);
    }

    async enterPssword(password:string): Promise<void>
    {
        await this.password.clear();
        await this.password.fill(password);
    }

    async clickLogin():Promise<void>
    {
        await this.loginButton.click();
    }

    async login(username:string, password:string){
        await this.enterUsername(username);
        await this.enterPssword(password);
        await this.clickLogin();
    }
    async togglePassword():Promise<void>
    {
        await this.toggleButton.click();
    }

    // async clickAccountLink():Promise<void>
    // {
    //     await this.accountLink.click();
    // }

}
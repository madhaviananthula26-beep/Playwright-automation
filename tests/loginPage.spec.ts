import {test,expect} from "@playwright/test";
import {LoginPage} from "../pages/loginPage";
import * as fs from "fs";
import * as path from "path";

const testConfig = JSON.parse(fs.readFileSync(path.join(__dirname, "../testdata/testConfig.json"), "utf-8"));

test("TC-LOGIN-01:Successful login", async({page})=>{
    await page.goto(testConfig.urls.bankApp);
    const loginPageObj= new LoginPage(page);
    await loginPageObj.login(testConfig.credentials.validUser.username, testConfig.credentials.validUser.password);
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(testConfig.urls.bankDashboard);
    await expect(loginPageObj.pageTitle).toContainText('Dashboard');
});

test("TC-LOGIN-02:Failed login shows error", async({page})=>{
    await page.goto(testConfig.urls.bankApp);
    const loginPageObj= new LoginPage(page);
    await loginPageObj.login(testConfig.credentials.invalidUser.username, testConfig.credentials.invalidUser.password);
    await expect(loginPageObj.errorMsg).toBeVisible();
    await expect(loginPageObj.errorMsg).toContainText(/Invalid username or password. Please try again./i);
    await expect(page).toHaveURL(testConfig.urls.bankApp);
});


test("TC-LOGIN-03:Toggle password visibility", async({page})=>{
    await page.goto(testConfig.urls.bankApp);
    const loginPageObj= new LoginPage(page);
    await loginPageObj.enterPssword(testConfig.credentials.invalidUser.password);
    await expect(loginPageObj.password).toHaveAttribute('type','password');
    await loginPageObj.togglePassword();
     await expect(loginPageObj.password).toHaveAttribute('type','text');
     await loginPageObj.togglePassword();
     await expect(loginPageObj.password).toHaveAttribute('type','password');
   
});

test("TC-LOGIN-04:Pressing Enter in the password field submits the login form", async({page})=>{
    await page.goto(testConfig.urls.bankApp);
    const loginPageObj= new LoginPage(page);
    await loginPageObj.enterUsername(testConfig.credentials.validUser.username);
    await loginPageObj.enterPssword(testConfig.credentials.validUser.password);
    await page.keyboard.press('Enter');
     await expect(page).toHaveURL(testConfig.urls.bankDashboard);
});

test.only("TC-LOGIN-05:Read-only viewer login grants restricted access", async({page})=>{
    await page.goto(testConfig.urls.bankApp);
    const loginPageObj= new LoginPage(page);
   await loginPageObj.login(testConfig.credentials.readOnlyUser.username, testConfig.credentials.readOnlyUser.password);
    await expect(page).toHaveURL("https://qaplayground.com/bank/dashboard");
    await expect(loginPageObj.viewerBadge).toContainText('Read-only');
    //Assert the viewer badge is visible: data-testid='viewer-badge' with text 'Read-only'
    await expect(loginPageObj.viewerBadge).toBeVisible();
    //await loginPageObj.clickAccountLink();
    await expect(loginPageObj.accountLink).not.toBeVisible();

});
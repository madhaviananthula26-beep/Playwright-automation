/// <reference types="node" />


import { test as base } from "@playwright/test";
import { readFileSync } from "fs";
import { join } from "path";
import { LoginPage } from "../pages/loginPage";

const testConfig = JSON.parse(
  readFileSync(join(__dirname, "../testdata/testConfig.json"), "utf-8")
);

type AuthFixtures = {
  authenticatedPage: void;
  loginPage: LoginPage;
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    await page.goto(testConfig.urls.bankApp);
    const loginPageObj = new LoginPage(page);
    await loginPageObj.login(
      testConfig.credentials.validUser.username,
      testConfig.credentials.validUser.password
    );
    await page.waitForURL(testConfig.urls.bankDashboard, { timeout: 10000 });
    await page.waitForSelector('#dashboard-page-container', { timeout: 10000 });
    await use(undefined);
  },

  loginPage: async ({ page }, use) => {
    const loginPageObj = new LoginPage(page);
    await use(loginPageObj);
  },
});

export { expect } from "@playwright/test";

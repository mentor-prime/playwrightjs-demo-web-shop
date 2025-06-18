import { test, expect } from '@playwright/test';
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { Users, EmptyUsers } = require('../test-data/Users');

let login;
let dashboard;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    dashboard = new DashboardPage(page);
    await dashboard.accessApplication();
    await dashboard.verifyHomePageTitle();
    await dashboard.navigateToLoginPage();
});

test('TC_001: Verify that user information is correctly shown', async () => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await dashboard.verifyUserInfoVisible();
});

test('TC_002:  Verify that login fails with an incorrect email', async () => {
    await login.enterUsername(Users.invalidUser);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await login.verifyInvalidLoginErrorMessageShouldDisplay();
});

test('TC_009: verify forget password link', async () => {
    await login.clickForgotPasswordLink();
    await login.navigatetorecoverypage();
    await login.verifyForgetLinkPassword();
});
test.only("TC_010: Login user using empty fields", async () => {
    await login.EmptyName(EmptyUsers.Eusername);
    await login.EmptyPassword(EmptyUsers.Epassword);
    await login.clickLoginButton();
    await login.verifyInvalidLoginErrorMessageShouldDisplay();
});

test('TC_LOGIN_011: verify Case Sensitivity', async () => {
    await login.enterUsername(Users.username.toUpperCase());
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await dashboard.verifyUserInfoVisible();
});
test('TC_LOGIN_012: Cross-Browser Login', async ({ browserName }) => {
    console.log(`Running test on browser: ${browserName}`);
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await dashboard.verifyUserInfoVisible();
});



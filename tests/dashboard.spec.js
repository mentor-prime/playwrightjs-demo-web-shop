import { test, expect } from '@playwright/test';
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { Users } = require('../test-data/Users');

let login;
let dashboard;
test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    dashboard = new DashboardPage(page);
    await dashboard.accessApplication();
    await dashboard.verifyHomePageTitle();
    await dashboard.navigateToLoginPage();

});
test('TC_DASHBOARD_008 - Check that the community poll accepts inputs and submits correctly.', async () => {

    await login.enterUsername("autester78@gmail.com");
    await login.enterPassword("Tester@123");

    await login.clickLoginButton();
    await dashboard.voteInCommunityPoll();
    await dashboard.verifyPollSubmission();
});

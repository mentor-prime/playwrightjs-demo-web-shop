import {test, expect} from "@playwright/test";
const { DashboardPageT } = require('../pages/DashboardPageT');
const { LoginPageT } = require('../pages/LoginPageT');


let dashboardPageT;
let loginPageT;

test.beforeEach(async ({page}) =>{
    dashboardPageT = new DashboardPageT(page);
    loginPageT = new LoginPageT(page);
});

test("TC_DASHBOARD_001 - Verify that user information is correctly showed on the dashboard page", async({page}) => {  // Changed here
    await dashboardPageT.accessApplication();
    await dashboardPageT.verifyLoginLinkShouldBeVisible();
    await dashboardPageT.accessLoginPage();
    await loginPageT.verifyLoginFieldsShouldBeVisible();
    await loginPageT.fillCredentials();
    await loginPageT.clickLoginButton();
    await loginPageT.verifyDashboardShouldHaveUserEmail();
});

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
test("TC_DASHBOARD_007: verify user can see recent products on dashboard", async () => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await dashboard.clickOnProductsFromDashboard();
    await dashboard.verifyUserInfoVisible();
    await dashboard.verifyRecentlyViewedProducts();
});
test('TC_DASHBOARD_009 : Verify that clicking the Gift Cards category link correctly displays gift card products.', async () => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await dashboard.clickonGiftCardFromDashboard();
    await dashboard.verifyUserInfoVisible();
    await dashboard.displayGiftCardName();
});
test('TC_DASHBOARD_011 : Check news letter subscription on empty Box', async () => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await dashboard.buttonSubscribe();

});
test('TC_DASHBOARD_012 : Verify if the website logo is clearly visible on the dashboard', async () => {
    await dashboard.LogoVisibility();

});
test('TC_DASHBOARD_013 - Validate if homepage banner ( Tricentis ad) is shown', async () => {   
    await dashboard.VisibilityAddsOnDashboard();
});
test('TC_DASHBOARD_014 - Check Add to Cart functionality for featured products', async () => {
     await dashboard.Login();
     await dashboard.clickFirstFeaturedProductAddToCart();
     await dashboard.verifyAddToCart();
     
});
test.only('TC_DASHBOARD_015 - Verify website logo and Title is visible and Clickable.', async () => {
    await dashboard.LogoVisibility();
    await dashboard.clickOnLogo();
    await dashboard.assertLogoButton();
    await dashboard.verifyHomePageTitle();  
    
});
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
test('TC_DASHBOARD_001 - Verify that user information is correctly showed on the dashboard page', async ({ page }) => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await dashboard.verifyUserInfoVisible();
    await dashboard.clickOnUserAccount();      

});
test('TC_DASHBOARD_002 - Verify that logout link is working properly', async ({ page }) => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await dashboard.verifyUserInfoVisible();
    await dashboard.verifyToLogout();
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');
});
test('TC_DASHBOARD_003 - Check the shopping cart displays the correct number of items.', async ({ page }) => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await dashboard.addItemToCart();
    const cartText = await page.textContent('a.ico-cart');
    const match = cartText.match(/\((\d+)\)/);
    const itemCount = match ? parseInt(match[1]) : 0;
    expect(itemCount).toBe(1);
    
});
test('TC_DASHBOARD_004 - verify the count displayed on wishlist', async ({ page }) => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await dashboard.clickOnWishListHyperlink();
    const wishListText = await page.textContent('a.ico-wishlist');
    const match = wishListText.match(/\((\d+)\)/);
    const itemCount = match ? parseInt(match[1]) : 0;
    expect(itemCount).toBeGreaterThan(0); 
});
test('TC_DASHBOARD_005 - Verify that each category link leads to the correct category page.', async ({ page }) => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();   
    await dashboard.navigateToDifferentCategories("Books");
    await dashboard.navigateToDifferentCategories("Electronics");
    await dashboard.navigateToDifferentCategories("Apparel & Shoes");
    await dashboard.navigateToDifferentCategories("Digital downloads");
    await dashboard.navigateToDifferentCategories("Jewelry");
    await dashboard.navigateToDifferentCategories("Gift Cards");
});
test('TC_DASHBOARD_006 - Check the functionality of subscribing to the newsletter.', async ({ page }) => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await dashboard.textBoxSubsciptionEmail_validEmail();
    await dashboard.buttonSubscribe();
    await dashboard.assertMessageOnSubsciptionWithValidEmail();
});
test.only('TC_DASHBOARD_016 - Verify manufacturers are visible and clickable.', async ({ page }) => {
    await dashboard.clickOnTricentisManufacturer();
    await dashboard.verifyTricentisPage();
});
test("TC_DASHBOARD_017: Verify Popular Tags are visible and clickable.", async () => {
  await login.enterUsername(Users.username);
  await login.enterPassword(Users.password);
  await login.clickLoginButton();
  await dashboard.clickOnPopularTagswithAssert("apparel");
  await dashboard.clickOnLogo();
  await dashboard.clickOnPopularTagswithAssert("awesome");
  await dashboard.clickOnLogo();
  await dashboard.clickOnPopularTagswithAssert("computer");
});






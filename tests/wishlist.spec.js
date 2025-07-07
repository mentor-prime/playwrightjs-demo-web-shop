import { test, expect } from '@playwright/test';
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { Users } = require('../test-data/Users');
const { WishlistPage } = require('../pages/Wishlist');
const { PDP } = require('../pages/PDP');

let login;
let dashboard;
let wishlist;
let pdp;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    dashboard = new DashboardPage(page);
    wishlist = new WishlistPage(page);
    pdp = new PDP(page);
    await dashboard.accessApplication();
    await dashboard.verifyHomePageTitle();
    await dashboard.navigateToLoginPage();
});
test("TC_WISHLIST_001 : Verify WishList Hyperlink ", async () => {
    await wishlist.navigateToWishlist();
    await wishlist.assertWishlistPageUrl();

});
test('TC_WISHLIST_002: Remove an Item from WishList', async () => {
    await wishlist.navigateToJewelryCategory();
    await wishlist.verifyPageTitle('Jewelry');
    await wishlist.clickProduct('Create Your Own Jewelry');
    await wishlist.enterLength(20);
    await wishlist.clickAddToWishListButton();
    await wishlist.verifyWishlistAddSuccessMsg();
    await wishlist.navigateToWishlist();
    await wishlist.verifyPageTitle('Wishlist');
    await wishlist.verifyItemOnWishlistScreen('Create Your Own Jewelry');
    await wishlist.removeItemFromWishlist('Create Your Own Jewelry');
    await wishlist.clickUpdateCartBtn();
});
test('TC_WISHLIST_003: Add an Item to cart from WishList', async () => {
    await wishlist.navigateToJewelryCategory();
    await wishlist.verifyPageTitle('Jewelry');
    await wishlist.clickProduct('Create Your Own Jewelry');
    await wishlist.enterLength(20);
    await wishlist.clickAddToWishListButton();
    await wishlist.verifyWishlistAddSuccessMsg();
    await wishlist.navigateToWishlist();
    await wishlist.verifyPageTitle('Wishlist');
    await wishlist.verifyItemOnWishlistScreen('Create Your Own Jewelry');
    await wishlist.addItemToCartFromWishlist('Create Your Own Jewelry');
});
test('TC_WISHLIST_004: Share item in Wishlist via Email', async () => {
    await wishlist.navigateToJewelryCategory();
    await wishlist.verifyPageTitle('Jewelry');
    await wishlist.clickProduct('Create Your Own Jewelry');
    await wishlist.enterLength(20);
    await wishlist.clickAddToWishListButton();
    await wishlist.verifyWishlistAddSuccessMsg();
    await wishlist.navigateToWishlist();
    await wishlist.verifyPageTitle('Wishlist');
    await wishlist.verifyItemOnWishlistScreen('Create Your Own Jewelry');
    await wishlist.shareWishlistItemViaEmail();
    await wishlist.verifyPageTitle('Email your wishlist to a friend');
});
test("TC_WISHLIST_011 : Verify setting Quantity to 0 ", async () => {
    await wishlist.navigateToJewelryCategory();
    await wishlist.verifyPageTitle('Jewelry');
    await wishlist.clickProduct('Create Your Own Jewelry');
    await wishlist.enterLength(20);
    await wishlist.clickAddToWishListButton();
    await wishlist.verifyWishlistAddSuccessMsg();
    await wishlist.navigateToWishlist();
    await wishlist.verifyPageTitle('Wishlist');
    await wishlist.updateProductByQuantityByIndex(0, 0);
    await wishlist.verifyWishlistEmpty();
})
test('TC_WISHLIST_012 : Increase Quantity to more than max', async () => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await pdp.NavigateToDifferentCategoriesWithAssert('Digital downloads');
    await pdp.ProductName();
    await wishlist.clickAddToWishListButton();
    await wishlist.navigateToWishlist();
    await wishlist.assertWishlistPageUrl();
    await wishlist.updateProductQuantityByIndex(0, 800);
    await wishlist.verifyQuantityLimitExceeded(0);  // index 0 for first product
    await wishlist.assertWishlistCountMatchesTotalQty();


});
test("TC_WISHLIST_013 : Verify adding duplicate product(s) ", async () => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await pdp.NavigateToDifferentCategoriesWithAssert('Digital downloads');
    await pdp.ProductName();
    await wishlist.clickAddToWishListButton();
    await wishlist.navigateToWishlist();
    await wishlist.assertWishlistPageUrl();
    await wishlist.updateProductQuantityByIndex(0, 2);
    await wishlist.assertWishlistCountMatchesTotalQty();

});
test("TC_WISHLIST_014 : Verify Wishlist is persistent ", async () => {
    await login.enterUsername(Users.username);
    await login.enterPassword(Users.password);
    await login.clickLoginButton();
    await pdp.NavigateToDifferentCategoriesWithAssert('Digital downloads');
    await pdp.ProductName();
    await wishlist.clickAddToWishListButton();
    await wishlist.navigateToWishlist();
    await wishlist.assertWishlistPageUrl();
    await wishlist.updateProductQuantityByIndex(0, 8);
    await wishlist.reloadPage();
    await wishlist.assertWishlistCountMatchesTotalQty();

})
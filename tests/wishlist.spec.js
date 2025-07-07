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
test("TC_WISHLIST_001 : Verify WishList Hyperlink ",async ()=>{
    await wishlist.navigateToWishlist();
    await wishlist.assertWishlistPageUrl();
    
} )
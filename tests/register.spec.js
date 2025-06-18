import { test, expect } from '@playwright/test';
const { DashboardPage } = require('../pages/DashboardPage');
const { RegisterPage } = require('../pages/RegisterPage');

let dashboard;
let register;

test.beforeEach(async ({ page }) => {
    dashboard = new DashboardPage(page);
    register = new RegisterPage(page);
    await dashboard.accessApplication();
    await dashboard.verifyHomePageTitle();
    await register.navigateToRegistrationPage();
});

test('TC_REGISTER_018: Password Mismatch', async () => {
    await register.enterFirstName("visual");
    await register.enterLastName("studio");
    await register.enteremail("testeedr@gmail.com");
    await register.enterpassword("abcd@123");
    await register.enterconfirmPassword("abc@123");
    await register.clickRegisterButton();
    await register.errorconfiration();

});




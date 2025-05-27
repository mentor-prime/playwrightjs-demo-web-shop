import { test,expect } from '@playwright/test';
const { LoginPage } = require ('../../Page/Ass09/LoginPage_Saniya.js');
import { InValiData, URL, ValidData } from '../../URLs/Ass09/Login_UserData_Saniya.js';
let Login;
test.beforeEach(async ({ page }) => {
     Login= new LoginPage(page);
    await Login.NavigateToLoginPage(URL.loginurl);
});
test.only('Login with valid credentials', async ({ page }) => {
    await Login.EnterEmail(ValidData.email);
    await Login.EnterPassword(ValidData.password);
    await Login.ClickLoginButton();
    const result = page.getByRole('link', { name: ValidData.email });
    await expect(result).toHaveText('saniyamuskan@gmail.com');
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');
});
test('Login with invalid credentials', async ({ page }) => {
    await Login.EnterEmail(InValiData.email);
    await Login.EnterPassword(InValiData.password);
    await Login.ClickLoginButton();
    await expect(page.locator('.validation-summary-errors span')).toHaveText('Login was unsuccessful. Please correct the errors and try again.');
});
test('Login with empty credentials', async ({ page }) => {
    await Login.EnterEmail('');
    await Login.EnterPassword('');
    await Login.ClickLoginButton();
    await expect(page.locator('.validation-summary-errors span')).toHaveText('Login was unsuccessful. Please correct the errors and try again.');
});
test('Login with Invalid email', async ({ page }) => {
    await Login.EnterEmail(InValiData.email);
    await Login.EnterPassword(ValidData.password);
    await Login.ClickLoginButton();
await expect(page.locator('.validation-summary-errors span')).toHaveText('Login was unsuccessful. Please correct the errors and try again.');
});
test('Login with Invalid password', async ({ page }) => {
    await Login.EnterEmail(ValidData.email);
    await Login.EnterPassword(InValiData.password);
    await Login.ClickLoginButton();
   await expect(page.locator('.validation-summary-errors span')).toHaveText('Login was unsuccessful. Please correct the errors and try again.');
});
test('Login with empty email', async ({ page }) => {
    await Login.EnterEmail('');
    await Login.EnterPassword(ValidData.password);
    await Login.ClickLoginButton();
    await expect(page.locator('.validation-summary-errors span')).toHaveText('Login was unsuccessful. Please correct the errors and try again.');
});
test('Login with empty password', async ({ page }) => {
    await Login.EnterEmail(ValidData.email);
    await Login.EnterPassword('');
    await Login.ClickLoginButton();
    await expect(page.locator('.validation-summary-errors span')).toHaveText('Login was unsuccessful. Please correct the errors and try again.');
});
test('Login with "Remember me" checked', async ({ page }) => {
    await Login.EnterEmail(ValidData.email);
    await Login.EnterPassword(ValidData.password);
    await page.locator('#RememberMe').check();
    await Login.ClickLoginButton();
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');
});
test('Forgot password with valid email', async ({ page }) => {
    await page.click('a[href="/passwordrecovery"]');
    await page.fill('input#Email', ValidData.email);
    await page.click('input[value="Recover"]');
    await expect(page.locator('.result')).toHaveText('Email with instructions has been sent to you.');
});

test('Forgot password with invalid email', async ({ page }) => {
    await page.click('a[href="/passwordrecovery"]');
    await page.fill('input#Email', 'invalid-email');
    await page.click('input[value="Recover"]');
    await expect(page.locator('.field-validation-error')).toHaveText('Wrong email');
});

test('Forgot password with unregistered email', async ({ page }) => {
    await page.click('a[href="/passwordrecovery"]');
    await page.fill('input#Email', 'unregistered@email.com');
    await page.click('input[value="Recover"]');
    await expect(page.locator('.result')).toHaveText('Email not found.');
});
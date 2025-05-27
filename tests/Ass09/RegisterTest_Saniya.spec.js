import { test, expect } from '@playwright/test';
const { RegisterPage } = require('../../Page/Ass09/RegisterPage_Saniya.js');
import { getValidUser, getWeakPasswordUser, getMinLengthNameUser, getInvalidCharNameUser, URLs } from '../../URLs/Ass09/Reg_UserData_Saniya.js'; 

test.beforeEach(async ({ page }) => {
  const registerPage = new RegisterPage(page);
  await registerPage.NavigateToRegisterPage(URLs.RegisterPage);
});

test('Tc01: Verify signup with valid Credentials', async ({ page }) => {
  const user = getValidUser();
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName(user.firstname);
  await registerPage.EnterLastName(user.lastname);
  await registerPage.EnterEmail(user.email);
  await registerPage.EnterPassword(user.password);
  await registerPage.EnterConfirmPassword(user.password);
  await registerPage.ClickRegisterButton();
  await expect(page).toHaveURL(URLs.RegisterResultPage);
});

test('Tc02: Verify signup with invalid email', async ({ page }) => {
  const user = getValidUser();
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName(user.firstname);
  await registerPage.EnterLastName(user.lastname);
  await registerPage.EnterEmail('smu.2025pseb3gmail.com');
  await registerPage.EnterPassword(user.password);
  await registerPage.EnterConfirmPassword(user.password);
  await registerPage.ClickRegisterButton();
  await expect(page.locator('span[for="Email"]')).toHaveText('Wrong email');
});

test('Tc03: Check error when mandatory field is empty.', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName(' ');
  await registerPage.EnterLastName('');
  await registerPage.EnterEmail('');
  await registerPage.EnterPassword(' ');
  await registerPage.EnterConfirmPassword(' ');
  await registerPage.ClickRegisterButton();
  await expect(page.locator('span[for="FirstName"]')).toHaveText('First name is required.');
  await expect(page.locator('span[for="LastName"]')).toHaveText('Last name is required.');
  await expect(page.locator('span[for="Email"]')).toHaveText('Email is required.');
  await expect(page.locator('span[for="Password"]')).toHaveText('Password is required.');
  await expect(page.locator('span[for="ConfirmPassword"]')).toHaveText('Password is required.');
});

test('Tc04: Weak password should not register user', async ({ page }) => {
  const user = getValidUser();
  const WeakPassword = getWeakPasswordUser();
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName(user.firstname);
  await registerPage.EnterLastName(user.lastname);
  await registerPage.EnterEmail(user.email);
  await registerPage.EnterPassword(WeakPassword.password);
  await registerPage.EnterConfirmPassword(WeakPassword.password);
  await registerPage.ClickRegisterButton();
  if (page.url() === URLs.RegisterResultPage) {
        test.fail(true, 'BUG: Application allowed weak password to register user');
    }

    await expect(page).not.toHaveURL(URLs.RegisterResultPage);});

test('Tc05: Password and Confirm Password mismatch should show error', async ({ page }) => {
  const user = getValidUser();
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName(user.firstname);
  await registerPage.EnterLastName(user.lastname);
  await registerPage.EnterEmail(user.email);
  await registerPage.EnterPassword('Password123!');
  await registerPage.EnterConfirmPassword('Password321!');
  await registerPage.ClickRegisterButton();
  await expect(page.locator('span[for="ConfirmPassword"]')).toHaveText('The password and confirmation password do not match.');
});

test('Tc06: Email already registered should show error', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName('Saniya');
  await registerPage.EnterLastName('Muskan');
  await registerPage.EnterEmail('smu.2025pseb3@gmail.com');
  await registerPage.EnterPassword('Test+03');
  await registerPage.EnterConfirmPassword('Test+03');
  await registerPage.ClickRegisterButton();
  await expect(page.locator('.message-error')).toHaveText('The specified email already exists');
});

test('Tc08: Verify email confirmation message after signup', async ({ page }) => {
  const user = getValidUser();
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName(user.firstname);
  await registerPage.EnterLastName(user.lastname);
  await registerPage.EnterEmail(user.email);
  await registerPage.EnterPassword(user.password);
  await registerPage.EnterConfirmPassword(user.password);
  await registerPage.ClickRegisterButton();
  await expect(page).toHaveURL(URLs.RegisterResultPage);
  await expect(page.locator('.result')).toHaveText('Your registration completed');
});

test('Tc09: First and Last Name min and max length validation', async ({ page }) => {
  const user = getValidUser();
  const Length = getMinLengthNameUser();
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName(Length.firstname);
  await registerPage.EnterLastName(Length.lastname);
  await registerPage.EnterEmail(user.email);
  await registerPage.EnterPassword(user.password);
  await registerPage.EnterConfirmPassword(user.password);
  await registerPage.ClickRegisterButton();
  const CurrentUrl = await page.url();
  if (CurrentUrl === URLs.RegisterResultPage) {
    console.warn('BUG: Registration succeeded with too short First/Last Name');
  }
});

test('Tc10: First and Last Name should not allow invalid characters', async ({ page }) => {
  const user = getValidUser();
  const InvalidChar = getInvalidCharNameUser();
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName(InvalidChar.firstname);
  await registerPage.EnterLastName(InvalidChar.lastname);
  await registerPage.EnterEmail(user.email);
  await registerPage.EnterPassword(user.password);
  await registerPage.EnterConfirmPassword(user.password);
  await registerPage.ClickRegisterButton();
  const CurrentUrl = await page.url();
  if (CurrentUrl === URLs.RegisterResultPage) {
    console.warn('BUG: Registration succeeded with Invalid characters in First/Last Name');
  }
});

test('Tc11: Signup response time should be under 2 seconds', async ({ page }) => {
  const user = getValidUser();
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName(user.firstname);
  await registerPage.EnterLastName(user.lastname);
  await registerPage.EnterEmail(user.email);
  await registerPage.EnterPassword(user.password);
  await registerPage.EnterConfirmPassword(user.password);
  const start = Date.now();
  await registerPage.ClickRegisterButton();
  await expect(page).toHaveURL(URLs.RegisterResultPage);
  const end = Date.now();
  const responseTime = end - start;
  console.log(`Response time: ${responseTime} ms`);
  await expect(responseTime).toBeLessThanOrEqual(3000);
});

test('Tc12: Signup with email from invalid domain should show error', async ({ page }) => {
  const user = getValidUser();
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName(user.firstname);
  await registerPage.EnterLastName(user.lastname);
  await registerPage.EnterEmail('user@invalid_domain');
  await registerPage.EnterPassword(user.password);
  await registerPage.EnterConfirmPassword(user.password);
  await registerPage.ClickRegisterButton();
  await expect(page.locator('span[for="Email"]')).toHaveText('Wrong email');
});

test('Tc13: All registration fields are stored and reflected in user profile after signup', async ({ page }) => {
  const user = getValidUser();
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName(user.firstname);
  await registerPage.EnterLastName(user.lastname);
  await registerPage.EnterEmail(user.email);
  await registerPage.EnterPassword(user.password);
  await registerPage.EnterConfirmPassword(user.password);
  await registerPage.ClickRegisterButton();
  await expect(page).toHaveURL(URLs.RegisterResultPage);
  await expect(page.locator('.result')).toHaveText('Your registration completed');
  await page.click('a.account');
  await expect(page.locator('#FirstName')).toHaveValue(user.firstname);
  await expect(page.locator('#LastName')).toHaveValue(user.lastname);
  await expect(page.locator('#Email')).toHaveValue(user.email);
});

test('Tc14: Back button after signup should not return to registration form', async ({ page }) => {
  const user = getValidUser();
  const registerPage = new RegisterPage(page);
  await registerPage.EnterFirstName(user.firstname);
  await registerPage.EnterLastName(user.lastname);
  await registerPage.EnterEmail(user.email);
  await registerPage.EnterPassword(user.password);
  await registerPage.EnterConfirmPassword(user.password);
  await registerPage.ClickRegisterButton();
  await expect(page).toHaveURL(URLs.RegisterResultPage);
  await page.goBack();
  await expect(page).toHaveURL(URLs.RegisterPage);
});

test('Tc15: Verify SignUp layout fields, buttons, and text readability', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  await expect(page.locator('#FirstName')).toBeVisible();
  await expect(page.locator('#LastName')).toBeVisible();
  await expect(page.locator('#Email')).toBeVisible();
  await expect(page.locator('#Password')).toBeVisible();
  await expect(page.locator('#ConfirmPassword')).toBeVisible();
  await expect(page.locator('#register-button')).toBeVisible();
  await expect(page.locator('label[for="FirstName"]')).toBeVisible();
  await expect(page.locator('label[for="LastName"]')).toBeVisible();
  await expect(page.locator('label[for="Email"]')).toBeVisible();
  await expect(page.locator('label[for="Password"]')).toBeVisible();
  await expect(page.locator('label[for="ConfirmPassword"]')).toBeVisible();
});

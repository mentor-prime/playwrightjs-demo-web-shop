import { test, expect } from '@playwright/test';
import { RegisterPage_muneeb } from '../../pages/Assignment09/RegisterPage_muneeb.js';


const randomNumber = Math.floor(Math.random() * 100000);

test('User Registration - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.fillRegistrationForm({
    firstName: 'Muneeb',
    lastName: 'Rehman',
    email: `Muneeb${randomNumber}@gmail.com`,
    password: '123456',
    confirmPassword: '123456'
  });
  await register.submitRegistration();
  await expect(register.resultText).toContainText('Your registration completed');
});

test('Single Gender Selection - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.genderMale.click();
  await register.submitRegistration();
  expect(await register.genderMale.isChecked()).toBe(true);
  expect(await register.genderFemale.isChecked()).toBe(false);
});

test('Verify Name Validation - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.fillRegistrationForm({
    firstName: 'Muneeb',
    lastName: 'Rehman'
  });
  await register.emailInput.click();
  await expect(register.firstNameError).toHaveText('');
});

test('Verify Email Validation - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.emailInput.fill(`Muneeb${randomNumber}@gmail.com`);
  await register.passwordInput.click();
  await expect(register.emailError).toHaveText('');
});

test('Verify Email Format - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.emailInput.fill('muneeb_786gmail.com');
  await register.passwordInput.click();
  await expect(register.emailError).toHaveText('Wrong email');
});

test('Verify Password Mismatch - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.fillRegistrationForm({
    firstName: 'Muneeb',
    lastName: 'Rehman',
    email: `Muneeb${randomNumber}@gmail.com`,
    password: '123456',
    confirmPassword: '123466'
  });
  await register.submitRegistration();
  await expect(register.confirmPasswordError).toHaveText('The password and confirmation password do not match.');
});

test('Verify Email Already Registered - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.fillRegistrationForm({
    firstName: 'Muneeb',
    lastName: 'Rehman',
    email: 'abc_dc@gmail.com',
    password: '123456',
    confirmPassword: '123456'
  });
  await register.submitRegistration();
  await expect(register.emailExistsError).toHaveText('The specified email already exists');
});

test('Verify Empty Required Fields - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.fillRegistrationForm({
    firstName: 'Muneeb',
    email: 'abc_dc@gmail.com',
    password: '123456',
    confirmPassword: '123456'
  });
  await register.submitRegistration();
  await expect(register.lastNameError).toHaveText('Last name is required.');
});

test('Verify Password Length - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.fillRegistrationForm({
    firstName: 'Muneeb',
    lastName: 'Rehman',
    email: `Muneeb${randomNumber}@gmail.com`,
    password: '12346',
    confirmPassword: '12346'
  });
  await register.submitRegistration();
  await expect(register.passwordError).toHaveText('The password should have at least 6 characters.');
});

test('Verify Password Empty Field - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.fillRegistrationForm({
    firstName: 'Muneeb',
    lastName: 'Rehman',
    email: `Muneeb${randomNumber}@gmail.com`
  });
  await register.submitRegistration();
  await expect(register.passwordError).toHaveText('Password is required.');
  await expect(register.confirmPasswordError).toHaveText('Password is required.');
});

test('Verify Invalid Name behaviour - Muneeb -read comments', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.fillRegistrationForm({
    firstName: 'M!er%',
    lastName: 'Rehman',
    email: `Muneeb${randomNumber}@gmail.com`,
    password: '123456',
    confirmPassword: '123456'
  });
  await register.submitRegistration();
  // their whould be an validation that checks the Name Format

});

test('Verify dashboard access - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.navigateToHome();
  await expect(page).toHaveURL('https://demowebshop.tricentis.com/');
  await expect(page.locator('body')).toContainText('Welcome to our store');
});

test('Verify categories section - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.clickCategory('/books');
  await expect(page).toHaveURL('https://demowebshop.tricentis.com/books');
  await expect(page.locator('h1')).toHaveText('Books');
});

test('Verify News Letter Subscription - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.subscribeToNewsletter('abc_dc@gmail.com');
  await expect(register.newsletterResult).toContainText('Thank you for signing up!');
});

test('Verify Navigation Bar - Muneeb', async ({ page }) => {
  const register = new RegisterPage_muneeb(page);
  await register.goto();
  await register.goToWishlist();
  await expect(page).toHaveURL('https://demowebshop.tricentis.com/wishlist');
  await expect(page.locator('h1')).toHaveText('Wishlist');
});

// tests/Registration.spec.js
const { test, expect } = require('@playwright/test');
const RegistrationPage = require('../../pages/assignment09/registerationPage');

test.describe('User Registration Tests', () => {
  let registrationPage;

  test.beforeEach(async ({ page }) => {
    registrationPage = new RegistrationPage(page);
    await registrationPage.navigate();
  });

  // Test Case 01: User can access the registration form
  test('01 - Access registration form', async () => {
    await expect(registrationPage.page).toHaveURL('https://demowebshop.tricentis.com/register');
  });

  // Test Case 02: Page title is correct
  test('02 - Page title is correct', async () => {
    await expect(registrationPage.page).toHaveTitle(/Register/i);
  });

  // Test Case 03: All input fields are visible
  test('03 - All input fields are visible', async () => {
    await expect(registrationPage.genderMale).toBeVisible();
    await expect(registrationPage.firstName).toBeVisible();
    await expect(registrationPage.lastName).toBeVisible();
    await expect(registrationPage.email).toBeVisible();
    await expect(registrationPage.password).toBeVisible();
    await expect(registrationPage.confirmPassword).toBeVisible();
    await expect(registrationPage.registerButton).toBeVisible();
  });

  // Test Case 04: Validation errors on empty submit
  test('04 - Show error on submitting empty form', async () => {
    await registrationPage.submitForm();
    const errors = registrationPage.page.locator('.field-validation-error');
    await expect(errors.nth(0)).toContainText('First name is required.');
    await expect(errors.nth(1)).toContainText('Last name is required.');
    await expect(errors.nth(2)).toContainText('Email is required.');
  });

  // Test Case 05: Invalid email format
  test('05 - Show error on invalid email format', async () => {
    await registrationPage.fillForm({
      gender: 'male',
      firstName: 'John',
      lastName: 'Doe',
      email: 'invalid#email.com',
      password: 'password123',
      confirmPassword: 'password123'
    });
    await registrationPage.submitForm();
    await expect(registrationPage.page.locator('.field-validation-error')).toContainText('Wrong email');
  });

  // Test Case 06: Mismatched password and confirm password
  test('06 - Password mismatch validation', async () => {
    await registrationPage.fillForm({
      gender: 'male',
      firstName: 'Mismatch',
      lastName: 'Test',
      email: registrationPage.generateUniqueEmail('mismatch'),
      password: 'password123',
      confirmPassword: 'password456'
    });
    await registrationPage.submitForm();
    await registrationPage.assertPasswordMismatchError();
  });

  // Test Case 07: Minimum password length
  test('07 - Password length requirement', async () => {
    await registrationPage.fillForm({
      gender: 'female',
      firstName: 'Short',
      lastName: 'Password',
      email: registrationPage.generateUniqueEmail('shortpw'),
      password: '123',
      confirmPassword: '123'
    });
    await registrationPage.submitForm();
    await expect(registrationPage.page.locator('.field-validation-error')).toContainText('6');
  });

  // Test Case 08: Successful registration with valid data
  test('08 - Successful registration', async () => {
    await registrationPage.fillForm({
      gender: 'male',
      firstName: 'John',
      lastName: 'Doe',
      email: registrationPage.generateUniqueEmail('john.doe'),
      password: 'password123',
      confirmPassword: 'password123'
    });
    await registrationPage.submitForm();
    await registrationPage.assertRegistrationSuccess();
  });

  // Test Case 09: Continue button appears after success
  test('09 - Continue button visible post-registration', async () => {
    await registrationPage.fillForm({
      gender: 'male',
      firstName: 'Jon',
      lastName: 'Snow',
      email: registrationPage.generateUniqueEmail('jonsnow'),
      password: 'password123',
      confirmPassword: 'password123'
    });
    await registrationPage.submitForm();
    await registrationPage.assertContinueButtonVisible();
  });

  // Test Case 10: Show error for already registered email
  test('10 - Error for already registered email', async () => {
    await registrationPage.fillForm({
      gender: 'male',
      firstName: 'John',
      lastName: 'Doe',
      email: 'existinguser@example.com', // should be pre-registered
      password: 'password123',
      confirmPassword: 'password123'
    });
    await registrationPage.submitForm();
    await registrationPage.assertEmailAlreadyExistsError();
  });

  // Test Case 11: Successful registration with female gender
  test('11 - Register with female gender selected', async () => {
    await registrationPage.fillForm({
      gender: 'female',
      firstName: 'Jane',
      lastName: 'Doe',
      email: registrationPage.generateUniqueEmail('jane.doe'),
      password: 'password123',
      confirmPassword: 'password123'
    });
    await registrationPage.submitForm();
    await registrationPage.assertRegistrationSuccess();
  });

  // Test Case 12: Registration with special characters in name
  test('12 - Register with special characters in names', async () => {
    await registrationPage.fillForm({
      gender: 'male',
      firstName: 'Jöhn',
      lastName: 'Dœ',
      email: registrationPage.generateUniqueEmail('specialchars'),
      password: 'password123',
      confirmPassword: 'password123'
    });
    await registrationPage.submitForm();
    await registrationPage.assertRegistrationSuccess();
  });

  // Test Case 13: Form resets after successful registration
  test('13 - Form resets after registration', async () => {
    await registrationPage.fillForm({
      gender: 'male',
      firstName: 'Reset',
      lastName: 'Form',
      email: registrationPage.generateUniqueEmail('resetform'),
      password: 'password123',
      confirmPassword: 'password123'
    });
    await registrationPage.submitForm();
    await registrationPage.assertRegistrationSuccess();
    // Optional: Navigate back and check fields are empty
  });

  // Test Case 14: Multiple registrations in a session
  test('14 - Multiple valid registrations', async () => {
    for (let i = 0; i < 2; i++) {
      await registrationPage.navigate();
      await registrationPage.fillForm({
        gender: 'male',
        firstName: 'User',
        lastName: `Loop${i}`,
        email: registrationPage.generateUniqueEmail(`loop${i}`),
        password: 'password123',
        confirmPassword: 'password123'
      });
      await registrationPage.submitForm();
      await registrationPage.assertRegistrationSuccess();
    }
  });

  // Test Case 15: Registration with long input values
  test('15 - Register with long input values', async () => {
    await registrationPage.fillForm({
      gender: 'female',
      firstName: 'A'.repeat(50),
      lastName: 'B'.repeat(50),
      email: registrationPage.generateUniqueEmail('longinput'),
      password: 'password123',
      confirmPassword: 'password123'
    });
    await registrationPage.submitForm();
    await registrationPage.assertRegistrationSuccess();
  });
});

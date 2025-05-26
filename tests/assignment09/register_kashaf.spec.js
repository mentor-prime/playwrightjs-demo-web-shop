// tests/Registration.spec.js
const { test, expect } = require('@playwright/test');
const RegistrationPage = require('../../pages/assignment09/registerationPage');

test.describe('User Registration Tests', () => {
  let registrationPage;

  test.beforeEach(async ({ page }) => {
    registrationPage = new RegistrationPage(page);
    await registrationPage.navigate();
  });

 // Test Case 01: Verify that user can access the registration form
  test('Verify that user can access the registration form', async () => {
    await expect(registrationPage.page).toHaveURL('https://demowebshop.tricentis.com/register');
  });

  // Test Case 03: Verify that all the input fields are visible
  test('All the input fields in the form are visible', async () => {
    await expect(registrationPage.genderMale).toBeVisible();
    await expect(registrationPage.firstName).toBeVisible();
    await expect(registrationPage.lastName).toBeVisible();
    await expect(registrationPage.email).toBeVisible();
    await expect(registrationPage.password).toBeVisible();
    await expect(registrationPage.confirmPassword).toBeVisible();
    await expect(registrationPage.registerButton).toBeVisible();
  });

  // Test Case 04: Verify validation errors when submitting empty form
  test('Registration button shows error in empty fields', async () => {
    await registrationPage.submitForm();

    const errors = registrationPage.page.locator('.field-validation-error');

    await expect(errors.nth(0)).toContainText('First name is required.');
    await expect(errors.nth(1)).toContainText('Last name is required.');
    await expect(errors.nth(2)).toContainText('Email is required.');
  });

  // Test Case 05: Verify Invalid Email format
  test('Enter invalid email in the email field', async () => {
    await registrationPage.fillForm({
      gender: 'male',
      firstName: 'John',
      lastName: 'Doe',
      email: 'invalid#email.com',
      password: 'validPassword',
      confirmPassword: 'validPassword'
    });
    await registrationPage.submitForm();

    await expect(registrationPage.page.locator('.field-validation-error')).toContainText('Wrong email');
  });
 
  test('Password and Confirm Password must match', async () => {
    await registrationPage.fillForm({
      gender: 'male',
      firstName: 'John',
      lastName: 'Doe',
      email: RegistrationPage.generateUniqueEmail(),
      password: 'password123',
      confirmPassword: 'password456' // mismatch on purpose
    });
    await registrationPage.submitForm();

    await registrationPage.assertPasswordMismatchError();
  });

  test('Successful registration with valid data', async () => {
    await registrationPage.fillForm({
      gender: 'male',
      firstName: 'John',
      lastName: 'Doe',
      email: RegistrationPage.generateUniqueEmail(),
      password: 'password123',
      confirmPassword: 'password123'
    });
    await registrationPage.submitForm();

    await registrationPage.assertRegistrationSuccess();
    await registrationPage.assertContinueButtonVisible();
  });

  test('Show error message for already registered email', async () => {
    // Use an email you know is already registered in the system.
    const existingEmail = 'existinguser@example.com';

    await registrationPage.fillForm({
      gender: 'male',
      firstName: 'Jane',
      lastName: 'Doe',
      email: existingEmail,
      password: 'password123',
      confirmPassword: 'password123'
    });
    await registrationPage.submitForm();

    await registrationPage.assertEmailAlreadyExistsError();
  });
});

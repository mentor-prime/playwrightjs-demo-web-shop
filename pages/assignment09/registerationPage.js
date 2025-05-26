// pages/registrationPage.js
const { expect } = require('@playwright/test');

class RegistrationPage {
  constructor(page) {
    this.page = page;

    // Define all elements as Locator objects
    this.genderMale = page.locator('#gender-male');
    this.genderFemale = page.locator('#gender-female');
    this.firstName = page.locator('#FirstName');
    this.lastName = page.locator('#LastName');
    this.email = page.locator('#Email');
    this.password = page.locator('#Password');
    this.confirmPassword = page.locator('#ConfirmPassword');
    this.registerButton = page.locator('#register-button');

    this.successMessage = page.locator('.result');          // Success message locator
    this.continueButton = page.locator('.button-1.register-continue-button'); // Continue button after registration
    this.errorMessage = page.locator('.message-error');     // General error message for existing email
  }

  async navigate() {
    await this.page.goto('https://demowebshop.tricentis.com/register');
  }

  async fillForm({ gender, firstName, lastName, email, password, confirmPassword }) {
    if (gender === 'male') {
      await this.genderMale.check();
    } else if (gender === 'female') {
      await this.genderFemale.check();
    }
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.confirmPassword.fill(confirmPassword);
  }

  async submitForm() {
    await this.registerButton.click();
  }

  async assertRegistrationSuccess() {
    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toHaveText('Your registration completed');
  }

  async assertContinueButtonVisible() {
    await expect(this.continueButton).toBeVisible();
  }

  async assertPasswordMismatchError() {
    const error = this.page.locator('.field-validation-error').filter({
      hasText: 'The password and confirmation password do not match.'
    });
    await expect(error).toBeVisible();
  }

  async assertEmailAlreadyExistsError() {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(/The specified email already exists/);
  }

  // Utility method for generating unique email addresses
  static generateUniqueEmail(prefix = 'user') {
    const timestamp = Date.now();
    return `${prefix}${timestamp}@example.com`;
  }
}

module.exports = RegistrationPage;

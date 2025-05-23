export class RegisterPage_muneeb {
  constructor(page) {
    this.page = page;
    this.genderMale = page.locator('#gender-male');
    this.genderFemale = page.locator('#gender-female');
    this.firstNameInput = page.locator('#FirstName');
    this.lastNameInput = page.locator('#LastName');
    this.emailInput = page.locator('#Email');
    this.passwordInput = page.locator('#Password');
    this.confirmPasswordInput = page.locator('#ConfirmPassword');
    this.registerButton = page.locator('#register-button');
    this.resultText = page.locator('.result');
    this.firstNameError = page.locator('[data-valmsg-for="FirstName"]');
    this.lastNameError = page.locator('[data-valmsg-for="LastName"]');
    this.emailError = page.locator('[data-valmsg-for="Email"]');
    this.passwordError = page.locator('[data-valmsg-for="Password"]');
    this.confirmPasswordError = page.locator('[data-valmsg-for="ConfirmPassword"]');
    this.emailExistsError = page.locator('.message-error li');
    this.newsletterEmailInput = page.locator('#newsletter-email');
    this.newsletterSubscribeButton = page.locator('input[value="Subscribe"]');
    this.newsletterResult = page.locator('.newsletter-result-block');
  }

  async goto() {
    await this.page.goto('https://demowebshop.tricentis.com/register');
  }

  async fillRegistrationForm({ gender = 'male', firstName, lastName, email, password, confirmPassword }) {
    if (gender === 'male') await this.genderMale.click();
    else if (gender === 'female') await this.genderFemale.click();
    if (firstName) await this.firstNameInput.fill(firstName);
    if (lastName) await this.lastNameInput.fill(lastName);
    if (email) await this.emailInput.fill(email);
    if (password) await this.passwordInput.fill(password);
    if (confirmPassword) await this.confirmPasswordInput.fill(confirmPassword);
  }

  async submitRegistration() {
    await this.registerButton.click();
  }

  async subscribeToNewsletter(email) {
    await this.newsletterEmailInput.fill(email);
    await this.newsletterSubscribeButton.click();
  }

  async navigateToHome() {
    await this.page.click('img[alt="Tricentis Demo Web Shop"]');
  }

  async clickCategory(categoryUrl) {
    await this.page.click(`a[href="${categoryUrl}"]`);
  }

  async goToWishlist() {
    await this.page.click('a[href="/wishlist"]');
  }
}

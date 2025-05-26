// registerPage.js - Page Object Model file

import { BasePage } from "../BasePage";

export class RegisterPage extends BasePage {
    constructor(page) {
      super(page);
      this.page = page;
  
      // LOCATORS
      this.pageTitle = page.locator(".page-title");
      this.radioButtonGenderMale = page.locator("#gender-male");
      this.radioButtonGenderFemale = page.locator("#gender-female");
      this.firstName = page.locator("input#FirstName");
      this.lastName = page.locator("input#LastName");
      this.email = page.locator("input#Email");
      this.password = page.locator("input#Password");
      this.confirmPassword = page.locator("input#ConfirmPassword");
      this.registerButton = page.locator("input#register-button");
      this.resultMessage = page.locator(".result");
      this.errorFieldValidation = page.locator(".field-validation-error");
      this.errorSummaryValidation = page.locator(".validation-summary-errors");
      this.passwordError = page.locator("span[for='Password']");
      this.confirmPasswordError = page.locator("span[for='ConfirmPassword']");
      this.firstNameError = page.locator("span[for='FirstName']");
      this.lastNameError = page.locator("span[for='LastName']");
      this.emailError = page.locator("span[for='Email']");
      //this.footer = page.locator(".footer");
      

    }
  
    async navigateToRegisterPage() {
      await this.page.goto("https://demowebshop.tricentis.com/register");
    }
  
    async register({
      gender = "male",
      firstName = "",
      lastName = "",
      email = "",
      password = "",
      confirmPassword = ""
    }) {
      if (gender === "male") {
        await this.radioButtonGenderMale.check();
      } else if (gender === "female") {
        await this.radioButtonGenderFemale.check();
      }
  
      if (firstName) await this.firstName.fill(firstName);
      if (lastName) await this.lastName.fill(lastName);
      if (email) await this.email.fill(email);
      if (password) await this.password.fill(password);
      if (confirmPassword) await this.confirmPassword.fill(confirmPassword);
  
      await this.registerButton.click();
    }
  };
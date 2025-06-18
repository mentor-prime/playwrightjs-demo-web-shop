const {
    expect
} = require('@playwright/test');

class RegisterPage {
    constructor(page) {
        this.page = page;

        /** LOCATORS **/
        this.field_pageTitle = page.locator(".page-title");
        this.radioButtonGenderMale = page.locator("#gender-male");
        this.radioButtonGenderFemale = page.locator("#gender-female");
        this.field_firstName = page.locator("input#FirstName");
        this.field_LastName = page.locator("input#LastName");
        this.field_registrationEmail = page.locator("input#Email");
        this.field_registrationPassword = page.locator("input#Password");
        this.field_confirmRegistrationPassword = page.locator("input#ConfirmPassword");
        this.button_register = page.locator("input#register-button");
        this.resultMessage = page.locator(".result");
        this.error_fieldVaildationMessage = page.locator(".field-validation-error");
        this.error_generalValidationMessage = page.locator(".validation-summary-errors");
        this.error_emailValidationMessage = page.locator("span[for='Email']");
        /** TEST DATA **/
        let firstName = "Dummy";
        let lastName = "Tester";
        let email = '';
        let registrationEmailPrefix = "auto+";
        let registrationPassword = "abcd@1234";

    }
    async navigateToRegistrationPage() {
        await this.page.goto('https://demowebshop.tricentis.com/register');
        await expect(this.field_pageTitle).toHaveText("Register");
    }
    async enteremail(email) {

        await this.field_registrationEmail.fill(email);
    }

    async enterFirstName(firstName) {
        await this.field_firstName.fill(firstName);
    }
    async enterLastName(lastName) {
        await this.field_LastName.fill(lastName);
    }
    async enterpassword(password) {
        await this.field_registrationPassword.fill(password);
    }
    async enterconfirmPassword(confirmPassword) {
        await this.field_confirmRegistrationPassword.fill(confirmPassword);
    }
    async clickRegisterButton() {
        await this.button_register.click();
    }
    async errorconfiration() {
        await expect(this.error_fieldVaildationMessage).toHaveText("The password and confirmation password do not match.");
        await expect(this.page).toHaveURL(/register/);
    }

    async wrongemailerror() {
        await expect(this.error_emailValidationMessage).toHaveText("Wrong email");
        await expect(this.page).toHaveURL(/register/);
    }
}


module.exports = { RegisterPage };
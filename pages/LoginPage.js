const { expect } = require('@playwright/test');

class LoginPage {
    constructor(page) {
        this.page = page;

        /** LOCATORS **/
        this.usernameField = page.locator('input#Email');
        this.passwordField = page.locator('input#Password');
        this.loginButton = page.locator('input[value="Log in"]');
        this.RecoveryButton = page.locator('input[value="Recover"]');
        this.logoutButton = page.locator("[href='/logout']");
        this.invalidLoginError = page.locator('.message-error');
         this.invalidEmailError = page.locator("span[for='Email']");
        //this.invalidEmailError = page.locator('field-validation-error');

        this.checkboxRememberMe = page.locator('#RememberMe');
        this.link_register = page.locator("[href='/register']");
        this.link_forgotPassword = page.locator("a[href='/passwordrecovery']");

    }

    async enterUsername(username) {
        await this.usernameField.fill(username);
    }

    async enterPassword(password) {
        await this.passwordField.fill(password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }
     async clickRecoveryButton() {
        await this.RecoveryButton.click();
    }

    async clickLogoutButton() {
        await this.logoutButton.click();
    }

    async verifyUserInfoNotVisible() {
        await expect(this.link_register).toBeVisible();
    }

    async verifyInvalidLoginErrorMessageShouldDisplay() {
        await expect(this.invalidLoginError.first())
            .toHaveText(/Login was unsuccessful. Please correct the errors and try again/i);
    }
     async verifyInvalidEmailErrorMessageShouldDisplay() {
        await expect(this.invalidEmailError.first())
            .toHaveText(/Wrong email/i);
    }

    async clickRemeberMeCheckbox() {
        await this.checkboxRememberMe.click();
    }

    async verifyRememberMeCheckboxIsFalse() {
        await expect(this.checkboxRememberMe).not.toBeChecked();
    }

    async verifyRememberMeCheckboxIsTrue() {
        await expect(this.checkboxRememberMe).toBeChecked();
    }
      async clickForgotpassword() {
        await this.link_forgotPassword.click();

    }
}

module.exports = { LoginPage };

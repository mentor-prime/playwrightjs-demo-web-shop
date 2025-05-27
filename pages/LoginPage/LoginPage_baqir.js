import {test, expect} from '@playwright/test';
import {RegisteredData} from '../../test-data/Assignment09/Registerdata_baqir.js';

export class LoginPage {
    constructor(page) {
        this.page = page;
        this.LoginButtonH= page.locator('.ico-login');
        this.PageTitle = page.locator('.page-title');
        this.emailInput = page.locator('#Email');
        this.passwordInput = page.locator('#Password');
        this.loginButton = page.locator('input[value="Log in"]');
        this.RememberMeCheckbox = page.locator('#RememberMe');
        this.forgetPasswordLink = page.locator('a[href="/passwordrecovery"]');
        this.EmailvalidationError = page.locator('.field-validation-error');
        this.errorMessage = page.locator('.validation-summary-errors');
        this.LoginSuccessAccount = page.getByRole('link', { name: RegisteredData.email });
        this.forgetPasswordsuccessMessage = page.locator('.result')
    }

    async navigateToLoginPage(url, loginUrl, WelcomeMessage) {
        await this.page.goto(url);
        await this.LoginButtonH.click();
        await expect(this.page).toHaveURL(loginUrl);
        await expect(this.PageTitle).toHaveText(WelcomeMessage);
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }
    async PaswordMaskCheck(){
        await expect(this.passwordInput).toHaveAttribute('type', 'password');
    }
    async LoginButton() {
        await this.loginButton.click();
    }
    async ForgetPasswordButton(){
        await this.forgetPasswordLink.click();
        await expect(this.page).toHaveURL('https://demowebshop.tricentis.com/passwordrecovery');
    }
    async ForgetPasswordSuccessMessage(FPsuccessMessage) {
        await expect(this.forgetPasswordsuccessMessage).not.toBeVisible();
    }
    async SuccessMessage(url,email) {
        await expect(this.page).toHaveURL(url);
        await expect(this.LoginSuccessAccount).toHaveText(email);
    }
    async ValidationSummaryMessage(expectedMessage) {
        await expect(this.errorMessage).toHaveText(expectedMessage);
    }
    async EmailValidationError(Emailvalidation) {
        await expect(this.EmailvalidationError).toHaveText(Emailvalidation);
    }
    async RememberMeCheck(){
        await this.RememberMeCheckbox.click();
    }
}
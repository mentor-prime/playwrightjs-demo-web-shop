import { expect } from '@playwright/test';
const { Users } = require('../test-data/Users');

class LoginPageT {

    constructor(page) {
        this.page = page;
        this.field_username = page.locator("#Email");
        this.field_password = page.locator("#Password");
        this.button_login = page.locator(".login-button");
        this.field_usernameDisplay = page.locator("[href='/customer/info']");

    }

    async verifyLoginFieldsShouldBeVisible() {
        await expect(this.field_username).toBeVisible();
        await expect(this.field_password).toBeVisible();
        await expect(this.button_login).toBeVisible();
    }

    async fillCredentials() {
        await this.field_username.fill(Users.username);
        await this.field_password.fill(Users.password);
    }

    async clickLoginButton() {
        await this.button_login.click();
    }

    async verifyDashboardShouldHaveUserEmail() {
        await expect(this.page.locator('a.account').nth(0)).toHaveText(Users.username);
    }
}

module.exports = { LoginPageT }
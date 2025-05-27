import { test,expect } from '@playwright/test';
class Login{

 constructor(page) {
    this.page = page;
    //Locator   
    this.Email = page.locator('#Email');
    this.Password = page.locator('#Password');
    this.LoginButton = page.locator('.login-button');
    this.ErrorMessage = page.locator('.message-error');
    this.Dashboard = page.locator('.account');
    this.RegisterButton = page.locator('.ico-register');    
    this.ForgotPassword = page.locator('.forgot-password');
    this.Title = page.locator('.page-title');

     }
    async navigateToLoginPage() {
    await this.page.goto('https://demowebshop.tricentis.com/login');   
 }
    async fillEmail(email) {
        await this.Email.fill(email);
    }  
    async fillPassword(password) {
        await this.Password.fill(password);
    }
    async clickLoginButton() {
        await this.LoginButton.click();
    }
    async clickRegisterButton() {
        await this.RegisterButton.click();
    }
    async clickForgotPassword() {
        await this.ForgotPassword.click();
    }
    async checkRememberMe() {
        await this.page.locator('#RememberMe').check();
    }
    async uncheckRememberMe() {
        await this.page.locator('#RememberMe').uncheck();
    }   


}
module.exports = { Login };
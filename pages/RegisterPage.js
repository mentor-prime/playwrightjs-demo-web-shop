import {test, expect} from '@playwright/test';

export class RegisterPage{
    constructor (page){
        this.Page =page;
        this.registerdash = page.locator('.ico-register');
        this.gendermale = page.locator('#gender-male');
        this.genderfemale = page.locator('#gender-female');
        this.firstname =page.locator('#FirstName');
        this.lastname = page.locator('#LastName');
        this.registeremail = page.locator('#Email');
        this.password = page.locator('#Password');
        this.confirmpassword = page.locator('#ConfirmPassword');
        this.register = page.locator('#register-button');
        this.registercontinue = page.locator('input[value="Continue"]');
        this.fieldvalidationerror = page.locator('.field-validation-error');
        this.summaryvalidationerror = page.locator('.validation-summary-errors');
    }
    async OpenRegisterPage(url,registerurl){
        await this.Page.goto(url);
        await this.registerdash.click();
        await expect(this.Page).toHaveURL(registerurl);
    }
    async selectGender(gender = "male") {
        if (gender.toLowerCase() === "female") {
            await this.genderfemale.check();
        } else {
            await this.gendermale.check();
        }
    }
    async FirstName(firstname){
        await this.firstname.fill(firstname);
        await expect(this.firstname).toHaveValue(firstname);
    }
    async LastName(lastname){
        await this.lastname.fill(lastname);
        await expect(this.lastname).toHaveValue(lastname);
    }
    async Email(email) {

        console.log(email);
        if(email == '' || !email ){
            const randomNumber = Math.floor(Math.random() * 100000);
            const email = `bsh${randomNumber}@gg.com`;
            await this.registeremail.fill(email);
            await expect(this.registeremail).toHaveValue(email);
        }else{
            await this.registeremail.fill(email);
            await expect(this.registeremail).toHaveValue(email);
        }
        
    }
    async InvalidEmaildomain(email) {

        console.log(email);
        if(email == '' || !email ){
            const randomNumber = Math.floor(Math.random() * 100000);
            const email = `bsh@gg${randomNumber}.gs`;
            await this.registeremail.fill(email);
            await expect(this.registeremail).toHaveValue(email);
        }else{
            await this.registeremail.fill(email);
            await expect(this.registeremail).toHaveValue(email);
        }
        
    }
    async Password(password){
        await this.password.fill(password);
        await expect(this.password).toHaveValue(password);
    }
    async ConfirmPassword(confirmpassword){
        await this.confirmpassword.fill(confirmpassword);
        await expect(this.confirmpassword).toHaveValue(confirmpassword);
    }
    async PasswordExpectations(){
        await expect(this.password).toHaveAttribute('type', 'password');
        await expect(this.confirmpassword).toHaveAttribute('type', 'password');
    }
    async InvalidRegister(registerurl){
        await this.register.click();
        const url = this.Page.url();
        if(url === registerurl){
            await expect(this.Page).toHaveURL(registerurl);
            console.log('Test Case: Passed.');
        }
        else{
            console.log('Test Case: Failed.');
        }
    }
    async Register(urafterreg, url){
        await this.register.click();
        await expect(this.Page).toHaveURL(urafterreg);
        await this.registercontinue.click();
        await expect(this.Page).toHaveURL(url);
    }
    async ErrorFields(message, index) {
        const regex = new RegExp(message, 'i');
        await expect(this.fieldvalidationerror.nth(index)).toHaveText(regex);
        console.log('Displayed Error Message:', message);
    }
    async ErrorField(message,url) {
        const regex = new RegExp(message);
        if(this.Page.url()===url){
            console.log('TestCase Failed');
        }
        else{
            await expect(this.fieldvalidationerror).toHaveText(regex);
            console.log('Displayed Error Message:', message);
        }
    }
    async SummaryError(message){
        const regex = new RegExp(message, 'i');
        await expect(this.summaryvalidationerror).toHaveText(regex);
        console.log('Displayed Error Message : ',message);
    }
}
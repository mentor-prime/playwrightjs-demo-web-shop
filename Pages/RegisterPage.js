const { expect } = require('@playwright/test');

class RegisterPage {
    constructor(page) {
        this.page = page;

        this.field_RegpageTitle = page.locator(".page-title");
        this.radioButtonGenderMale = page.locator("div[class='center-2'] form input[ id= gender-male]");
        this.radioButtonGenderFemale = page.locator("div[class='center-2'] form input[ id= gender-female]");
        this.field_firstName = page.locator("div[class='center-2'] form input[id = 'FirstName']");
        this.field_LastName = page.locator("div[class='center-2'] form input[id = 'LastName']");
        this.field_registrationEmail = page.locator("div[class='center-2'] form input[id = 'Email']");
        this.field_registrationPassword = page.locator("div[class='center-2'] form input[id = 'Password']");
        this.field_confirmRegistrationPassword = page.locator("div[class='center-2'] form input[id = 'ConfirmPassword']");
        this.button_register = page.locator("input#register-button");
        this.resultMessage = page.locator(".result");
        this.emailHyperlink = page.locator("div[class='header'] li:nth-child(1) a[ class ='account']")
        this.continueBtn = page.locator("input[value='Continue']")
        this.error_fieldVaildationMessage = page.locator(".field-validation-error");
        this.error_generalValidationMessage = page.locator(".validation-summary-errors");
        this.errorMessageDupEmail = page.locator("div[class='validation-summary-errors'] ul li")
        this.erorrConfirmPass = page.locator(".field-validation-error span[for='ConfirmPassword']")
        this.erorrWrongEmail = page.locator(".field-validation-error span[for='Email']")
        this.errorEmptyFirstName = page.locator(".field-validation-error[data-valmsg-for='FirstName'] span[for='FirstName']");
        this.errorEmptyLastName = page.locator(".field-validation-error[data-valmsg-for='LastName'] span[for='LastName']");
        this.errorEmptyEmail = page.locator(".field-validation-error[data-valmsg-for='Email'] span[for='Email']");
        this.errorEmptyPass = page.locator(".field-validation-error[data-valmsg-for='Password'] span[for='Password']");
        this.errorEmptyConfirmPass = page.locator(".field-validation-error span[for='ConfirmPassword']");

    }


    async accessApplication() {
        await this.page.goto('https://demowebshop.tricentis.com');

    }
    async VerifyaccessApplication_URL_title() {
        await expect(this.page).toHaveURL('https://demowebshop.tricentis.com')
        await expect(this.page).toHaveTitle('Demo Web Shop')
    }
    async navigateToRegistrationPage() {
        await this.page.goto("https://demowebshop.tricentis.com/register");
    }

    async verifyPageTitle() {
        await expect(this.field_RegpageTitle).toHaveText('Register');
    }

    async selectGender(gender = "male") {
        if (gender.toLowerCase() === "female") {
            await this.radioButtonGenderFemale.check();
        } else {
            await this.radioButtonGenderMale.check();
        }
    }
    async verifyFirstNameFieldBeVisible() {
        await expect(this.field_firstName).toBeVisible()
    }

    async enterFirstName(firstName) {
        await this.field_firstName.fill(firstName);
        console.log(firstName)
    }


    async verifyInputFirstNameField(firstName) {
        await expect(this.field_firstName).toHaveValue(firstName)
    }

    async enterLastName(lastName) {
        await this.field_LastName.fill(lastName);
        console.log(lastName)
    }
    async verifyLastNameFieldBeVisible() {
        await expect(this.field_LastName).toBeVisible()
    }
    async verifyInputLastNameField(lastName) {
        await expect(this.field_LastName).toHaveValue(lastName)
    }
    //-------------------------------------------------------------
    async enterRegistrationEmail(email) {

        console.log(email);
        if (email == '' || !email) {
            const randomNumber = Math.floor(Math.random() * 100000);
            const email = `dummy${randomNumber}@test.com`;
            await this.field_registrationEmail.fill(email);
            console.log(email);
        } else {
            await this.field_registrationEmail.fill(email);
            console.log(email);
        }


    }
    async verifyEmailFieldBeVisible() {
        await expect(this.field_registrationEmail).toBeVisible()
    }
    async verifyInputEmailField(email) {
        await expect(this.field_registrationEmail).toHaveValue(email)
    }

    //----------------------------------------------------

    async enterRegistrationPassword(password) {
        await this.field_registrationPassword.fill(password);
        console.log(password);
    }
    async verifyPasswordFieldBeVisible() {
        await expect(this.field_registrationPassword).toBeVisible()
    }
    async verifyInputPasswordField(password) {
        await expect(this.field_registrationPassword).toHaveValue(password)
    }

    //----------------------------------------------------

    async enterRegistrationConfirmPassword(password) {
        await this.field_confirmRegistrationPassword.fill(password);
        console.log(password);
    }
    async verifyConfirmPasswordFieldBeVisible() {
        await expect(this.field_confirmRegistrationPassword).toBeVisible()
    }
    async verifyInputConfirmPasswordField(password) {
        await expect(this.field_confirmRegistrationPassword).toHaveValue(password)
    }
    //-----------------------------------------------------------------

    async clickOnRegisterButton() {
        await this.button_register.click();
    }

    async verifyRegisterBtnBeVisible() {
        await expect(this.button_register).toBeVisible()
    }
    async verifyRegisterBtnValue() {
        await expect(this.button_register).toHaveValue('Register')
    }
    //-----------------------------------------------------------------------

    async verifySuccessfulRegistration() {
        await expect(this.resultMessage).toHaveText(/Your registration completed/i);
    }

    async verifySuccessfulRegistrationEmailHyperlink(emailM) {
        await expect(this.emailHyperlink).toHaveText(emailM);
    }

    async NavigateToDashboard() {
        await expect(this.continueBtn).toHaveValue('Continue');
    }

    //----------------------------------------------------------------

    async verifyDupEmailErrorMessage() {
        await expect(this.errorMessageDupEmail).toHaveText("The specified email already exists")
    }


    async verifyWrongConfirmPassErrorMessageVisible() {
        await expect(this.erorrConfirmPass).toBeVisible()
    }

    async verifyWrongConfirmPassErrorMessage() {
        await expect(this.erorrConfirmPass).toHaveText("The password and confirmation password do not match.")
    }


    async verifyWrongEmailErrorMessageVisible() {
        await expect(this.erorrWrongEmail).toBeVisible()
    }

    async verifyWrongEmailErrorMessage() {
        await expect(this.erorrWrongEmail).toHaveText("Wrong email")
    }

    async verifyEmptyFirstNameErrorMessageVisible() {
        await expect(this.errorEmptyFirstName).toBeVisible();
    }

    async verifyEmptyFirstNameErrorMessage() {
        await expect(this.errorEmptyFirstName).toHaveText("First name is required.");
    }

    async verifyEmptyLastNameErrorMessageVisible() {
        await expect(this.errorEmptyLastName).toBeVisible();
    }

    async verifyEmptyLastNameErrorMessage() {
        await expect(this.errorEmptyLastName).toHaveText("Last name is required.");
    }

    async verifyEmptyEmailErrorMessageVisible() {
        await expect(this.errorEmptyEmail).toBeVisible();
    }

    async verifyEmptyEmailErrorMessage() {
        await expect(this.errorEmptyEmail).toHaveText("Email is required.");
    }

    async verifyEmptyPassErrorMessageVisible() {
        await expect(this.errorEmptyPass).toBeVisible();
    }

    async verifyEmptyPassErrorMessage() {
        await expect(this.errorEmptyPass).toHaveText("Password is required.");
    }

    async verifyEmptyConfirmPassErrorMessageVisible() {
        await expect(this.errorEmptyConfirmPass).toBeVisible();
    }

    async verifyEmptyConfirmPassErrorMessage() {
        await expect(this.errorEmptyConfirmPass).toHaveText("Password is required.");
    }

    async verifyRequiredFieldErrorMessageIsDisplayed(message) {
        const regex = new RegExp(message, 'i');
        await expect(this.error_fieldVaildationMessage).toHaveText(regex);
        console.log('Displayed Error Message : ', message);
    }
    async verifyGeneralErrorMessageIsDisplayed(message) {
        const regex = new RegExp(message, 'i');
        await expect(this.error_generalValidationMessage).toHaveText(regex);
        console.log('Displayed Error Message : ', message);
    }
}

module.exports = { RegisterPage };
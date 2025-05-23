import { test, expect } from '@playwright/test';
const {RegisterPage} = require('../../Pages/Assignment09/RegisterPage_manal')


let register;
let x = Math.floor(Math.random()*(1000-0))+0;
const emailM = `aliamjd!${x}@gmail.com`
const emailF = `manalamjd!${x}@gmail.com`
const emailDupM = 'maletester@gmail.com'
const emailDupF = 'femaletester@gmail.com'
const emailWhitespaces = `manalamjd !${x}@gmail.com`
const firstNameF = "Manal"
const firstNameM = "Ali"
const lastName = 'Amjad'
const password = '123456'
const confirmPassword = '123456'
const incorrectConfirmPass = '1234567'
const genderMale = 'male'
const genderFemale = 'female'



test.beforeEach(async ({ page }) => {
    register = new RegisterPage(page);
    await register.accessApplication();
    await register.VerifyaccessApplication_URL_title();
    await register.navigateToRegistrationPage();
    await register.verifyPageTitle();
});

test.describe('Registration pages testcases', () => {

test('TC_001: Verify  Male user registration with valid information', async () => {

    await register.selectGender(genderMale)

    await register.verifyFirstNameFieldBeVisible()
    await register.enterFirstName(firstNameM)
    await register.verifyInputFirstNameField(firstNameM)

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailM)
    await register.verifyInputEmailField(emailM)

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(confirmPassword)
    await register.verifyInputConfirmPasswordField(confirmPassword)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //registration sucessfull verification --Pass condition

    await register.verifySuccessfulRegistration()
    await register.verifySuccessfulRegistrationEmailHyperlink(emailM)
    await register.NavigateToDashboard()

    // await page.waitForTimeout(3000)

});

test('TC_002: Verify  Female user registration with valid information', async () => {

    await register.selectGender(genderMale)

    await register.verifyFirstNameFieldBeVisible()
    await register.enterFirstName(firstNameF)
    await register.verifyInputFirstNameField(firstNameF)

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailF)
    await register.verifyInputEmailField(emailF)

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(confirmPassword)
    await register.verifyInputConfirmPasswordField(confirmPassword)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //registration sucessfull verification --Pass condition

    await register.verifySuccessfulRegistration()
    await register.verifySuccessfulRegistrationEmailHyperlink(emailF)
    await register.NavigateToDashboard()


});

test('TC_003: Register Male user with duplicate email', async () => {

    await register.selectGender(genderMale)

    await register.verifyFirstNameFieldBeVisible()
    await register.enterFirstName(firstNameM)
    await register.verifyInputFirstNameField(firstNameM)

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailDupM)
    await register.verifyInputEmailField(emailDupM)

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(confirmPassword)
    await register.verifyInputConfirmPasswordField(confirmPassword)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //verify Duplicate Email Error Message --Pass condition

    await register.verifyDupEmailErrorMessage()


});

test('TC_004: Register Female user with duplicate email', async () => {

    await register.selectGender(genderFemale)

    await register.verifyFirstNameFieldBeVisible()
    await register.enterFirstName(firstNameF)
    await register.verifyInputFirstNameField(firstNameF)

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailDupF)
    await register.verifyInputEmailField(emailDupF)

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(confirmPassword)
    await register.verifyInputConfirmPasswordField(confirmPassword)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //verify Duplicate Email Error Message --Pass condition

    await register.verifyDupEmailErrorMessage()

});

test('TC_005: Register Female user with duplicate email on different browser', async () => {

    await register.selectGender(genderFemale)

    await register.verifyFirstNameFieldBeVisible()
    await register.enterFirstName(firstNameF)
    await register.verifyInputFirstNameField(firstNameF)

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailDupF)
    await register.verifyInputEmailField(emailDupF)

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(confirmPassword)
    await register.verifyInputConfirmPasswordField(confirmPassword)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //verify Duplicate Email Error Message --Pass condition

    await register.verifyDupEmailErrorMessage()

});

test('TC_006: Register Male user with incorrect confirm password', async () => {

    await register.selectGender(genderMale)

    await register.verifyFirstNameFieldBeVisible()
    await register.enterFirstName(firstNameM)
    await register.verifyInputFirstNameField(firstNameM)

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailM)
    await register.verifyInputEmailField(emailM)

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(incorrectConfirmPass)
    await register.verifyInputConfirmPasswordField(incorrectConfirmPass)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //verify incorrect confirm message Error Message --Pass condition

    await register.verifyWrongConfirmPassErrorMessageVisible()
    await register.verifyWrongConfirmPassErrorMessage()

});

test('TC_007: Register Female user with incorrect confirm password', async () => {

    await register.selectGender(genderFemale)

    await register.verifyFirstNameFieldBeVisible()
    await register.enterFirstName(firstNameF)
    await register.verifyInputFirstNameField(firstNameF)

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailF)
    await register.verifyInputEmailField(emailF)

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(incorrectConfirmPass)
    await register.verifyInputConfirmPasswordField(incorrectConfirmPass)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //verify incorrect confirm message Error Message --Pass condition

    await register.verifyWrongConfirmPassErrorMessageVisible()
    await register.verifyWrongConfirmPassErrorMessage()

});

test('TC_008: Verify  Registration Attempt using email with whitespaces', async () => {

    await register.selectGender(genderFemale)

    await register.verifyFirstNameFieldBeVisible()
    await register.enterFirstName(firstNameF)
    await register.verifyInputFirstNameField(firstNameF)

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailWhitespaces)
    await register.verifyInputEmailField(emailWhitespaces)

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(confirmPassword)
    await register.verifyInputConfirmPasswordField(confirmPassword)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    // Verifying that the Wrong email error message is being displayed --Pass condition

    await register.verifyWrongEmailErrorMessageVisible()
    await register.verifyWrongEmailErrorMessage()


});

test('TC_009: Register Female user using mandatory field only', async () => {

    await register.verifyFirstNameFieldBeVisible()
    await register.enterFirstName(firstNameF)
    await register.verifyInputFirstNameField(firstNameF)

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailF)
    await register.verifyInputEmailField(emailF)

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(confirmPassword)
    await register.verifyInputConfirmPasswordField(confirmPassword)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //registration sucessfull verification --Pass condition

    await register.verifySuccessfulRegistration()
    await register.verifySuccessfulRegistrationEmailHyperlink(emailF)
    await register.NavigateToDashboard()


});

test('TC_010: Register Female user using empty fields', async () => {

    await register.verifyFirstNameFieldBeVisible()
    await register.verifyLastNameFieldBeVisible()
    await register.verifyEmailFieldBeVisible()
    await register.verifyPasswordFieldBeVisible()
    await register.verifyConfirmPasswordFieldBeVisible()
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //Error messages for Firstname Lastname email pass and confirm pass--Pass condition

    await register.verifyEmptyFirstNameErrorMessageVisible();
    await register.verifyEmptyFirstNameErrorMessage();

    await register.verifyEmptyLastNameErrorMessageVisible();
    await register.verifyEmptyLastNameErrorMessage();

    await register.verifyEmptyEmailErrorMessageVisible();
    await register.verifyEmptyEmailErrorMessage();

    await register.verifyEmptyPassErrorMessageVisible();
    await register.verifyEmptyPassErrorMessage();

    await register.verifyEmptyConfirmPassErrorMessageVisible();
    await register.verifyEmptyConfirmPassErrorMessage();

});


test('TC_011: Verify  Registration Attempt ommiting First name mandatory field', async () => {

    await register.verifyFirstNameFieldBeVisible()

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailF)
    await register.verifyInputEmailField(emailF)

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(confirmPassword)
    await register.verifyInputConfirmPasswordField(confirmPassword)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //Error messages for Firstname --Pass condition

    await register.verifyEmptyFirstNameErrorMessageVisible();
    await register.verifyEmptyFirstNameErrorMessage();

});

test('TC_012: Verify  Registration Attempt ommiting First name mandatory field', async () => {

    await register.verifyFirstNameFieldBeVisible()

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailF)
    await register.verifyInputEmailField(emailF)

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(confirmPassword)
    await register.verifyInputConfirmPasswordField(confirmPassword)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //Error messages for Firstname --Pass condition

    await register.verifyEmptyFirstNameErrorMessageVisible();
    await register.verifyEmptyFirstNameErrorMessage();

});

test('TC_013: Verify Register Female user omitting Last Name field', async () => {

    await register.verifyFirstNameFieldBeVisible()
    await register.enterFirstName(firstNameF)
    await register.verifyInputFirstNameField(firstNameF)

    await register.verifyLastNameFieldBeVisible()

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailF)
    await register.verifyInputEmailField(emailF)

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(confirmPassword)
    await register.verifyInputConfirmPasswordField(confirmPassword)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //Error messages for Lastname --Pass condition

    await register.verifyEmptyLastNameErrorMessageVisible();
    await register.verifyEmptyLastNameErrorMessage();

});

test('TC_014: Verify Register Female user omitting Email field', async () => {

    await register.verifyFirstNameFieldBeVisible()
    await register.enterFirstName(firstNameF)
    await register.verifyInputFirstNameField(firstNameF)

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()

    await register.verifyPasswordFieldBeVisible()
    await register.enterRegistrationPassword(password)
    await register.verifyInputPasswordField(password)

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(confirmPassword)
    await register.verifyInputConfirmPasswordField(confirmPassword)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //Error messages for Email --Pass condition

    await register.verifyEmptyEmailErrorMessageVisible();
    await register.verifyEmptyEmailErrorMessage();

});

test('TC_015: Verify Register Female user omitting Password field', async () => {

    await register.verifyFirstNameFieldBeVisible()
    await register.enterFirstName(firstNameF)
    await register.verifyInputFirstNameField(firstNameF)

    await register.verifyLastNameFieldBeVisible()
    await register.enterLastName(lastName)
    await register.verifyInputLastNameField(lastName)

    await register.verifyEmailFieldBeVisible()
    await register.enterRegistrationEmail(emailF)
    await register.verifyInputEmailField(emailF)

    await register.verifyPasswordFieldBeVisible()

    await register.verifyConfirmPasswordFieldBeVisible()
    await register.enterRegistrationConfirmPassword(confirmPassword)
    await register.verifyInputConfirmPasswordField(confirmPassword)
    
    await register.verifyRegisterBtnBeVisible()
    await register.verifyRegisterBtnValue()
    await register.clickOnRegisterButton()

    //Error messages for Email --Pass condition

    await register.verifyEmptyPassErrorMessageVisible();
    await register.verifyEmptyPassErrorMessage();

});
})

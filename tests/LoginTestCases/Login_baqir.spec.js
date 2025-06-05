import {test,expect} from '@playwright/test';
import {URL,RegisteredData, SQLinjection, XSSvul, ValidData} from '../../test-data/Assignment09/Registerdata_baqir.js';
import {Data, unregisteredData} from '../../test-data/LoginData/LoginData_baqir.js';
import {LoginPage} from '../../pages/LoginPage/LoginPage_baqir.js';
import {RegisterPage} from '../../pages/Assignment09/RegisterPage_baqir.js';

let loginPage;
let registerPage

test.beforeEach('Navigation to Login Page', async ({page}) => {
    loginPage = new LoginPage(page);
    registerPage = new RegisterPage(page);
    await loginPage.navigateToLoginPage(URL.url, URL.Loginurl, Data.WelcomeMessage);
});
test('TC_LF_01, TC_LF_15 & TC_LF_16: Login with Valid Email and Valid Password, Validate Email Field with allowed special characters & Validate Email field with allowed maximum length of Username and Password.',async({page})=>{
    await loginPage.enterEmail(RegisteredData.email);
    await loginPage.enterPassword(RegisteredData.password);
    await loginPage.LoginButton();
    await loginPage.SuccessMessage(URL.url, RegisteredData.email);
    await page.close();
});
test('TC_LF_02, TC_LF_03 & TC_LF_04: Login with Invalid Email and Valid Password & Login with Valid Email and Invalid Password & Login with Invalid Email and Invalid Password.',async({page})=>{
    await loginPage.enterEmail(unregisteredData.InvalidEmail);
    await loginPage.enterPassword(unregisteredData.InavlidPassword);
    await loginPage.LoginButton();
    await loginPage.ValidationSummaryMessage(unregisteredData.ValidationMessage);
    await page.close();
});
test('TC_LF_05: Login with Empty Email field and Valid Password.',async({page})=>{
    await loginPage.enterEmail('');
    await loginPage.enterPassword(RegisteredData.password);
    await loginPage.LoginButton();
    await loginPage.ValidationSummaryMessage(unregisteredData.ValidationMessage);
    await page.close();
});
test('TC_LF_06: Login with Valid Email Field and Empty Password',async({page})=>{
    await loginPage.enterEmail(RegisteredData.email);
    await loginPage.enterPassword('');
    await loginPage.LoginButton();
    await loginPage.ValidationSummaryMessage(unregisteredData.EmptyPasswordValidation);
    await page.close();
});
test('TC_LF_07: Validate Email and Password fields with Empty Fields.',async({page})=>{
    await loginPage.enterEmail('');
    await loginPage.enterPassword('');
    await loginPage.LoginButton();
    await loginPage.ValidationSummaryMessage(unregisteredData.ValidationMessage);
    await page.close();
});
test('TC_LF_08: Verify Clicking Login button (1)',async({page})=>{
    await loginPage.enterEmail(RegisteredData.email);
    await loginPage.enterPassword(RegisteredData.password);
    await loginPage.loginButton.click();
    await loginPage.SuccessMessage(URL.url, RegisteredData.email);
    await page.close();
});
test('TC_LF_08: Verify Enter Key Submits the Form (2)',async({page})=>{
    await loginPage.enterEmail(RegisteredData.email);
    await loginPage.enterPassword(RegisteredData.password);
    await loginPage.loginButton.press('Enter');
    await loginPage.SuccessMessage(URL.url, RegisteredData.email);
    await page.close();
});
test('TC_LF_09: Verify User is redirected to Dashboard upon successful login.',async({page})=>{
    await loginPage.enterEmail(RegisteredData.email);
    await loginPage.enterPassword(RegisteredData.password);
    await loginPage.loginButton.click();
    await loginPage.SuccessMessage(URL.url, RegisteredData.email);
    await page.close();
});
test('TC_LF_10: Verify the password is masked when entering password.',async({page})=>{
    await loginPage.enterEmail(RegisteredData.email);
    await loginPage.enterPassword(RegisteredData.password);
    await loginPage.PaswordMaskCheck();
    await loginPage.LoginButton();
    await loginPage.SuccessMessage(URL.url, RegisteredData.email);
    await page.close();
});
test('TC_LF_17: Validate Email and Password Fields with SQL Injection',async({page})=>{
    await loginPage.enterEmail(SQLinjection.query);
    await loginPage.enterPassword(SQLinjection.query);
    await loginPage.LoginButton();
    //await loginPage.ValidationSummaryMessage(unregisteredData.ValidationMessage);
    await loginPage.EmailValidationError(unregisteredData.InvalidEmailMessage);
    await page.close();
});
test('TC_LF_18: Validate Email and Password Field with Script Injection (XSS)',async({page})=>{
    await loginPage.enterEmail(XSSvul.XSS);
    await loginPage.enterPassword(XSSvul.XSS);
    await loginPage.LoginButton();
    //await loginPage.ValidationSummaryMessage(unregisteredData.ValidationMessage);
    await loginPage.EmailValidationError(unregisteredData.InvalidEmailMessage);
    await page.close();
});
test('TC_LF_20: Validate Forget Password with unregistered Email.',async({page})=>{
    await loginPage.ForgetPasswordButton();
    await registerPage.Email(ValidData.email);
    await loginPage.ForgetPasswordSuccessMessage(unregisteredData.ForgetPsuccessMessage);
    await page.close();
});
test('TC_LF_19: Validate Remember Me ', async({page})=>{
    await loginPage.enterEmail(RegisteredData.email);
    await loginPage.enterPassword(RegisteredData.password);
    await loginPage.RememberMeCheck();
    await loginPage.LoginButton();
    await loginPage.SuccessMessage(URL.url, RegisteredData.email);
    await page.close();
});
test.only('TC_LF_21: Validate Forget Password with registered Email Field.',async ({page})=>{
    await loginPage.ForgetPasswordButton();
    await await loginPage.enterEmail(RegisteredData.email);;
    await loginPage.ForgetPasswordSuccessMessage(unregisteredData.ForgetPsuccessMessage);
    await page.close();
});
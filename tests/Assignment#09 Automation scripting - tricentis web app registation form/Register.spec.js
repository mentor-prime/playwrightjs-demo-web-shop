import {test,expect} from '@playwright/test';
import { RegisterPage } from '../../pages/Assignment#09 Automation scripting - tricentis web app registation form/RegisterPage.js';
import { Passworderror, EmailError, SummaryError, ValidData, URL, RegisteredData, Emptymadatoryfields, StrongPassword, length, SQLinjection, XSSvul} from '../../test-data/Assignment#09 Automation scripting - tricentis web app registation form/registerdata.js';

let registerPage;

test.beforeEach(async ({page}) => {
    registerPage = new RegisterPage(page);
    await registerPage.OpenRegisterPage(URL.url,URL.registerurl);
});
test('TC_SF_01: Signup with Valid Credentials.', async ({page}) => {
    await registerPage.selectGender(ValidData.Gender);
    await registerPage.FirstName(ValidData.firstname);
    await registerPage.LastName(ValidData.lastname);
    await registerPage.Email(ValidData.email);
    await registerPage.Password(ValidData.password);
    await registerPage.ConfirmPassword(ValidData.confirmpassword);
    await registerPage.Register(URL.urlafterreg, URL.url);
    await page.close();
});
test('TC_SF_02: Signup with already registered Email', async ({page})=>{
    await registerPage.selectGender(RegisteredData.Gender);
    await registerPage.FirstName(RegisteredData.firstname);
    await registerPage.LastName(RegisteredData.lastname);
    await registerPage.Email(RegisteredData.email);
    await registerPage.Password(RegisteredData.password);
    await registerPage.ConfirmPassword(RegisteredData.confirmpassword);
    await registerPage.InvalidRegister(URL.registerurl);
    await registerPage.SummaryError(SummaryError.message);
    await page.close();
});
test('TC_SF_03: Validate with mismatched Password and Confirm Password.', async ({page})=>{
    await registerPage.selectGender(ValidData.Gender);
    await registerPage.FirstName(ValidData.firstname);
    await registerPage.LastName(ValidData.lastname);
    await registerPage.Email(ValidData.email);
    await registerPage.Password(ValidData.password);
    await registerPage.ConfirmPassword(RegisteredData.confirmpassword);
    await registerPage.InvalidRegister(URL.registerurl);
    await registerPage.ErrorField(Passworderror.message,URL.urlafterreg);
    await page.close();
});
test('TC_SF_04: Verify Clicking Signup button and Enter Key Submits the Form.(1)', async ({page})=>{
    await registerPage.selectGender(ValidData.Gender);
    await registerPage.FirstName(ValidData.firstname);
    await registerPage.LastName(ValidData.lastname);
    await registerPage.Email(ValidData.email);
    await registerPage.Password(ValidData.password);
    await registerPage.ConfirmPassword(ValidData.confirmpassword);
    await registerPage.Register(URL.urlafterreg, URL.url);
    await page.close();
});
test('TC_SF_04: Verify Clicking Signup button and Enter Key Submits the Form.(2)', async ({page})=>{
    await registerPage.selectGender(ValidData.Gender);
    await registerPage.FirstName(ValidData.firstname);
    await registerPage.LastName(ValidData.lastname);
    await registerPage.Email(ValidData.email);
    await registerPage.Password(ValidData.password);
    await registerPage.ConfirmPassword(ValidData.confirmpassword);
    await registerPage.register.press('Enter');
    await expect(page).toHaveURL(URL.urlafterreg);
    await registerPage.registercontinue.click();
    await expect(page).toHaveURL(URL.url);
    await page.close();
});
test('TC_SF_05: Verify redirection to Dashboard after Successful Signup.', async ({page})=>{
    await registerPage.selectGender(ValidData.Gender);
    await registerPage.FirstName(ValidData.firstname);
    await registerPage.LastName(ValidData.lastname);
    await registerPage.Email(ValidData.email);
    await registerPage.Password(ValidData.password);
    await registerPage.ConfirmPassword(ValidData.confirmpassword);
    await registerPage.Register(URL.urlafterreg, URL.url);
    await page.close();
});
test('TC_SF_06: Validate by leaving Empty Mandatory fields.', async ({page})=>{
    await registerPage.InvalidRegister(URL.registerurl);
    for (let i = 0; i < 5; i++) {
        await registerPage.ErrorFields(Emptymadatoryfields[i],i);
    }
    await page.close();
})
test('TC_SF_07: Validate Email fIeld by entering Mail that never exists on any platform.', async ({page})=>{
    await registerPage.selectGender(ValidData.Gender);
    await registerPage.FirstName(ValidData.firstname);
    await registerPage.LastName(ValidData.lastname);
    await registerPage.Email(ValidData.email);
    await registerPage.Password(ValidData.password);
    await registerPage.ConfirmPassword(ValidData.confirmpassword);
    await registerPage.InvalidRegister(URL.registerurl);
    await page.close();
});
test('TC_SF_08: Validate Email field by entering random email platform after @', async ({page})=>{
    await registerPage.selectGender(ValidData.Gender);
    await registerPage.FirstName(ValidData.firstname);
    await registerPage.LastName(ValidData.lastname);
    await registerPage.InvalidEmaildomain(ValidData.email);
    await registerPage.Password(ValidData.password);
    await registerPage.ConfirmPassword(ValidData.confirmpassword);
    await registerPage.InvalidRegister(URL.registerurl);
    await page.close();
});
test('TC_SF_09: Verify Signup response time is within acceptable limits.', async ({page})=>{
    await registerPage.selectGender(ValidData.Gender);
    await registerPage.FirstName(ValidData.firstname);
    await registerPage.LastName(ValidData.lastname);
    await registerPage.Email(ValidData.email);
    await registerPage.Password(ValidData.password);
    await registerPage.ConfirmPassword(ValidData.confirmpassword);
    const startTime = Date.now();
    await registerPage.Register(URL.urlafterreg, URL.url);
    const endTime = Date.now();
    const responseTime = (endTime - startTime) / 1000;
    expect(responseTime).toBeLessThanOrEqual(6);
    console.log(`Response time: ${responseTime} seconds`);
    await page.close();
});
test('TC_SF_10: Validate Password and Confirm Password Field is masked when entering a password.', async ({page}) => {
    await registerPage.selectGender(ValidData.Gender);
    await registerPage.FirstName(ValidData.firstname);
    await registerPage.LastName(ValidData.lastname);
    await registerPage.Email(ValidData.email);
    await registerPage.Password(ValidData.password);
    await registerPage.ConfirmPassword(ValidData.confirmpassword);
    await registerPage.PasswordExpectations();
    await registerPage.Register(URL.urlafterreg, URL.url);
    await page.close();
});
test('TC_SF_12: Validate Password and Confirm Password Fields have Strong Password Limitation.', async ({page}) => {
    await registerPage.selectGender(ValidData.Gender);
    await registerPage.FirstName(ValidData.firstname);
    await registerPage.LastName(ValidData.lastname);
    await registerPage.Email(ValidData.email);
    await registerPage.Password(StrongPassword.password);
    await registerPage.ConfirmPassword(StrongPassword.password);
    await registerPage.InvalidRegister(URL.registerurl);
    await registerPage.ErrorField(Emptymadatoryfields[5],URL.urlafterreg);
    await page.close();
});
test('TC_SF_13: Verify Signup Functionality works in different browsers.', async ({page}) => {
    await registerPage.selectGender(ValidData.Gender);
    await registerPage.FirstName(ValidData.firstname);
    await registerPage.LastName(ValidData.lastname);
    await registerPage.Email(ValidData.email);
    await registerPage.Password(ValidData.password);
    await registerPage.ConfirmPassword(ValidData.confirmpassword);
    await registerPage.Register(URL.urlafterreg, URL.url);
    await page.close();
});
test('TC_SF_14: Signup with Empty Form.', async ({page}) => {
    await registerPage.InvalidRegister(URL.registerurl);
    for (let i = 0; i < 5; i++) {
        await registerPage.ErrorFields(Emptymadatoryfields[i],i);
    }
    await page.close();
});
test('TC_SF_15: Signup with maximum Allowed length of Email and Password.',async ({page}) => {
    await registerPage.selectGender(ValidData.Gender);
    await registerPage.FirstName(ValidData.firstname);
    await registerPage.LastName(ValidData.lastname);
    await registerPage.Email(length.email);
    await registerPage.Password(length.password);
    await registerPage.ConfirmPassword(length.password);
    await registerPage.InvalidRegister(URL.registerurl);
    await page.close();
});
test('TC_SF_16: Validate Signup Fields with SQL Injection', async ({page}) => {
    await registerPage.selectGender(SQLinjection.query);
    await registerPage.FirstName(SQLinjection.query);
    await registerPage.LastName(SQLinjection.query);
    await registerPage.Email(SQLinjection.emailquery);
    await registerPage.Password(SQLinjection.query);
    await registerPage.ConfirmPassword(SQLinjection.query);
    await registerPage.InvalidRegister(URL.registerurl);
    await page.close();
});
test('TC_SF_17: Validate Signup Fields with Script Injection (XSS)', async ({page}) => {
    await registerPage.selectGender(XSSvul.XSS);
    await registerPage.FirstName(XSSvul.XSS);
    await registerPage.LastName(XSSvul.XSS);
    await registerPage.Email(XSSvul.XSSemail);
    await registerPage.Password(XSSvul.XSS);
    await registerPage.ConfirmPassword(XSSvul.XSS);
    await registerPage.InvalidRegister(URL.registerurl);
    await page.close();
});
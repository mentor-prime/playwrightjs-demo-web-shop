const {test, expect} = require('@playwright/test');
const {Registration} = require('../Pages/Assignment#09/RegisterPage_salma.js');
const {Login} = require('../Pages/LoginPage_salma.js');
const { url } = require('inspector');
const { ValidData, InvalidEmail, InvalidPassword , EmptyData} = require('../testdata/Logindata_salma.js'); 
const {Logindata} = require('../testdata/Logindata_salma.js');

let login;
let logindata = {url, ValidData, InvalidEmail, InvalidPassword, EmptyData};    

test.beforeEach('navigation to login page', async ({page}) => {
    login = new Login(page);
    await login.navigateToLoginPage();
});

test('TC_001: Valid Login with valid data', async ({page}) => {
   await login.fillEmail(logindata.ValidData.email);
   await login.fillPassword(logindata.ValidData.Password);
   await login.checkRememberMe();

    await login.clickLoginButton();
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');

}   );
test('TC_002: Invalid Login with invalid email including pattern or missing data ', async({page})=>{
    await login.fillEmail(logindata.InvalidEmail.email);
    await login.fillPassword(logindata.ValidData.Password);
    await login.checkRememberMe();
    await login.clickLoginButton();
    if(url.login===page.url()){
        console.log("Test Case 002 is successful");
    }
    else{
       console.log(" Test Case 002:: Login is failed as expected");
    }
});
test('Tc_003:: invalid Login with invalid password', async({page})=>{
    await login.fillEmail(logindata.ValidData.email);
    await login.fillPassword(logindata.InvalidPassword.Password);
    await login.checkRememberMe();
    await login.clickLoginButton();
    if(url.login===page.url()){
        console.log('Test case 003 is successful');  
    }
    else{
        console.log("Test case 003:: Login is failed as expected");
    }
});
test('TC_004: Empty Login with empty data', async({page})=>{
    await login.fillEmail(logindata.EmptyData.email);
    await login.fillPassword(logindata.EmptyData.Password);
    await login.clickLoginButton();
    if(url.login===page.url()){
        console.log("Test case 004 is successful");
    }
    else{
        console.log("Test case 004:: Login is failed as expected");
    }
}); 
test('Tc_005 : Login with valid data and without  remember me ', async ({page}) => {
    await login.fillEmail(logindata.ValidData.email);
    await login.fillPassword(logindata.ValidData.Password);
    await login.clickLoginButton();
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');

});
test('Tc_006 : Login with incomplete data ', async ({page}) => {
    await login.fillEmail(logindata.ValidData.email);
    await login.fillPassword(logindata.EmptyData.Password);
    await login.clickRegisterButton();
    if(url.login===page.url()){
        console.log("Test case 006 is successful");
    }
    else{
        console.log("Test case 006:: Login is failed as expected");
    }

});
test.only('Tc_007 :: Login with invalid email and password', async ({page}) => {
    await login.fillEmail(logindata.InvalidEmail.email);
    await login.fillPassword(logindata.InvalidEmail.Password);
    await login.clickLoginButton();
    if(url.login===page.url()){
        console.log("Test case 007 is successful");
    }
    else{
        console.log("Test case 007:: Login is failed as expected");
    }
});

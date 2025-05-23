const {test, expect} = require('@playwright/test'); 
const {Registration} = require('../../Pages/Assignment#09/RegisterPage_salma.js');
const {ValidData, InvalidData, Url, InvalidFirstName,InvalidLastName,InvalidAlphanumeric,WeekPassword,EmptyData,IncompleteData,LengthField} = require('../../testdata/Assignment#09/Registrationdata_salma.js'); 
const Registrationdata = require('../../testdata/Assignment#09/Registrationdata_salma.js');


let register;
let RegistrationData = { ValidData, InvalidData, InvalidFirstName, InvalidLastName,InvalidAlphanumeric, WeekPassword, EmptyData, IncompleteData, LengthField}; 

test.beforeEach('Test case  01 ',async ({page}) => {
    register = new Registration(page);
    await register.navigateToRegistrationpage();
});

test(' Tc_001 : Valid Registration with valid data', async ({page}) => {
    await register.fillFirstName(ValidData.firstname);
    await register.fillLastName(ValidData.lastname);
    await register.fillEmail(ValidData.email);
    await register.fillPassword(ValidData.password);
    await register.fillConfirmPassword(ValidData.confirmPassword);
    await register.clickRegisterButton();
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/registerresult/1');
    

});

test('TC_002: Invalid Registration with FirtName as numeric values', async ({page}) => {
    await register.fillFirstName(RegistrationData.InvalidFirstName.firstname);
    await register.fillLastName(RegistrationData.ValidData.lastname);
    await register.fillEmail(RegistrationData.ValidData.email);
    await register.fillPassword(RegistrationData.ValidData.password);
    await register.fillConfirmPassword(RegistrationData.ValidData.confirmPassword);
    await register.clickRegisterButton();
    if(Url.register === page.url()){    
        console.log("Test Case 002 is successful");  
    }
    else{
        console.log("Registration is failed as expected");
    }   

});


test('TC_003: Invalid Registration with LastName  as numeric values', async ({page}) => {
    await register.fillFirstName(RegistrationData.InvalidFirstName.firstname);
    await register.fillLastName(RegistrationData.InvalidLastName.lastname);
    await register.fillEmail(RegistrationData.ValidData.email);
    await register.fillPassword(RegistrationData.ValidData.password);
    await register.fillConfirmPassword(RegistrationData.ValidData.confirmPassword);
    await register.clickRegisterButton();
    if(Url.register === page.url()){
        console.log("Test Case 003 is successful");  
    }
    else{
        console.log("Test case 003 failed as expected");
    }   

});

test('TC_004: Invalid Registration with alphanumeric username values', async ({page}) => {
    await register.fillFirstName(RegistrationData.InvalidAlphanumeric.firstname);
    await register.fillLastName(RegistrationData.InvalidAlphanumeric.lastname);
    await register.fillEmail(RegistrationData.ValidData.email);
    await register.fillPassword(RegistrationData.ValidData.password);
    await register.fillConfirmPassword(RegistrationData.ValidData.confirmPassword);
    await register.clickRegisterButton();
    if(Url.register === page.url()){    
        console.log(" test case 004 is successful");  
    }
    else{
        console.log("Registration is failed as expected");
    }   

});

test('TC_005: Invalid Registration with weak password', async ({page}) => {
    await register.fillFirstName(RegistrationData.WeekPassword.firstname);
    await register.fillLastName(RegistrationData.WeekPassword.lastname);
    await register.fillEmail(RegistrationData.ValidData.email);
    await register.fillPassword(RegistrationData.WeekPassword.password);
    await register.fillConfirmPassword(RegistrationData.ValidData.confirmPassword);
    await register.clickRegisterButton();
    if(Url.register === page.url()){
        console.log("Registration Must have to fail, but it is successful");  
    }
    else{
        console.log("Registration is failed as expected");
    }   

});

test("Tc_006:Invalid Registration with empty data ", async({page})=>{
await register.fillFirstName(RegistrationData.EmptyData.firstname); 
await register.fillLastName(RegistrationData.EmptyData.lastname);
await register.fillEmail(RegistrationData.EmptyData.email);
await register.fillPassword(RegistrationData.EmptyData.password);
await register.fillConfirmPassword(RegistrationData.EmptyData.confirmPassword);
await register.clickRegisterButton();
   if(Url.register === page.url()){
        console.log("Registration Must have to fail, but it is successful");  
    }
    else{
        console.log("Registration is failed as expected");
    }   


});

test('Tc_007:Invalid Registration with incomplete data', async ({page}) => {    
    await register.fillFirstName(RegistrationData.IncompleteData.firstname);
    await register.fillLastName(RegistrationData.IncompleteData.lastname);
    await register.fillEmail(RegistrationData.IncompleteData.email);
    await register.fillPassword(RegistrationData.IncompleteData.password);
    await register.fillConfirmPassword(RegistrationData.IncompleteData.confirmPassword);
    await register.clickRegisterButton();

    
});
test('Tc_008:Invalid Registration with invalid email', async ({page}) => {    
    await register.fillFirstName(RegistrationData.ValidData.firstname);
    await register.fillLastName(RegistrationData.ValidData.lastname);
    await register.fillEmail(RegistrationData.InvalidData.email);
    await register.fillPassword(RegistrationData.ValidData.password);
    await register.fillConfirmPassword(RegistrationData.ValidData.confirmPassword);
    await register.clickRegisterButton();
    
}); 
test('Tc_009:Invalid Registration with email which is not existed ', async ({page}) => {    
    await register.fillFirstName(RegistrationData.ValidData.firstname);
    await register.fillLastName(RegistrationData.ValidData.lastname);
    await register.fillEmail(RegistrationData.InvalidData.email);
    await register.fillPassword(RegistrationData.ValidData.password);
    await register.fillConfirmPassword(RegistrationData.ValidData.confirmPassword);
    await register.clickRegisterButton();
    
} );  
 test('Tc_010:Invalid Registration with invalid Email pattern', async ({page}) => {    
    await register.fillFirstName(RegistrationData.ValidData.firstname);
    await register.fillLastName(RegistrationData.ValidData.lastname);
    await register.fillEmail(RegistrationData.InvalidData.email);
    await register.fillPassword(RegistrationData.ValidData.password);
    await register.fillConfirmPassword(RegistrationData.ValidData.confirmPassword);
    await register.clickRegisterButton();
  if(Url.register === page.url()){
        console.log("Registration Must have to fail, but it is successful");  
    }
    else{
        console.log("Registration is failed as expected");
    }  

 });

test('Tc_011:Invalid Registration Limited Lenghth field  ', async ({page}) => {
    await register.fillFirstName(RegistrationData.LengthField.firstname);
    await register.fillLastName(RegistrationData.LengthField.lastname);
    await register.fillEmail(RegistrationData.LengthField.email);
    await register.fillPassword(RegistrationData.LengthField.password);
    await register.fillConfirmPassword(RegistrationData.LengthField.confirmPassword);
    await register.clickRegisterButton();
      if(Url.register === page.url()){  
        console.log("Test case 11 passe");  
    }
    else{
        console.log(" Test Case Failed");
    }  
});

test('Tc_012: BUTTON WORKING ', async ({page}) => {    
  await register.clickRegisterButton();
     if(Url.register === page.url()){  
        console.log("Test case 12 passe");  
    }
    else{
        console.log(" Test Case 12 Failed");
    }  


});
test('Tc_013: Passwaord match ', async ({page}) => {



    await register.fillFirstName(RegistrationData.ValidData.firstname);
    await register.fillLastName(RegistrationData.ValidData.lastname);
    await register.fillEmail(RegistrationData.ValidData.email);
    await register.fillPassword(RegistrationData.ValidData.password);
    await register.fillConfirmPassword(RegistrationData.ValidData.confirmPassword);
    if(Registrationdata.ValidData.password === Registrationdata.ValidData.confirmPassword   ){
        console.log("Password and confirm password are matched");
            await register.clickRegisterButton();
     if(Url.register === page.url()){  
        console.log("Test case 13 passe");  
    }
    else{
        console.log(" Test Case 13 Failed");
    }
    }

});
test('Tc_014 : Flow of the Registration page', async ({page}) => {
    await register.fillFirstName(RegistrationData.ValidData.firstname);
    await register.fillLastName(RegistrationData.ValidData.lastname);
    await register.fillEmail(RegistrationData.ValidData.email);
    await register.fillPassword(RegistrationData.ValidData.password);
    await register.fillConfirmPassword(RegistrationData.ValidData.confirmPassword);
    await register.clickRegisterButton();
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/registerresult/1');
    await register.clickContinueButton();
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');   

});



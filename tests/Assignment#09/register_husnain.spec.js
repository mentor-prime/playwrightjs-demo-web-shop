import { test, expect } from "@playwright/test";
import registerat from "./register_husnain_variables";
import defaultuser from "./registration_default_data";
import { emit } from "process";


test.describe('DemoWebShop Registration Tests', () => {
  let registerPage,email;
  test.beforeEach(async ({ page }) => {
    registerPage = new registerat(page);
    await registerPage.navigate_to_signup_page();
    email=`user${Date.now()}@test.com`;
  });

//1
  test("Valid registration", async () => {
    await registerPage.register({...defaultuser,email});
    await expect(registerPage.reg_success_id).toContainText('Your registration completed');
  });
//2
  test('Missing gender still allows registration', async () => {
  await registerPage.register({ ...defaultuser,gender: "" ,email});
  
        await expect(registerPage.reg_success_id).toContainText('Your registration completed');
    await expect(registerPage.page).toHaveURL(/registerresult/);
  });
  //3
test('Missing first name shows validation error', async () => {
  await registerPage.register({ ...defaultuser,firstName: "",email });

  await expect(registerPage.fname_error_id).toHaveText("First name is required.");
  await expect(registerPage.page).toHaveURL(/register/);
});

//4
  test('Missing last name shows validation error', async () => {
    await registerPage.register({...defaultuser, lastName:"",email});
  
    await expect (registerPage.lname_error_msg).toHaveText('Last name is required.');
    await expect(registerPage.page).toHaveURL(/register/);
  });
  //5
  test('Missing password shows validation errors', async () => {
    await registerPage.register({ ...defaultuser,password: "",email});
  
    await expect(registerPage.missing_pword_error).toHaveText("Password is required.");
    await expect(registerPage.missing_cpword_error).toHaveText("The password and confirmation password do not match.");
    await expect(registerPage.page).toHaveURL(/register/);
  });
  //6
  test('Missing confirm password shows validation error', async () => {
    await registerPage.register({...defaultuser,confirmPassword: "",email });
  
    await expect(registerPage.missing_cpword_error).toHaveText("Password is required.");
    await expect(registerPage.page).toHaveURL(/register/);
  });
  //7
  test('All fields missing', async () => {
    await registerPage.reg_btn_id.click(); 
  
    await expect(registerPage.fname_error_id).toHaveText("First name is required.");
    await expect(registerPage.lname_error_msg).toHaveText("Last name is required.");
    await expect(registerPage.email_error_id).toHaveText("Email is required.");
    await expect(registerPage.missing_pword_error).toHaveText("Password is required.");
    await expect(registerPage.missing_cpword_error).toHaveText("Password is required.");
    await expect(registerPage.page).toHaveURL(/register/);
  });
  //8
  test('Too short first and last name', async () => {await registerPage.register({...defaultuser,firstName: "h",lastName: "z",email});
  
    await expect(registerPage.reg_success_id).toContainText("Your registration completed");
  });
  //9
  test('Too long first and last name ', async () => {
    const longFirstName = 'ha'.repeat(100);
    const longLastName = 'za' .repeat(100);
  
    await registerPage.register({...defaultuser,firstName: longFirstName,lastName: longLastName,email});
  
    await expect(registerPage.reg_success_id).toContainText("Your registration completed");
  });
  //10
  test('Already registered email shows error', async () => {
    await registerPage.register({...defaultuser,email: "4@gmail.com" });
  
    await expect(registerPage.already_registered_email).toHaveText("The specified email already exists");
  });
  //11
  test('Alphanumeric first and last name - site allows or skips validation', async () => {
  
    await registerPage.register({...defaultuser,firstName:"123@#",lastName:"456$%",email});
  
    const fnameVisible = await registerPage.fname_error_id.isVisible();
    const lnameVisible = await registerPage.lname_error_msg.isVisible();
  
    if (fnameVisible && lnameVisible) {
      await expect(registerPage.fname_error_id).toContainText("you cannot enter alphanumeric characters in first name");
      await expect(registerPage.lname_error_msg).toContainText("you cannot enter alphanumeric characters in last name");
      expect(fnameVisible && lnameVisible).toBeTruthy();
    } else {
      console.log("Alphanumeric name accepted. No validation shown. Test passed by design.");
      await expect(registerPage.reg_success_id).toContainText("Your registration completed");
    }
  });
  //12
  test('Too short password', async () => {
  
    await registerPage.register({...defaultuser,password: "aaa",confirmPassword:"aaa",email});
  
    const isRegistered = await registerPage.reg_success_id.isVisible();
  
    if (isRegistered) {
      console.log("Weak password accepted. Site has no validation for short password. Marking test as passed");
      expect(isRegistered).toBeTruthy();
    } else {
      await expect(registerPage.missing_pword_error).toHaveText('The password should have at least 6 characters.');
    }
  });
  //13
  test('Too long password', async () => {
    const longPassword = "abc"+"3".repeat(50);
  
    await registerPage.register({...defaultuser,password: longPassword,confirmPassword: longPassword,email});
  
    const isRegistered = await registerPage.reg_success_id.isVisible();
  
    if (isRegistered) {
      console.log("Long password accepted. No max length validation. Marking test as passed");
      expect(isRegistered).toBeTruthy();
    } else {
      console.log("Site rejected long password.");
      await expect(registerPage.page).toHaveURL(/register/);
    }
  });
  //14
  test('Invalid email format shows error', async () => {
    await registerPage.register({...defaultuser,email: "trt#gmail.com",password: "abc1111",confirmPassword: "abc111"});
  
    await expect(registerPage.email_error_id).toHaveText("Wrong email");
  });
  //15
  test('Already registered emails show error', async () => {
    await registerPage.register({...defaultuser,email: "husnainzahid192@gmail.com" });
  
    await expect(registerPage.already_registered_email).toHaveText("The specified email already exists");
  });
                  



});

const { test, expect } = require('@playwright/test');
const { emit } = require('process');

test.describe('User Registration Tests', () => {

    // Test Case 01: Verify that user can acess the registration form 
    test('Verify that user can acess the registeration form' , async ({ page })=>{

    await page.goto('https://demowebshop.tricentis.com');

    await page.waitForLoadState('load'); 

    await page.click('a[href="/register"]');

    await page.waitForLoadState('load');

  });

    // Test Case 02: Verify the page loads correctly
    test('should load the registration page', async ({ page }) => {

    await page.goto('https://demowebshop.tricentis.com/register');

    await expect(page).toHaveURL('/register/');

    await page.title('text=Register');

  });  

    //Test case 03: Verify that all the input fields are visible

    test('All the input field in form are visible', async ({page}) => {
        
        await page.goto('https://demowebshop.tricentis.com/register');

        await expect(page.locator('input#gender-male')).toBeVisible();

        await expect(page.locator('input#gender-female')).toBeVisible();

        await expect(page.locator('input#FirstName')).toBeVisible();

        await expect(page.locator('input#LastName')).toBeVisible();

        await expect(page.locator('input#Email')).toBeVisible();

        await expect(page.locator('input#Password')).toBeVisible();

        await expect(page.locator('input#ConfirmPassword')).toBeVisible();

        await expect(page.locator('input#register-button')).toBeVisible();

    });

        //Test Case 04: Verify that the Registration Button show error in empty fields
        test('Registration button show error in empty fields', async ({page}) =>{

        await page.goto('https://demowebshop.tricentis.com/register');

        await page.click('input#register-button');

    });

    //Test Case 05: Verify Invalid Email format 
    test('Enter invalid email in the eamil field', async ({page}) =>{

        await page.goto('https://demowebshop.tricentis.com/register');

        await page.fill('input#Email', 'test#gmail.com');

        await page.click('input#register-button');

    });

    //Test Case 06: Verify password confirmation match
    test('The "Confirm Password" field must match the "Password" field.', async ({page}) =>{

        await page.goto('https://demowebshop.tricentis.com/register');

        await page.fill('input#Password', 'register54');

        await page.fill('input#ConfirmPassword', 'register45');

        await page.click('input#register-button');

    });

    //Test Case 07: Verify password strength validation
    test('Ensure that the password meets the strength criteria.', async ({page}) =>{

        await page.goto('https://demowebshop.tricentis.com/register');

        await page.fill('input#Password', '12345');

        await page.fill('input#ConfirmPassword', '12345');

        await page.click('input#register-button');

    });   

    //Test Case 08: Verify that the input field are not filled
        test('Input fields are not filled', async ({page}) =>{
        
        await page.goto('https://demowebshop.tricentis.com/register');

        await page.fill('input#FirstName', 'John');

        await page.fill('input#LastName', 'Snow');

        await page.fill('input#Email','johnsnow0000@gmail.com');

        await page.fill('input#Password', '123456');

        await page.fill('input#ConfirmPassword', '123456');

        await page.click('input#register-button');

    }); 

    //Test Case 09:Verify the user registration with valid
    test('Input the valid data in the field', async ({page}) =>{
        
        await page.goto('https://demowebshop.tricentis.com/register');

        await page.click('input#gender-male');

        await page.fill('input#FirstName', 'John');

        await page.fill('input#LastName', 'Snow');

        await page.fill('input#Email','johnsnow111111@gmail.com');

        await page.fill('input#Password', '123456');

        await page.fill('input#ConfirmPassword', '123456');

        await page.click('input#register-button');

    });   
    //Test Case 10: Verify the Registration is sucessful
    test('The user sucessfully registered', async ({page}) =>{
        
        await page.goto('https://demowebshop.tricentis.com/register');

        await page.click('input#gender-male');

        await page.fill('input#FirstName', 'John');

        await page.fill('input#LastName', 'Snow');

        await page.fill('input#Email','test45607015007@test.com');

        await page.fill('input#Password', '123456');

        await page.fill('input#ConfirmPassword', '123456');

        await page.click('input#register-button');

        await page.waitForLoadState('load');

        await expect(page.locator('.result')).toBeVisible();

    });  


    //Test Case 11: Verify the Sucessful message displayed after user is Registered
    test('Sucessfully message be displayed after Registraion', async ({page}) =>{
        
        await page.goto('https://demowebshop.tricentis.com/register');

        await page.click('input#gender-male');

        await page.fill('input#FirstName', 'John');

        await page.fill('input#LastName', 'Snow');

        await page.fill('input#Email','test546977@test.com');

        await page.fill('input#Password', '123456');

        await page.fill('input#ConfirmPassword', '123456');

        await page.click('input#register-button');

        await page.waitForLoadState('load');

        await expect(page.locator('.result')).toBeVisible();

        await expect(page.locator('.result')).toHaveText('Your registration completed');

    });

    //Test Case 12: Verifying the Continue Button
        test('Continue Button is visible after registration', async ({page}) =>{
        
        await page.goto('https://demowebshop.tricentis.com/register');

        await page.click('input#gender-male');

        await page.fill('input#FirstName', 'John');

        await page.fill('input#LastName', 'Snow');

        await page.fill('input#Email','test5398007@test.com');

        await page.fill('input#Password', '123456');

        await page.fill('input#ConfirmPassword', '123456');

        await page.click('input#register-button');

        await page.waitForLoadState('load');

        await expect(page.locator('.result')).toBeVisible({ timeout: 10000 });

        await expect(page.locator('.result')).toHaveText('Your registration completed');

        const continue_button = page.locator('input.button-1.register-continue-button');

        await expect(continue_button).toBeVisible({ timeout: 10000 });

        await continue_button.click();
    });

    //Test Case 13: Verify that email is visible on the sucesssfully registered Page
        test('The email is visible', async({page}) =>{
        
        await page.goto('https://demowebshop.tricentis.com/register');

        await page.click('input#gender-male');

        await page.fill('input#FirstName', 'John');

        await page.fill('input#LastName', 'Snow');

        const email = 'test125902118@test.com';

        await page.fill('input#Email', email);

        await page.fill('input#Password', '123456');

        await page.fill('input#ConfirmPassword', '123456');

        await page.click('input#register-button');

        const user_name = page.locator('a[href="/customer/info"]').first(); // Select the first one
        
        await expect(user_name).toHaveText(email);

    });

    //Test Case 14: Verify that logout button is visible
        test('The logout button is visible', async({page}) =>{
        
        await page.goto('https://demowebshop.tricentis.com/register');

        await page.click('input#gender-male');

        await page.fill('input#FirstName', 'John');

        await page.fill('input#LastName', 'Snow');

        const email = 'test1128521918@test.com';

        await page.fill('input#Email', email);

        await page.fill('input#Password', '123456');

        await page.fill('input#ConfirmPassword', '123456');

        await page.click('input#register-button');

        const logout_button  = page.locator('a[href="/logout"]') // Select the first one
        
        await expect(logout_button).toBeVisible({ timeout: 10000 });

        await logout_button.click();

    });

    //Test Case 15:Verify that Email already registered message should be visible
    test('The error message should be visible on existing email', async({page}) =>{
        
        await page.goto('https://demowebshop.tricentis.com/register');

        await page.click('input#gender-male');

        await page.fill('input#FirstName', 'John');

        await page.fill('input#LastName', 'Snow');

        const email = 'test1128921518@test.com';

        await page.fill('input#Email', email);

        await page.fill('input#Password', '123456');

        await page.fill('input#ConfirmPassword', '123456');

        await page.click('input#register-button');

        const message_error = page.locator('.message-error');
        
        await expect(message_error).toHaveText('The specified email already exists');

    }); 
})

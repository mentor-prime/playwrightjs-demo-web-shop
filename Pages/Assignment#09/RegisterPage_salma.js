class Registration{
    constructor(page){
         this.page = page;
       //locator
       this.Title = page.locator('.page-title');
         this.FirstName = page.locator('#FirstName');
        this.LastName = page.locator('#LastName');
        this.Email = page.locator('#Email');    
        this.Password = page.locator('#Password');
        this.ConfirmPassword = page.locator('#ConfirmPassword');
        this.RegisterButton = page.locator('#register-button');
        this.RegistrationResult = page.locator('.result');
        this.RegistrationError = page.locator('.validation-summary-errors');
        this.RegistrationErrorMessage = page.locator('.field-validation-error');
        this.ContinueButton = page.locator('input[class="button-1 register-continue-button"]');

    }
   async navigateToRegistrationpage() {
    await this.page.goto('https://demowebshop.tricentis.com/register');
  }
      
    async fillFirstName(FirstName){
        await this.FirstName.fill(FirstName);
    }
    async fillLastName(LastName){
        await this.LastName.fill(LastName);
    }   
    async fillEmail(Email){
        await this.Email.fill(Email);
    }
    async fillPassword(password){
        await this.Password.fill(password);
    }
    async fillConfirmPassword(ConfirmPassword){
        await this.ConfirmPassword.fill(ConfirmPassword);
    }
    async clickRegisterButton(){
        await this.RegisterButton.click();
    }
     async clickContinueButton(){
        await this.ContinueButton.click(); 
    }




    static generateRandomEmail(){
    const randomString = Math.random().toString(36).substring(2, 15);
    return `${randomString}@Email.com`;
    }
    

  static generateInvalidEmail() {
    const invalidEmails = [
        "plainaddress",         
        "missingatsign.com",     
        "@nodomain.com",         
        "user@.com",             
        "user@com",              
        "user@domain.",         
        "user@domain,com",     
        "user@@domain.com",      
        " ",                     
        Math.random().toString(36).substring(2, 10) 
    ];

    
    const randomIndex = Math.floor(Math.random() * invalidEmails.length);
    return invalidEmails[randomIndex];
}

}
module.exports = {Registration};



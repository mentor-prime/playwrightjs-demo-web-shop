class LoginPage{
    constructor(page){
        this.Page = page;
        this.field_email = page.locator('#Email');
        this.field_password = page.locator('#Password');
        this.field_login_button = page.locator('.login-button');
    }
    async NavigateToLoginPage(URL){
        await this.Page.goto(URL);
    }
    async EnterEmail(email){
        await this.field_email.fill(email);
    }
    async EnterPassword(password){
        await this.field_password.fill(password);
    }
    async ClickLoginButton(){
        await this.field_login_button.click();
    }

}


module.exports = { LoginPage };

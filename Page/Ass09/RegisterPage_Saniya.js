class RegisterPage {
    constructor(page) {
        this.Page = page;
        this.field_firstname = page.locator('#FirstName');
        this.field_lastname = page.locator('#LastName');
        this.field_email = page.locator('#Email');
        this.field_password = page.locator('#Password');
        this.field_confirm_password = page.locator('#ConfirmPassword');
        this.field_register_button = page.locator('#register-button');
    }

    async NavigateToRegisterPage(URL) {
        await this.Page.goto(URL);
    }

    async EnterFirstName(firstname) {
        await this.field_firstname.fill(firstname);
    }

    async EnterLastName(lastname) {
        await this.field_lastname.fill(lastname);
    }
    
    async EnterEmail(email) {
        await this.field_email.fill(email);
    }

    async EnterPassword(password) {
        await this.field_password.fill(password);
    }

    async EnterConfirmPassword(password) {
        await this.field_confirm_password.fill(password);
    }

    async ClickRegisterButton() {
        await this.field_register_button.click();
    }
}

module.exports = { RegisterPage };

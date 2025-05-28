import { expect } from '@playwright/test';

class registerat {
  constructor(page) {
    this.page = page;

    this.url = "https://demowebshop.tricentis.com/register";
    this.gender_id = page.locator("#gender-male");
    this.radioButtonGenderFemale = page.locator("#gender-female");
    this.firstname_id = page.locator("#FirstName");
    this.lastname_id = page.locator("#LastName");
    this.email_id = page.locator("#Email");
    this.password_id = page.locator("#Password");
    this.cpassword_id = page.locator("#ConfirmPassword");
    this.reg_btn_id = page.locator("#register-button");
    this.reg_success_id = page.locator(".result");
    this.fname_error_id = page.locator("span[for='FirstName']");
    this.lname_error_msg = page.locator("span[for='LastName']");
    this.missing_pword_error = page.locator("span[for='Password']");
    this.missing_cpword_error = page.locator("span[for='ConfirmPassword']");
    this.email_error_id = page.locator("span[for='Email']");
    this.already_registered_email = page.locator("div.validation-summary-errors ul li");
  }

  async navigate_to_signup_page() {
    await this.page.goto(this.url);
    await expect(this.page).toHaveTitle("Demo Web Shop. Register");
    await expect(this.page).toHaveURL(/register/);
    
  }

async register(user = {}) {
  if (user.gender === "male") {
    await this.gender_id.check();
  } else if (user.gender === "female") {
    await this.radioButtonGenderFemale.check();
  }

  if (user.firstName) await this.firstname_id.fill(user.firstName);
  if (user.lastName) await this.lastname_id.fill(user.lastName);
  if (user.email) await this.email_id.fill(user.email);
  if (user.password) await this.password_id.fill(user.password);
  if (user.confirmPassword) await this.cpassword_id.fill(user.confirmPassword);

  await this.reg_btn_id.click();
}

}

export default registerat;



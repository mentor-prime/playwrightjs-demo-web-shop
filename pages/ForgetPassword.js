const { expect } = require('@playwright/test');

class ForgetPAssword{

    constructor(page){
        this.page = page;
        this.forgetpasswordLink = page.locator('a[href="/passwordrecovery"]');
        this.recoverButton = page.locator('.button-1.password-recovery-button');
        this.errorMessage = page.locator('.field-validation-error');
    }

    async navigate(){

        await this.page.goto('https://demowebshop.tricentis.com/login')
    }

    async forgetpasswordClicked(){

        await this.forgetpasswordLink.click()

    }

  async assertRecoveringButtonVisible() {
    await expect(this.recoverButton).toBeVisible();
    await this.recoverButton.click();
    await expect(this.errorMessage).toBeVisible();
  }
/*
  async assertErrorMessage(){
    await this.recoverButton.click();
  }*/
}

module.exports = {ForgetPAssword};
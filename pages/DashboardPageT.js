import {expect} from "@playwright/test";

class DashboardPageT {

    constructor (page) {
        this.page = page;
        this.link_login = page.locator("[href='/login']");
    }

  async accessApplication() {
        await this.page.goto("https://demowebshop.tricentis.com/");
        await this.page.waitForLoadState();
  }

  async verifyLoginLinkShouldBeVisible() {
        await expect(this.link_login).toBeVisible();
  }

  async accessLoginPage() {
        await this.link_login.click();
  }
}

module.exports = {DashboardPageT};


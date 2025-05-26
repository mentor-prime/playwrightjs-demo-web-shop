// BasePage.js
import { expect } from '@playwright/test';

export class BasePage {
  constructor(page) {
    this.page = page;
    this.footer = page.locator(".footer");
  }

  async verifyFooter() {
    await expect(this.footer).toBeVisible();
    await expect(this.footer).toContainText('Information');
    await expect(this.footer).toContainText('Customer service');
    await expect(this.footer).toContainText('My account');
    await expect(this.footer).toContainText('Follow us');
  }
}

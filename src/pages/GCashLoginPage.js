const { expect } = require('@playwright/test');
const loc = require('./locators/gcash-login.locators');
const TD = require('../data/gcash-test-data');

class GCashLoginPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(TD.urls.gcashApp, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }

  async login(mobile, password) {
    try {
      await loc.mobileNumberInput(this.page).fill(mobile);
      await loc.passwordInput(this.page).fill(password);
      await loc.loginButton(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Login failed: ${error.message}`);
    }
  }

  async loginWithEmail(email, password) {
    try {
      await loc.emailInput(this.page).fill(email);
      await loc.passwordInput(this.page).fill(password);
      await loc.loginButton(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Email login failed: ${error.message}`);
    }
  }

  async enterMobileNumber(mobile) {
    await loc.mobileNumberInput(this.page).fill(mobile);
  }

  async enterPassword(password) {
    await loc.passwordInput(this.page).fill(password);
  }

  async enterEmail(email) {
    await loc.emailInput(this.page).fill(email);
  }

  async clickLogin() {
    await loc.loginButton(this.page).click();
  }

  async getErrorMessage() {
    try {
      await loc.errorMessage(this.page).waitFor({ state: 'visible', timeout: 5000 });
      return await loc.errorMessage(this.page).textContent();
    } catch (error) {
      return null;
    }
  }

  async isLoginScreenVisible() {
    return await loc.loginScreen(this.page).isVisible();
  }
}

module.exports = GCashLoginPage;
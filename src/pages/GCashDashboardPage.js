const { expect } = require('@playwright/test');
const loc = require('./locators/gcash-dashboard.locators');
const TD = require('../data/gcash-test-data');

class GCashDashboardPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToProfile() {
    try {
      await loc.profileTab(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Failed to navigate to Profile: ${error.message}`);
    }
  }

  async navigateToHome() {
    try {
      await loc.homeTab(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Failed to navigate to Home: ${error.message}`);
    }
  }

  async selectSendMoney() {
    try {
      await loc.sendMoneyOption(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Failed to select Send Money: ${error.message}`);
    }
  }

  async isDashboardVisible() {
    return await loc.dashboardContent(this.page).isVisible();
  }

  async getUserInfo() {
    try {
      return await loc.userInfo(this.page).textContent();
    } catch (error) {
      return null;
    }
  }

  async getBalance() {
    try {
      const balanceText = await loc.balance(this.page).textContent();
      return balanceText;
    } catch (error) {
      return null;
    }
  }
}

module.exports = GCashDashboardPage;
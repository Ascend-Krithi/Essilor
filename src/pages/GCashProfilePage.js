const { expect } = require('@playwright/test');
const loc = require('./locators/gcash-profile.locators');
const TD = require('../data/gcash-test-data');

class GCashProfilePage {
  constructor(page) {
    this.page = page;
  }

  async selectGenerateQRCode() {
    try {
      await loc.generateQROption(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Failed to select Generate QR Code: ${error.message}`);
    }
  }

  async enterAmount(amount) {
    try {
      await loc.amountInput(this.page).fill(amount);
      return true;
    } catch (error) {
      throw new Error(`Failed to enter amount: ${error.message}`);
    }
  }

  async clickGenerateQR() {
    try {
      await loc.generateQRButton(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Failed to generate QR code: ${error.message}`);
    }
  }

  async generateQRWithoutAmount() {
    try {
      await loc.generateQRButton(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Failed to generate QR without amount: ${error.message}`);
    }
  }

  async isQRCodeDisplayed() {
    try {
      await loc.qrCodeDisplay(this.page).waitFor({ state: 'visible', timeout: 10000 });
      return await loc.qrCodeDisplay(this.page).isVisible();
    } catch (error) {
      return false;
    }
  }

  async getDisplayedAmount() {
    try {
      return await loc.qrCodeAmount(this.page).textContent();
    } catch (error) {
      return null;
    }
  }

  async isProfileOptionsVisible() {
    return await loc.profileOptions(this.page).isVisible();
  }
}

module.exports = GCashProfilePage;
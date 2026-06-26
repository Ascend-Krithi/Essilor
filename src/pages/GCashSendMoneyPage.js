const { expect } = require('@playwright/test');
const loc = require('./locators/gcash-send-money.locators');
const TD = require('../data/gcash-test-data');

class GCashSendMoneyPage {
  constructor(page) {
    this.page = page;
  }

  async clickScanQR() {
    try {
      await loc.scanQRButton(this.page).click();
      await this.page.waitForTimeout(2000);
      return true;
    } catch (error) {
      throw new Error(`Failed to click Scan QR: ${error.message}`);
    }
  }

  async scanQRCode() {
    try {
      await this.clickScanQR();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Failed to scan QR code: ${error.message}`);
    }
  }

  async getRecipientMobile() {
    try {
      return await loc.recipientMobileField(this.page).inputValue();
    } catch (error) {
      return null;
    }
  }

  async getAmount() {
    try {
      return await loc.amountField(this.page).inputValue();
    } catch (error) {
      return null;
    }
  }

  async enterRecipientMobile(mobile) {
    try {
      await loc.recipientMobileField(this.page).fill(mobile);
      return true;
    } catch (error) {
      throw new Error(`Failed to enter recipient mobile: ${error.message}`);
    }
  }

  async clickConfirm() {
    try {
      await loc.confirmButton(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Failed to confirm transaction: ${error.message}`);
    }
  }

  async getErrorMessage() {
    try {
      await loc.errorMessage(this.page).waitFor({ state: 'visible', timeout: 5000 });
      return await loc.errorMessage(this.page).textContent();
    } catch (error) {
      return null;
    }
  }

  async isRequestNewQRVisible() {
    try {
      return await loc.requestNewQRButton(this.page).isVisible();
    } catch (error) {
      return false;
    }
  }

  async clickRequestNewQR() {
    try {
      await loc.requestNewQRButton(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Failed to request new QR: ${error.message}`);
    }
  }

  async isManualEntryVisible() {
    try {
      return await loc.manualEntryButton(this.page).isVisible();
    } catch (error) {
      return false;
    }
  }

  async clickManualEntry() {
    try {
      await loc.manualEntryButton(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Failed to click manual entry: ${error.message}`);
    }
  }

  async areAmountAdjustmentOptionsVisible() {
    try {
      return await loc.amountAdjustmentOptions(this.page).isVisible();
    } catch (error) {
      return false;
    }
  }

  async isTransactionSuccessful() {
    try {
      await loc.transactionSuccess(this.page).waitFor({ state: 'visible', timeout: 10000 });
      return await loc.transactionSuccess(this.page).isVisible();
    } catch (error) {
      return false;
    }
  }

  async getTransactionReference() {
    try {
      return await loc.transactionReference(this.page).textContent();
    } catch (error) {
      return null;
    }
  }

  async clickContinue() {
    try {
      await loc.continueButton(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      return true;
    } catch (error) {
      throw new Error(`Failed to click continue: ${error.message}`);
    }
  }
}

module.exports = GCashSendMoneyPage;
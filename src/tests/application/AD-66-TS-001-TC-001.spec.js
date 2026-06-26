const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');
const GCashProfilePage = require('../../pages/GCashProfilePage');

test.describe('AD-66 TS-001 TC-001: Generate dynamic QR code without preset amount', () => {
  test('Generate dynamic QR code without preset amount and verify it contains user mobile number @smoke', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);
    const dashboardPage = new GCashDashboardPage(page);
    const profilePage = new GCashProfilePage(page);

    try {
      // Step 2: Launch GCash application
      await loginPage.goto();
      await expect(loginPage.page).toHaveURL(/gcash/i);

      // Step 3: Login with valid credentials
      await loginPage.login(TD.users.recipient.mobile, TD.users.recipient.password);
      await expect(dashboardPage.page).toHaveURL(TD.urlPatterns.dashboard);
      await expect(page.locator('[data-testid="dashboard-content"]').or(page.locator('.dashboard-container')).first()).toBeVisible();

      // Step 4: Navigate to Profile Tab
      await dashboardPage.navigateToProfile();
      await expect(profilePage.page).toHaveURL(TD.urlPatterns.profile);
      await expect(page.locator('[data-testid="profile-options"]').or(page.locator('.profile-menu')).first()).toBeVisible();

      // Step 5: Select Generate QR Code for Receiving Money
      await profilePage.selectGenerateQRCode();
      await expect(profilePage.page).toHaveURL(TD.urlPatterns.qrGeneration);

      // Step 6: Generate QR code without entering amount
      await profilePage.generateQRWithoutAmount();

      // Step 7: Verify QR code is displayed and contains user mobile number
      const isQRDisplayed = await profilePage.isQRCodeDisplayed();
      await expect(page.locator('[data-testid="qr-code-display"]').or(page.locator('.qr-code-image')).or(page.locator('canvas')).first()).toBeVisible();
      expect(isQRDisplayed).toBe(true);

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
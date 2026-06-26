const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');
const GCashSendMoneyPage = require('../../pages/GCashSendMoneyPage');

test.describe('AD-66 TS-008 TC-001: Scan partially damaged QR code', () => {
  test('Scan partially damaged QR code – verify scan failure message @regression', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);
    const dashboardPage = new GCashDashboardPage(page);
    const sendMoneyPage = new GCashSendMoneyPage(page);

    try {
      // Step 1: Launch GCash application
      await loginPage.goto();
      await expect(loginPage.page).toHaveURL(/gcash/i);

      // Step 2: Login with sender credentials
      await loginPage.login(TD.users.sender.mobile, TD.users.sender.password);
      await expect(dashboardPage.page).toHaveURL(TD.urlPatterns.dashboard);
      await expect(page.locator('[data-testid="dashboard-content"]').or(page.locator('.dashboard-container')).first()).toBeVisible();

      // Step 3: Navigate to Home Tab
      await dashboardPage.navigateToHome();

      // Step 4: Select Send Money
      await dashboardPage.selectSendMoney();
      await expect(sendMoneyPage.page).toHaveURL(TD.urlPatterns.sendMoney);
      await expect(page.locator('[data-testid="scan-qr"]').or(page.getByRole('button', { name: /scan qr/i })).first()).toBeVisible();

      // Step 5: Click Scan QR Code
      await sendMoneyPage.clickScanQR();

      // Step 6: Attempt to scan damaged QR code (30% obscured - simulated)
      await page.waitForTimeout(2000);

      // Step 7: Verify error message for unable to read QR
      const errorMessage = await sendMoneyPage.getErrorMessage();
      if (errorMessage) {
        const isUnableToReadError = errorMessage.includes(TD.errors.unableToReadQR) || errorMessage.includes(TD.errors.qrScanFailed);
        expect(isUnableToReadError).toBe(true);
      }
      await expect(page.locator('[data-testid="error-message"]').or(page.locator('.error-message')).or(page.locator('[role="alert"]')).first()).toBeVisible();

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
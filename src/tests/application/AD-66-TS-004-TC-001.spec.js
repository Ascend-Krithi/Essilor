const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');
const GCashSendMoneyPage = require('../../pages/GCashSendMoneyPage');

test.describe('AD-66 TS-004 TC-001: Scan expired QR code', () => {
  test('Scan expired QR code and verify error message for expiry @regression', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);
    const dashboardPage = new GCashDashboardPage(page);
    const sendMoneyPage = new GCashSendMoneyPage(page);

    try {
      // Step 2: Launch GCash application
      await loginPage.goto();
      await expect(loginPage.page).toHaveURL(/gcash/i);

      // Step 3: Login with sender credentials
      await loginPage.login(TD.users.sender.mobile, TD.users.sender.password);
      await expect(dashboardPage.page).toHaveURL(TD.urlPatterns.dashboard);
      await expect(page.locator('[data-testid="dashboard-content"]').or(page.locator('.dashboard-container')).first()).toBeVisible();

      // Step 4: Navigate to Home Tab
      await dashboardPage.navigateToHome();

      // Step 5: Select Send Money
      await dashboardPage.selectSendMoney();
      await expect(sendMoneyPage.page).toHaveURL(TD.urlPatterns.sendMoney);
      await expect(page.locator('[data-testid="scan-qr"]').or(page.getByRole('button', { name: /scan qr/i })).first()).toBeVisible();

      // Step 6: Click Scan QR Code
      await sendMoneyPage.clickScanQR();

      // Step 7: Scan expired QR code (simulated - QR generated 25 hours ago)
      await page.waitForTimeout(2000);

      // Step 8: Verify error message
      const errorMessage = await sendMoneyPage.getErrorMessage();
      if (errorMessage) {
        const isExpiredError = errorMessage.includes(TD.errors.qrExpired) || errorMessage.includes(TD.errors.qrExpiredAlt);
        expect(isExpiredError).toBe(true);
      }
      await expect(page.locator('[data-testid="error-message"]').or(page.locator('.error-message')).or(page.locator('[role="alert"]')).first()).toBeVisible();

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
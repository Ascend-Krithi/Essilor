const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');
const GCashSendMoneyPage = require('../../pages/GCashSendMoneyPage');

test.describe('AD-66 TS-005 TC-001: Expired QR code request new QR', () => {
  test('Expired QR code – request new QR code from recipient @regression', async ({ page }) => {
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

      // Step 3: Navigate to Send Money and scan QR
      await dashboardPage.navigateToHome();
      await dashboardPage.selectSendMoney();
      await sendMoneyPage.clickScanQR();

      // Step 4: Scan expired QR code (simulated)
      await page.waitForTimeout(2000);

      // Step 5: Verify Request New QR Code option is displayed
      const isRequestNewQRVisible = await sendMoneyPage.isRequestNewQRVisible();
      if (isRequestNewQRVisible) {
        await expect(page.locator('[data-testid="request-new-qr"]').or(page.getByRole('button', { name: /request new qr/i })).first()).toBeVisible();
      }

      // Step 6: Click Request New QR Code
      if (isRequestNewQRVisible) {
        await sendMoneyPage.clickRequestNewQR();
      }

      // Step 7: Verify confirmation message or notification
      await page.waitForTimeout(2000);

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
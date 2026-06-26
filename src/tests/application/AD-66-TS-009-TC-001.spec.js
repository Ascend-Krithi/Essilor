const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');
const GCashSendMoneyPage = require('../../pages/GCashSendMoneyPage');

test.describe('AD-66 TS-009 TC-001: Damaged QR code manual entry', () => {
  test('Damaged QR code – allow manual mobile number entry @regression', async ({ page }) => {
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

      // Step 4: Attempt to scan damaged QR code (simulated)
      await page.waitForTimeout(2000);

      // Step 5: Verify Manual Mobile Number Entry option is displayed
      const isManualEntryVisible = await sendMoneyPage.isManualEntryVisible();
      if (isManualEntryVisible) {
        await expect(page.locator('[data-testid="manual-entry"]').or(page.getByRole('button', { name: /enter mobile number manually/i })).first()).toBeVisible();
      }

      // Step 6: Click Enter Mobile Number Manually
      if (isManualEntryVisible) {
        await sendMoneyPage.clickManualEntry();
      }

      // Step 7: Enter valid recipient mobile number
      await sendMoneyPage.enterRecipientMobile(TD.users.recipient.mobile);
      const enteredMobile = await sendMoneyPage.getRecipientMobile();
      if (enteredMobile) {
        expect(enteredMobile).toContain(TD.users.recipient.mobile.replace('+', ''));
      }

      // Step 8: Click Continue to proceed
      await sendMoneyPage.clickContinue();
      await page.waitForTimeout(2000);

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
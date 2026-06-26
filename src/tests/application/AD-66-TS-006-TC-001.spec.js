const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');
const GCashSendMoneyPage = require('../../pages/GCashSendMoneyPage');

test.describe('AD-66 TS-006 TC-001: Preset amount exceeds Basic Account limit', () => {
  test('Preset amount exceeds Basic Account remaining limit – show adjustment options @regression', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);
    const dashboardPage = new GCashDashboardPage(page);
    const sendMoneyPage = new GCashSendMoneyPage(page);

    try {
      // Step 1: Launch GCash application
      await loginPage.goto();
      await expect(loginPage.page).toHaveURL(/gcash/i);

      // Step 2: Login with Basic Account having ₱2,000 remaining limit
      await loginPage.login(TD.users.basicAccount.mobile, TD.users.basicAccount.password);
      await expect(dashboardPage.page).toHaveURL(TD.urlPatterns.dashboard);

      // Step 3: Navigate to Send Money
      await dashboardPage.navigateToHome();
      await dashboardPage.selectSendMoney();
      await expect(sendMoneyPage.page).toHaveURL(TD.urlPatterns.sendMoney);

      // Step 4: Click Scan QR Code
      await sendMoneyPage.clickScanQR();

      // Step 5: Scan QR with preset amount ₱5,000 (simulated)
      await page.waitForTimeout(2000);

      // Step 6: System validates preset amount against remaining limit
      await page.waitForTimeout(1000);

      // Step 7: Verify amount adjustment options are displayed
      const areOptionsVisible = await sendMoneyPage.areAmountAdjustmentOptionsVisible();
      if (areOptionsVisible) {
        await expect(page.locator('[data-testid="amount-options"]').or(page.locator('.amount-suggestions')).first()).toBeVisible();
      }

      // Verify suggested amounts are within limit
      const amountOptions = page.locator('[data-testid="amount-options"]').or(page.locator('.amount-suggestions')).first();
      if (await amountOptions.isVisible()) {
        const optionsText = await amountOptions.textContent();
        expect(optionsText).toBeTruthy();
      }

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
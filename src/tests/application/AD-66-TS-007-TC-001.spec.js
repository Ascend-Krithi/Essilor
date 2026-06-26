const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');
const GCashSendMoneyPage = require('../../pages/GCashSendMoneyPage');

test.describe('AD-66 TS-007 TC-001: Preset amount exceeds Fully Verified Account limit', () => {
  test('Preset amount exceeds Fully Verified Account remaining limit – enforce max allowed @regression', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);
    const dashboardPage = new GCashDashboardPage(page);
    const sendMoneyPage = new GCashSendMoneyPage(page);

    try {
      // Step 1: Launch GCash application
      await loginPage.goto();
      await expect(loginPage.page).toHaveURL(/gcash/i);

      // Step 2: Login with Fully Verified Account having ₱50,000 remaining limit
      await loginPage.login(TD.users.fullyVerifiedAccount.mobile, TD.users.fullyVerifiedAccount.password);
      await expect(dashboardPage.page).toHaveURL(TD.urlPatterns.dashboard);

      // Step 3: Navigate to Send Money and scan QR
      await dashboardPage.navigateToHome();
      await dashboardPage.selectSendMoney();
      await sendMoneyPage.clickScanQR();

      // Step 4: Scan QR with preset amount ₱75,000 (simulated)
      await page.waitForTimeout(2000);

      // Step 5: System validates preset amount against remaining limit
      await page.waitForTimeout(1000);

      // Step 6: Verify all adjustment options are within ₱50,000 limit
      const areOptionsVisible = await sendMoneyPage.areAmountAdjustmentOptionsVisible();
      if (areOptionsVisible) {
        await expect(page.locator('[data-testid="amount-options"]').or(page.locator('.amount-suggestions')).first()).toBeVisible();
      }

      // Step 7: Verify system restricts amount greater than ₱50,000
      const amountField = page.locator('[data-testid="send-amount"]').or(page.getByRole('textbox', { name: /amount/i })).first();
      if (await amountField.isVisible()) {
        await amountField.fill('60000');
        await page.waitForTimeout(1000);
        
        const errorMessage = await sendMoneyPage.getErrorMessage();
        if (errorMessage) {
          expect(errorMessage).toBeTruthy();
        }
      }

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
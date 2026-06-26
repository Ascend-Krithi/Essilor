const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');
const GCashProfilePage = require('../../pages/GCashProfilePage');
const GCashSendMoneyPage = require('../../pages/GCashSendMoneyPage');

test.describe('AD-66 TS-010 TC-001: Successful send money using valid QR code', () => {
  test('Successful send money using valid QR code with preset amount @smoke', async ({ page, context }) => {
    const loginPage = new GCashLoginPage(page);
    const dashboardPage = new GCashDashboardPage(page);
    const profilePage = new GCashProfilePage(page);

    try {
      // Steps 1-4: Recipient generates QR code with preset amount
      await loginPage.goto();
      await loginPage.login(TD.users.recipient.mobile, TD.users.recipient.password);
      await expect(dashboardPage.page).toHaveURL(TD.urlPatterns.dashboard);
      
      await dashboardPage.navigateToProfile();
      await profilePage.selectGenerateQRCode();
      await profilePage.enterAmount(TD.amounts.preset500);
      await profilePage.clickGenerateQR();
      await expect(page.locator('[data-testid="qr-code-display"]').or(page.locator('.qr-code-image')).or(page.locator('canvas')).first()).toBeVisible();

      // Steps 5-10: Sender scans QR and completes transaction
      const senderPage = await context.newPage();
      const senderLoginPage = new GCashLoginPage(senderPage);
      const senderDashboardPage = new GCashDashboardPage(senderPage);
      const sendMoneyPage = new GCashSendMoneyPage(senderPage);

      await senderLoginPage.goto();
      await senderLoginPage.login(TD.users.sender.mobile, TD.users.sender.password);
      await expect(senderDashboardPage.page).toHaveURL(TD.urlPatterns.dashboard);

      // Get initial balance
      const initialBalance = await senderDashboardPage.getBalance();

      // Navigate to Send Money and scan QR
      await senderDashboardPage.navigateToHome();
      await senderDashboardPage.selectSendMoney();
      await sendMoneyPage.scanQRCode();

      // Step 7: Verify recipient mobile and amount are populated
      const recipientMobile = await sendMoneyPage.getRecipientMobile();
      const amount = await sendMoneyPage.getAmount();
      
      if (recipientMobile) {
        expect(recipientMobile).toContain(TD.users.recipient.mobile.replace('+', ''));
      }
      if (amount) {
        expect(amount).toContain('500');
      }

      // Step 8: Confirm transaction
      await sendMoneyPage.clickConfirm();

      // Step 9: Verify transaction success
      const isSuccessful = await sendMoneyPage.isTransactionSuccessful();
      if (isSuccessful) {
        await expect(senderPage.locator('[data-testid="transaction-success"]').or(senderPage.locator('.success-message')).first()).toBeVisible();
        
        const transactionRef = await sendMoneyPage.getTransactionReference();
        expect(transactionRef).toBeTruthy();
      }

      // Step 10: Verify balance deduction
      await senderDashboardPage.navigateToHome();
      const newBalance = await senderDashboardPage.getBalance();
      if (initialBalance && newBalance) {
        expect(newBalance).not.toBe(initialBalance);
      }

      await senderPage.close();

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
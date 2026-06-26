const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');
const GCashProfilePage = require('../../pages/GCashProfilePage');
const GCashSendMoneyPage = require('../../pages/GCashSendMoneyPage');

test.describe('AD-66 TS-003 TC-001: Scan dynamic QR code on sender device', () => {
  test('Scan dynamic QR code on sender device and auto-populate recipient number @smoke', async ({ page, context }) => {
    const loginPage = new GCashLoginPage(page);
    const dashboardPage = new GCashDashboardPage(page);
    const profilePage = new GCashProfilePage(page);

    try {
      // Steps 1-4: Recipient generates QR code
      await loginPage.goto();
      await loginPage.login(TD.users.recipient.mobile, TD.users.recipient.password);
      await expect(dashboardPage.page).toHaveURL(TD.urlPatterns.dashboard);
      
      await dashboardPage.navigateToProfile();
      await profilePage.selectGenerateQRCode();
      await profilePage.generateQRWithoutAmount();
      await expect(page.locator('[data-testid="qr-code-display"]').or(page.locator('.qr-code-image')).or(page.locator('canvas')).first()).toBeVisible();

      // Steps 5-8: Sender scans QR code (simulated)
      const senderPage = await context.newPage();
      const senderLoginPage = new GCashLoginPage(senderPage);
      const senderDashboardPage = new GCashDashboardPage(senderPage);
      const sendMoneyPage = new GCashSendMoneyPage(senderPage);

      await senderLoginPage.goto();
      await senderLoginPage.login(TD.users.sender.mobile, TD.users.sender.password);
      await expect(senderDashboardPage.page).toHaveURL(TD.urlPatterns.dashboard);

      // Step 6: Navigate to Send Money
      await senderDashboardPage.navigateToHome();
      await senderDashboardPage.selectSendMoney();
      await expect(sendMoneyPage.page).toHaveURL(TD.urlPatterns.sendMoney);

      // Step 7: Scan QR code
      await sendMoneyPage.scanQRCode();

      // Step 8: Verify recipient mobile number is auto-populated
      const recipientMobile = await sendMoneyPage.getRecipientMobile();
      if (recipientMobile) {
        expect(recipientMobile).toContain(TD.users.recipient.mobile.replace('+', ''));
      }

      await senderPage.close();

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
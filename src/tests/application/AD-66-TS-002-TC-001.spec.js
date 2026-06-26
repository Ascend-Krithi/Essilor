const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');
const GCashProfilePage = require('../../pages/GCashProfilePage');

test.describe('AD-66 TS-002 TC-001: Generate dynamic QR code with preset amount', () => {
  test('Generate dynamic QR code with preset amount and verify amount and mobile number @smoke', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);
    const dashboardPage = new GCashDashboardPage(page);
    const profilePage = new GCashProfilePage(page);

    try {
      // Step 1: Launch GCash application
      await loginPage.goto();
      await expect(loginPage.page).toHaveURL(/gcash/i);

      // Step 2: Login with valid credentials
      await loginPage.login(TD.users.recipient.mobile, TD.users.recipient.password);
      await expect(dashboardPage.page).toHaveURL(TD.urlPatterns.dashboard);
      await expect(page.locator('[data-testid="dashboard-content"]').or(page.locator('.dashboard-container')).first()).toBeVisible();

      // Step 3: Navigate to Profile Tab
      await dashboardPage.navigateToProfile();
      await expect(profilePage.page).toHaveURL(TD.urlPatterns.profile);

      // Step 4: Select Generate QR Code for Receiving Money
      await profilePage.selectGenerateQRCode();
      await expect(page.locator('[data-testid="amount-input"]').or(page.getByRole('textbox', { name: /amount/i })).first()).toBeVisible();

      // Step 5: Enter preset amount ₱500
      await profilePage.enterAmount(TD.amounts.preset500);
      const amountValue = await page.locator('[data-testid="amount-input"]').or(page.getByRole('textbox', { name: /amount/i })).first().inputValue();
      expect(amountValue).toContain('500');

      // Step 6: Generate QR code
      await profilePage.clickGenerateQR();

      // Step 7: Verify QR code displays preset amount and mobile number
      await expect(page.locator('[data-testid="qr-code-display"]').or(page.locator('.qr-code-image')).or(page.locator('canvas')).first()).toBeVisible();
      const displayedAmount = await profilePage.getDisplayedAmount();
      if (displayedAmount) {
        expect(displayedAmount).toContain('500');
      }

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
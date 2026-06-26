const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');

test.describe('AD-6 TS-001 TC-001: Valid login verify dashboard load', () => {
  test('Valid login – verify dashboard load @smoke', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);
    const dashboardPage = new GCashDashboardPage(page);

    try {
      // Step 1: Launch application
      await loginPage.goto();
      await expect(page).toHaveURL(/app.example.com/i);

      // Step 2: Navigate to Login Page
      await expect(page.locator('[data-testid="email-input"]').or(page.getByRole('textbox', { name: /email/i })).first()).toBeVisible();
      await expect(page.locator('[data-testid="password-input"]').or(page.getByRole('textbox', { name: /password/i })).first()).toBeVisible();

      // Step 3: Enter valid email
      await loginPage.enterEmail(TD.users.validUser.email);
      const emailValue = await page.locator('[data-testid="email-input"]').or(page.getByRole('textbox', { name: /email/i })).first().inputValue();
      expect(emailValue).toBe(TD.users.validUser.email);

      // Step 4: Enter valid password
      await loginPage.enterPassword(TD.users.validUser.password);

      // Step 5: Click Login button
      await loginPage.clickLogin();
      await page.waitForLoadState('networkidle', { timeout: 30000 });

      // Step 6: Verify dashboard loads with user-specific content
      await expect(page).toHaveURL(TD.urlPatterns.dashboard);
      await expect(page.locator('[data-testid="dashboard-content"]').or(page.locator('.dashboard-container')).first()).toBeVisible();
      
      const isDashboardVisible = await dashboardPage.isDashboardVisible();
      expect(isDashboardVisible).toBe(true);

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
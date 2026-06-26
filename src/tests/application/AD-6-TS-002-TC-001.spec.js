const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');

test.describe('AD-6 TS-002 TC-001: Valid login verify redirection URL', () => {
  test('Valid login – verify redirection URL and dashboard content @smoke', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);
    const dashboardPage = new GCashDashboardPage(page);

    try {
      // Step 1: Launch application
      await loginPage.goto();
      await expect(page).toHaveURL(/app.example.com/i);

      // Step 2: Navigate to Login Page
      await expect(page.locator('[data-testid="login-screen"]').or(page.locator('.login-container')).first()).toBeVisible();

      // Step 3: Enter valid email
      await loginPage.enterEmail(TD.users.validUser.email);

      // Step 4: Enter valid password
      await loginPage.enterPassword(TD.users.validUser.password);

      // Step 5: Click Login button
      await loginPage.clickLogin();

      // Step 6: Verify redirection to dashboard with correct URL
      await expect(page).toHaveURL(/\/dashboard$/);
      await expect(page).toHaveURL(TD.urlPatterns.dashboard);

      // Step 7: Verify dashboard content is loaded
      await expect(page.locator('[data-testid="dashboard-content"]').or(page.locator('.dashboard-container')).first()).toBeVisible();
      
      const isDashboardVisible = await dashboardPage.isDashboardVisible();
      expect(isDashboardVisible).toBe(true);
      
      const userInfo = await dashboardPage.getUserInfo();
      expect(userInfo).toBeTruthy();

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
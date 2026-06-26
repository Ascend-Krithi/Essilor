const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');
const GCashDashboardPage = require('../../pages/GCashDashboardPage');

test.describe('AD-6 TS-009 TC-001: Valid login verify JWT token', () => {
  test('Valid login – verify JWT token stored in browser storage @smoke', async ({ page }) => {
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

      // Step 6: Verify user is redirected to dashboard
      await expect(page).toHaveURL(TD.urlPatterns.dashboard);
      await expect(page.locator('[data-testid="dashboard-content"]').or(page.locator('.dashboard-container')).first()).toBeVisible();

      // Step 7-9: Verify JWT token in browser storage
      const localStorageToken = await page.evaluate(() => {
        return localStorage.getItem('authToken') || localStorage.getItem('jwt_token') || localStorage.getItem('token');
      });

      const sessionStorageToken = await page.evaluate(() => {
        return sessionStorage.getItem('authToken') || sessionStorage.getItem('jwt_token') || sessionStorage.getItem('token');
      });

      const token = localStorageToken || sessionStorageToken;
      expect(token).toBeTruthy();

      // Verify token format (JWT tokens have 3 parts separated by dots)
      if (token) {
        const tokenParts = token.split('.');
        expect(tokenParts.length).toBe(3);
      }

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
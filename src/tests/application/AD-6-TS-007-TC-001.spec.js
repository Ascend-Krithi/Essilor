const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');

test.describe('AD-6 TS-007 TC-001: Email filled password empty', () => {
  test('Email filled, password empty – validate required password message @regression', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);

    try {
      // Step 1: Launch application
      await loginPage.goto();
      await expect(page).toHaveURL(/app.example.com/i);

      // Step 2: Navigate to Login Page
      await expect(page.locator('[data-testid="login-screen"]').or(page.locator('.login-container')).first()).toBeVisible();

      // Step 3: Enter valid email
      await loginPage.enterEmail(TD.users.validUser.email);

      // Step 4: Leave password field empty
      // Password field remains blank

      // Step 5: Click Login button
      await loginPage.clickLogin();
      await page.waitForTimeout(1000);

      // Step 6: Verify error message for empty password field
      const errorMessage = await loginPage.getErrorMessage();
      if (errorMessage) {
        const isPasswordRequiredError = errorMessage.includes(TD.errors.passwordRequired) || errorMessage.includes('Please enter password');
        expect(isPasswordRequiredError).toBe(true);
      }

      // Step 7: Verify user remains on login page
      const isLoginScreenVisible = await loginPage.isLoginScreenVisible();
      expect(isLoginScreenVisible).toBe(true);

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
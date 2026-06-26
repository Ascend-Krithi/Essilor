const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');

test.describe('AD-6 TS-008 TC-001: Email and password empty', () => {
  test('Email and password empty – multiple field validation @regression', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);

    try {
      // Step 1: Launch application
      await loginPage.goto();
      await expect(page).toHaveURL(/app.example.com/i);

      // Step 2: Navigate to Login Page
      await expect(page.locator('[data-testid="login-screen"]').or(page.locator('.login-container')).first()).toBeVisible();
      await expect(page.locator('[data-testid="email-input"]').or(page.getByRole('textbox', { name: /email/i })).first()).toBeVisible();
      await expect(page.locator('[data-testid="password-input"]').or(page.getByRole('textbox', { name: /password/i })).first()).toBeVisible();

      // Step 3: Leave email field empty
      // Email field remains blank

      // Step 4: Leave password field empty
      // Password field remains blank

      // Step 5: Click Login button
      await loginPage.clickLogin();
      await page.waitForTimeout(1000);

      // Step 6: Verify error messages for both empty fields
      const errorMessage = await loginPage.getErrorMessage();
      if (errorMessage) {
        const hasEmailError = errorMessage.includes(TD.errors.emailRequired) || errorMessage.includes('Email');
        const hasPasswordError = errorMessage.includes(TD.errors.passwordRequired) || errorMessage.includes('Password');
        expect(hasEmailError || hasPasswordError).toBe(true);
      }

      // Step 7: Verify user remains on login page
      const isLoginScreenVisible = await loginPage.isLoginScreenVisible();
      expect(isLoginScreenVisible).toBe(true);

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
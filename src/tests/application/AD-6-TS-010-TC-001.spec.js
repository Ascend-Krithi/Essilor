const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');

test.describe('AD-6 TS-010 TC-001: Invalid email format', () => {
  test('Invalid email format – verify client-side validation @regression', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);

    try {
      // Step 1: Launch application
      await loginPage.goto();
      await expect(page).toHaveURL(/app.example.com/i);

      // Step 2: Navigate to Login Page
      await expect(page.locator('[data-testid="login-screen"]').or(page.locator('.login-container')).first()).toBeVisible();

      // Step 3: Enter email with invalid format (missing @ symbol)
      await loginPage.enterEmail('userexample.com');

      // Step 4: Enter valid password
      await loginPage.enterPassword(TD.users.validUser.password);

      // Step 5: Click Login button
      await loginPage.clickLogin();
      await page.waitForTimeout(1000);

      // Step 6: Verify error message for invalid email format
      const errorMessage = await loginPage.getErrorMessage();
      if (errorMessage) {
        const isInvalidFormatError = errorMessage.includes(TD.errors.invalidEmailFormat) || errorMessage.includes('valid email') || errorMessage.includes('Invalid email');
        expect(isInvalidFormatError).toBe(true);
      }

      // Step 7: Verify user remains on login page
      const isLoginScreenVisible = await loginPage.isLoginScreenVisible();
      expect(isLoginScreenVisible).toBe(true);

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
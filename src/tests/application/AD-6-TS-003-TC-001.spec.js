const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');

test.describe('AD-6 TS-003 TC-001: Invalid unregistered email', () => {
  test('Invalid/unregistered email with valid password – verify error message @regression', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);

    try {
      // Step 1: Launch application
      await loginPage.goto();
      await expect(page).toHaveURL(/app.example.com/i);

      // Step 2: Navigate to Login Page
      await expect(page.locator('[data-testid="email-input"]').or(page.getByRole('textbox', { name: /email/i })).first()).toBeVisible();
      await expect(page.locator('[data-testid="password-input"]').or(page.getByRole('textbox', { name: /password/i })).first()).toBeVisible();

      // Step 3: Enter invalid/unregistered email
      await loginPage.enterEmail(TD.users.invalidUser.email);

      // Step 4: Enter valid password
      await loginPage.enterPassword(TD.users.invalidUser.password);

      // Step 5: Click Login button
      await loginPage.clickLogin();
      await page.waitForTimeout(2000);

      // Step 6: Verify error message is displayed
      const errorMessage = await loginPage.getErrorMessage();
      if (errorMessage) {
        expect(errorMessage).toContain(TD.errors.invalidCredentials);
      }
      await expect(page.locator('[data-testid="error-message"]').or(page.locator('.error-message')).or(page.locator('[role="alert"]')).first()).toBeVisible();

      // Step 7: Verify user remains on login page
      const isLoginScreenVisible = await loginPage.isLoginScreenVisible();
      expect(isLoginScreenVisible).toBe(true);

    } catch (error) {
      throw new Error(`Test failed: ${error.message}`);
    }
  });
});
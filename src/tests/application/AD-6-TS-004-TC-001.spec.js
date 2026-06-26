const { test, expect } = require('@playwright/test');
const TD = require('../../data/gcash-test-data');
const GCashLoginPage = require('../../pages/GCashLoginPage');

test.describe('AD-6 TS-004 TC-001: Valid email with incorrect password', () => {
  test('Valid email with incorrect password – verify error message @regression', async ({ page }) => {
    const loginPage = new GCashLoginPage(page);

    try {
      // Step 1: Launch application
      await loginPage.goto();
      await expect(page).toHaveURL(/app.example.com/i);

      // Step 2: Navigate to Login Page
      await expect(page.locator('[data-testid="login-screen"]').or(page.locator('.login-container')).first()).toBeVisible();

      // Step 3: Enter valid registered email
      await loginPage.enterEmail(TD.users.validUser.email);

      // Step 4: Enter incorrect password
      await loginPage.enterPassword('WrongPass123');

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
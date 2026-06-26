module.exports = {
  mobileNumberInput: (page) => page.locator('[data-testid="mobile-input"]').or(page.getByRole('textbox', { name: /mobile/i })).or(page.locator('input[name="mobile"]')).first(),
  passwordInput: (page) => page.locator('[data-testid="password-input"]').or(page.getByRole('textbox', { name: /password/i })).or(page.locator('input[type="password"]')).first(),
  loginButton: (page) => page.locator('[data-testid="login-button"]').or(page.getByRole('button', { name: /login/i })).or(page.locator('button[type="submit"]')).first(),
  emailInput: (page) => page.locator('[data-testid="email-input"]').or(page.getByRole('textbox', { name: /email/i })).or(page.locator('input[type="email"]')).first(),
  errorMessage: (page) => page.locator('[data-testid="error-message"]').or(page.locator('.error-message')).or(page.locator('[role="alert"]')).first(),
  loginScreen: (page) => page.locator('[data-testid="login-screen"]').or(page.locator('.login-container')).first()
};
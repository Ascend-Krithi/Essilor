module.exports = {
  generateQROption: (page) => page.locator('[data-testid="generate-qr"]').or(page.getByRole('button', { name: /generate qr code for receiving money/i })).or(page.getByText(/generate qr/i)).first(),
  amountInput: (page) => page.locator('[data-testid="amount-input"]').or(page.getByRole('textbox', { name: /amount/i })).or(page.locator('input[name="amount"]')).first(),
  generateQRButton: (page) => page.locator('[data-testid="generate-qr-button"]').or(page.getByRole('button', { name: /generate qr code/i })).or(page.locator('button[type="submit"]')).first(),
  qrCodeDisplay: (page) => page.locator('[data-testid="qr-code-display"]').or(page.locator('.qr-code-image')).or(page.locator('canvas')).first(),
  qrCodeAmount: (page) => page.locator('[data-testid="qr-amount"]').or(page.locator('.qr-amount-display')).first(),
  profileOptions: (page) => page.locator('[data-testid="profile-options"]').or(page.locator('.profile-menu')).first()
};
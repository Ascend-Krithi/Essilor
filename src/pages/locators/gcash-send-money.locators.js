module.exports = {
  scanQRButton: (page) => page.locator('[data-testid="scan-qr"]').or(page.getByRole('button', { name: /scan qr code/i })).or(page.getByText(/scan qr/i)).first(),
  recipientMobileField: (page) => page.locator('[data-testid="recipient-mobile"]').or(page.getByRole('textbox', { name: /recipient/i })).or(page.locator('input[name="recipient"]')).first(),
  amountField: (page) => page.locator('[data-testid="send-amount"]').or(page.getByRole('textbox', { name: /amount/i })).or(page.locator('input[name="amount"]')).first(),
  confirmButton: (page) => page.locator('[data-testid="confirm-button"]').or(page.getByRole('button', { name: /confirm/i })).or(page.locator('button[type="submit"]')).first(),
  errorMessage: (page) => page.locator('[data-testid="error-message"]').or(page.locator('.error-message')).or(page.locator('[role="alert"]')).first(),
  requestNewQRButton: (page) => page.locator('[data-testid="request-new-qr"]').or(page.getByRole('button', { name: /request new qr/i })).or(page.getByText(/request new qr/i)).first(),
  manualEntryButton: (page) => page.locator('[data-testid="manual-entry"]').or(page.getByRole('button', { name: /enter mobile number manually/i })).or(page.getByText(/enter manually/i)).first(),
  amountAdjustmentOptions: (page) => page.locator('[data-testid="amount-options"]').or(page.locator('.amount-suggestions')).first(),
  transactionSuccess: (page) => page.locator('[data-testid="transaction-success"]').or(page.locator('.success-message')).first(),
  transactionReference: (page) => page.locator('[data-testid="transaction-ref"]').or(page.locator('.reference-number')).first(),
  continueButton: (page) => page.locator('[data-testid="continue-button"]').or(page.getByRole('button', { name: /continue|next/i })).first()
};
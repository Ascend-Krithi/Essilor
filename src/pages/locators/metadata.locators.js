const locators = {
  titleField: (page) => page.locator('[data-testid="title-field"], input[name="title"], #title').first(),
  descriptionField: (page) => page.locator('[data-testid="description-field"], textarea[name="description"], #description').first(),
  titleCharCounter: (page) => page.locator('[data-testid="title-char-counter"], .title-counter, [aria-label*="character count"]').first(),
  descriptionCharCounter: (page) => page.locator('[data-testid="description-char-counter"], .description-counter').first(),
  saveButton: (page) => page.locator('[data-testid="save-button"], button:has-text("Save"), button[type="submit"]').first(),
  validationError: (page) => page.locator('[data-testid="validation-error"], .error-message, [role="alert"]').first(),
  titleValidationError: (page) => page.locator('[data-testid="title-error"], .title-error').first(),
  descriptionValidationError: (page) => page.locator('[data-testid="description-error"], .description-error').first(),
  languageDropdown: (page) => page.locator('[data-testid="language-selector"], select[name="language"]').first(),
  modalOverlay: (page) => page.locator('[data-testid="modal-overlay"], .modal, [role="dialog"]').first(),
  modalCloseButton: (page) => page.locator('[data-testid="modal-close"], .modal-close, button[aria-label="Close"]').first(),
  structuredTable: (page) => page.locator('[data-testid="metadata-table"], table.metadata').first(),
  tableRow: (page, index) => page.locator(`[data-testid="table-row-${index}"], table tbody tr`).nth(index)
};

module.exports = locators;
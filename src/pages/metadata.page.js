const loc = require('./locators/metadata.locators');

class MetadataPage {
  constructor(page) {
    this.page = page;
  }

  async goto(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }

  async fillTitle(text) {
    await loc.titleField(this.page).fill(text);
  }

  async fillDescription(text) {
    await loc.descriptionField(this.page).fill(text);
  }

  async clearTitle() {
    await loc.titleField(this.page).clear();
  }

  async clearDescription() {
    await loc.descriptionField(this.page).clear();
  }

  async getTitleCharCount() {
    const text = await loc.titleCharCounter(this.page).textContent();
    return text;
  }

  async getDescriptionCharCount() {
    const text = await loc.descriptionCharCounter(this.page).textContent();
    return text;
  }

  async clickSave() {
    await loc.saveButton(this.page).click();
  }

  async getValidationError() {
    return await loc.validationError(this.page).textContent();
  }

  async selectLanguage(locale) {
    await loc.languageDropdown(this.page).selectOption(locale);
  }

  async isTitleFieldAccessible() {
    return await loc.titleField(this.page).isVisible();
  }

  async isDescriptionFieldAccessible() {
    return await loc.descriptionField(this.page).isVisible();
  }

  async getTitleValue() {
    return await loc.titleField(this.page).inputValue();
  }

  async getDescriptionValue() {
    return await loc.descriptionField(this.page).inputValue();
  }

  async openModal() {
    // Implementation depends on trigger element
    await this.page.locator('[data-testid="open-modal"]').click();
  }

  async closeModal() {
    await loc.modalCloseButton(this.page).click();
  }

  async isModalVisible() {
    return await loc.modalOverlay(this.page).isVisible();
  }

  async getTableRowCount() {
    return await loc.structuredTable(this.page).locator('tbody tr').count();
  }
}

module.exports = MetadataPage;
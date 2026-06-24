const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-57: Verify Description character counter during delete and backspace operations', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should decrease counter after backspace', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char50);
    await loc.descriptionField(page).press('Backspace');
    await loc.descriptionField(page).press('Backspace');
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toContain('48');
  });

  test('should decrease counter after delete key', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char50);
    await loc.descriptionField(page).press('Home');
    await loc.descriptionField(page).press('Delete');
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toContain('49');
  });

  test('should accurately reflect remaining characters', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char50);
    const initialCount = await metadataPage.getDescriptionCharCount();
    expect(initialCount).toContain('50');
  });
});
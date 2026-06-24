const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');

test.describe('TC-49: Verify Description field accepts valid input within 190 character limit', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should accept 100 character text in Description field', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char100);
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toContain('100');
    expect(charCount).toContain('190');
  });

  test('should accept exactly 190 character text in Description field', async ({ page }) => {
    await metadataPage.clearDescription();
    await metadataPage.fillDescription(TD.testText.char190);
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toContain('190/190');
  });

  test('should display character counter correctly', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char100);
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toMatch(/100.*190/);
  });
});
const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');

test.describe('TC-51: Verify Description field boundary testing at 189, 190, and 191 characters', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should accept 189 character text', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char189);
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toContain('189/190');
  });

  test('should accept 190 character text', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char190);
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toContain('190/190');
  });

  test('should reject 191st character', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char191);
    const descValue = await metadataPage.getDescriptionValue();
    expect(descValue.length).toBe(TD.characterLimits.description);
  });
});
const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');

test.describe('TC-46: Verify Title field accepts valid input within 75 character limit', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should accept 50 character text in Title field', async ({ page }) => {
    await metadataPage.fillTitle(TD.testText.char50);
    const charCount = await metadataPage.getTitleCharCount();
    expect(charCount).toContain('50');
    expect(charCount).toContain('75');
  });

  test('should accept exactly 75 character text in Title field', async ({ page }) => {
    await metadataPage.clearTitle();
    await metadataPage.fillTitle(TD.testText.char75);
    const charCount = await metadataPage.getTitleCharCount();
    expect(charCount).toContain('75/75');
  });

  test('should display character counter correctly', async ({ page }) => {
    await metadataPage.fillTitle(TD.testText.char50);
    const charCount = await metadataPage.getTitleCharCount();
    expect(charCount).toMatch(/50.*75/);
  });
});
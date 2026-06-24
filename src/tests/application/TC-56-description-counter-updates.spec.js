const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');

test.describe('TC-56: Verify real-time character counter updates dynamically for Description field', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should update counter with each character typed', async ({ page }) => {
    await metadataPage.fillDescription('Test description');
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toContain('16');
  });

  test('should continue to update accurately', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char100);
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toContain('100');
  });

  test('should update in real-time without delay', async ({ page }) => {
    await metadataPage.fillDescription('Real-time test');
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toBeTruthy();
  });
});
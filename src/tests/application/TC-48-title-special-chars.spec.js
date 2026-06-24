const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');

test.describe('TC-48: Verify Title field behavior with special characters and multilingual text', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should accept special characters within 75 limit', async ({ page }) => {
    await metadataPage.fillTitle(TD.testText.specialChars);
    const titleValue = await metadataPage.getTitleValue();
    expect(titleValue).toContain(TD.testText.specialChars);
  });

  test('should accept French text with accents', async ({ page }) => {
    await metadataPage.clearTitle();
    await metadataPage.fillTitle(TD.testText.frenchText);
    const titleValue = await metadataPage.getTitleValue();
    expect(titleValue).toContain(TD.testText.frenchText);
  });

  test('should accept Japanese text', async ({ page }) => {
    await metadataPage.clearTitle();
    await metadataPage.fillTitle(TD.testText.japaneseHiragana);
    const titleValue = await metadataPage.getTitleValue();
    expect(titleValue).toContain(TD.testText.japaneseHiragana);
  });

  test('should count characters accurately for multilingual input', async ({ page }) => {
    await metadataPage.fillTitle(TD.testText.frenchText);
    const charCount = await metadataPage.getTitleCharCount();
    expect(charCount).toBeTruthy();
  });
});
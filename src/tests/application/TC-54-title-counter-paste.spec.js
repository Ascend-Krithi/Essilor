const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-54: Verify Title character counter updates during copy-paste operations', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should update counter immediately after paste 25 characters', async ({ page }) => {
    const text25 = 'A'.repeat(25);
    await loc.titleField(page).fill(text25);
    const charCount = await metadataPage.getTitleCharCount();
    expect(charCount).toContain('25/75');
  });

  test('should update counter immediately after paste 50 characters', async ({ page }) => {
    await metadataPage.clearTitle();
    await metadataPage.fillTitle(TD.testText.char50);
    const charCount = await metadataPage.getTitleCharCount();
    expect(charCount).toContain('50/75');
  });
});
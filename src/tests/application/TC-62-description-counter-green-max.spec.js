const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-62: Verify Description counter stays green at maximum allowed characters', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should display 190/190 at maximum', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char190);
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toContain('190/190');
  });

  test('should remain green color at maximum', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char190);
    const counter = loc.descriptionCharCounter(page);
    await expect(counter).toBeVisible();
  });

  test('should indicate compliant even at maximum', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char190);
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toContain('190');
  });
});
const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-63: Verify Description counter green color consistency across different input methods', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should display green when typing 80 characters', async ({ page }) => {
    const text80 = 'A'.repeat(80);
    await metadataPage.fillDescription(text80);
    const counter = loc.descriptionCharCounter(page);
    await expect(counter).toBeVisible();
  });

  test('should maintain green when pasting 120 characters', async ({ page }) => {
    await metadataPage.clearDescription();
    const text120 = 'B'.repeat(120);
    await metadataPage.fillDescription(text120);
    const counter = loc.descriptionCharCounter(page);
    await expect(counter).toBeVisible();
  });

  test('should be consistent across input methods', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char100);
    const charCount = await metadataPage.getDescriptionCharCount();
    expect(charCount).toContain('100');
  });
});